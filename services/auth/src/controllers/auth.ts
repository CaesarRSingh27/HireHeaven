import axios from "axios";
import getBuffer from "../utils/buffer.js";
import { sql } from "../utils/db.js";
import ErrorHandler from "../utils/errorHandler.js";
import { TryCatch } from "../utils/TryCatch.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { forgotPasswordTemplate } from "../templete.js";
import { publishToTopic } from "../producer.js";
import { redisClient } from "../utils/redis.js";
import {
  isStrongPassword,
  isValidEmail,
  isValidPhone,
  isValidRole,
  PASSWORD_RULE_MESSAGE,
} from "../utils/validate.js";

const normalizeEmail = (value: unknown) =>
  typeof value === "string" ? value.trim().toLowerCase() : "";

export const registerUser = TryCatch(async (req, res, next) => {
  const { name, password, phoneNumber, role, bio } = req.body;
  const email = normalizeEmail(req.body.email);

  if (!name || !email || !password || !phoneNumber || !role) {
    throw new ErrorHandler(400, "Please fill all details");
  }

  if (!isValidEmail(email)) {
    throw new ErrorHandler(400, "Please enter a valid email address");
  }

  if (!isStrongPassword(password)) {
    throw new ErrorHandler(400, PASSWORD_RULE_MESSAGE);
  }

  if (!isValidRole(role)) {
    throw new ErrorHandler(400, "Role must be either jobseeker or recruiter");
  }

  if (!isValidPhone(phoneNumber)) {
    throw new ErrorHandler(400, "Please enter a valid phone number");
  }

  const existingUsers =
    await sql`SELECT user_id FROM users WHERE LOWER(email) = ${email}`;

  if (existingUsers.length > 0) {
    throw new ErrorHandler(409, "User with this email already exists");
  }

  const hashPassword = await bcrypt.hash(password, 10);

  let registeredUser;

  if (role === "recruiter") {
    const [user] =
      await sql`INSERT INTO users (name, email, password, phone_number, role) VALUES 
               (${name}, ${email}, ${hashPassword}, ${phoneNumber}, ${role}) RETURNING user_id, name, email, phone_number, role, created_at`;

    registeredUser = user;
  } else if (role === "jobseeker") {
    const file = req.file;

    if (!file) {
      throw new ErrorHandler(400, "Resume file is required for jobseekers");
    }

    const fileBuffer = getBuffer(file);

    if (!fileBuffer || !fileBuffer.content) {
      throw new ErrorHandler(500, "Failed to generate buffer");
    }

    const { data } = await axios.post(
      `${process.env.UPLOAD_SERVICE}/api/utils/private-resumes/upload`,
      { buffer: fileBuffer.content },
      { headers: { "x-internal-key": process.env.INTERNAL_API_KEY as string } }
    ).catch((error) => {
      if (error.response?.status === 400) throw new ErrorHandler(400, "Upload a valid PDF resume");
      throw new ErrorHandler(502, "Resume storage is temporarily unavailable");
    });
    const [user] =
      await sql`INSERT INTO users (name, email, password, phone_number, role, bio, resume) VALUES
               (${name}, ${email}, ${hashPassword}, ${phoneNumber}, ${role}, ${bio}, ${data.reference}) RETURNING user_id, name, email, phone_number, role, bio, created_at`;

    registeredUser = { ...user, resume: "/api/user/resume" };
  }

  const token = jwt.sign(
    { id: registeredUser?.user_id },
    process.env.JWT_SEC as string,
    {
      expiresIn: "15d",
    }
  );

  res.json({
    message: "user Registered",
    registeredUser,
    token,
  });
});

export const loginUser = TryCatch(async (req, res, next) => {
  const { password } = req.body;
  const email = normalizeEmail(req.body.email);

  if (!email || !password) {
    throw new ErrorHandler(400, "Please fill all details");
  }

  const user = await sql`
  SELECT u.user_id, u.name, u.email, u.password, u.phone_number, u.role, u.bio,
  CASE WHEN u.resume IS NOT NULL THEN '/api/user/resume' END AS resume,
  u.profile_pic, u.subscription, u.is_suspended, ARRAY_AGG(s.name) FILTER (WHERE s.name IS NOT NULL) as skills FROM users u LEFT JOIN user_skills us ON u.user_id = us.user_id
  LEFT JOIN skills s ON us.skill_id = s.skill_id
  WHERE LOWER(u.email) = ${email} GROUP BY u.user_id;
  `;

  if (user.length === 0) {
    throw new ErrorHandler(400, "Invalid credentials");
  }

  const userObject = user[0];

  if (userObject.is_suspended) {
    throw new ErrorHandler(403, "This account is suspended. Contact support for help.");
  }

  const matchPassword = userObject.password
    ? await bcrypt.compare(password, userObject.password)
    : false;

  if (!matchPassword) {
    throw new ErrorHandler(400, "Invalid credentials");
  }

  userObject.skills = userObject.skills || [];

  delete userObject.password;
  delete userObject.is_suspended;

  const token = jwt.sign(
    { id: userObject?.user_id },
    process.env.JWT_SEC as string,
    {
      expiresIn: "15d",
    }
  );

  res.json({
    message: "user Loggedin",
    userObject,
    token,
  });
});

export const forgotPassword = TryCatch(async (req, res, next) => {
  const email = normalizeEmail(req.body.email);

  if (!email) {
    throw new ErrorHandler(400, "email is required");
  }

  const users =
    await sql`SELECT user_id, email FROM users WHERE LOWER(email) = ${email}`;

  if (users.length === 0) {
    return res.json({
      message: "If that email exists, we have sent a reset link",
    });
  }
  const user = users[0];

  const resetToken = jwt.sign(
    {
      email: user.email,
      type: "reset",
    },
    process.env.JWT_SEC as string,
    { expiresIn: "15m" }
  );

  const resetLink = `${process.env.Frontend_Url}/reset/${resetToken}`;

  await redisClient.set(`forgot:${user.email}`, resetToken, {
    EX: 900,
  });

  const message = {
    to: user.email,
    subject: "RESET Your Password - hireheaven",
    html: forgotPasswordTemplate(resetLink),
  };

  publishToTopic("send-mail", message).catch((error) => {
    console.error("failed to send message", error);
  });

  res.json({
    message: "If that email exists, we have sent a reset link",
  });
});

export const resetPassword = TryCatch(async (req, res, next) => {
  const token = req.params.token;
  const { password } = req.body;

  if (typeof token !== "string" || !token) {
    throw new ErrorHandler(400, "Invalid reset token");
  }

  if (!isStrongPassword(password)) {
    throw new ErrorHandler(400, PASSWORD_RULE_MESSAGE);
  }

  let decoded: any;

  try {
    decoded = jwt.verify(token, process.env.JWT_SEC as string);
  } catch (error) {
    throw new ErrorHandler(400, "Expired token");
  }

  if (decoded.type !== "reset") {
    throw new ErrorHandler(400, "Invalid token type");
  }

  const email = decoded.email;

  const stroredToken = await redisClient.get(`forgot:${email}`);

  if (!stroredToken || stroredToken !== token) {
    throw new ErrorHandler(400, "token has been expired");
  }

  const users = await sql`SELECT user_id FROM users WHERE LOWER(email) = ${normalizeEmail(email)}`;

  if (users.length === 0) {
    throw new ErrorHandler(404, "User not found");
  }

  const user = users[0];

  const hashPassword = await bcrypt.hash(password, 10);

  await sql`UPDATE users SET password = ${hashPassword} WHERE user_id = ${user.user_id}`;

  await redisClient.del(`forgot:${email}`);

  res.json({ message: "Password changed successfully" });
});
