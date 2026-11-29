import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config();

const keyId = process.env.Razorpay_Key?.trim();
const keySecret = process.env.Razorpay_Secret?.trim();

if (!keyId?.startsWith("rzp_test_") || !keySecret) {
  throw new Error(
    "Razorpay test mode requires a test key ID and its matching secret.",
  );
}

export const instance = new Razorpay({
  key_id: keyId,
  key_secret: keySecret,
});
