"use client";

import { AppContextType, Application, AppProviderProps, User } from "@/type";
import React, { createContext, useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Cookies from "js-cookie";
import axios from "axios";
import { errorMessage } from "@/lib/errors";

// Base URLs come from build-time env vars (NEXT_PUBLIC_* are inlined by Next.js).
// In production behind nginx leave them all empty: requests go to the same
// origin (/api/auth, /api/user, ...). For local dev without nginx, point each
// one at its service port - see frontend/.env.example.
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "";

export const utils_service =
  process.env.NEXT_PUBLIC_UTILS_SERVICE_URL || API_BASE;
export const auth_service =
  process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || API_BASE;
export const user_service =
  process.env.NEXT_PUBLIC_USER_SERVICE_URL || API_BASE;
export const job_service = process.env.NEXT_PUBLIC_JOB_SERVICE_URL || API_BASE;
export const payment_service =
  process.env.NEXT_PUBLIC_PAYMENT_SERVICE_URL || API_BASE;

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);
  const [applications, setApplications] = useState<Application[]>([]);

  async function fetchUser() {
    if (!Cookies.get("token")) {
      setUser(null);
      setIsAuth(false);
      setLoading(false);
      return;
    }

    try {
      const { data } = await axios.get(`${user_service}/api/user/me`, {
        headers: {
          Authorization: `Bearer ${Cookies.get("token") ?? ""}`,
        },
      });

      setUser(data);
      setIsAuth(true);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        Cookies.remove("token", { path: "/" });
        setUser(null);
        setApplications([]);
      }
      setIsAuth(false);
    } finally {
      setLoading(false);
    }
  }

  async function updateProfilePic(fromData: any) {
    setLoading(true);
    try {
      const { data } = await axios.put(
        `${user_service}/api/user/update/pic`,
        fromData,
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("token") ?? ""}`,
          },
        }
      );

      toast.success(data.message);
      fetchUser();
    } catch (error: any) {
      toast.error(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  async function updateResume(fromData: any) {
    setLoading(true);
    try {
      const { data } = await axios.put(
        `${user_service}/api/user/update/resume`,
        fromData,
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("token") ?? ""}`,
          },
        }
      );

      toast.success(data.message);
      fetchUser();
    } catch (error: any) {
      toast.error(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  async function updateUser(name: string, phoneNumber: string, bio: string) {
    setBtnLoading(true);
    try {
      const { data } = await axios.put(
        `${user_service}/api/user/update/profile`,
        { name, phoneNumber, bio },
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("token") ?? ""}`,
          },
        }
      );
      toast.success(data.message);
      fetchUser();
    } catch (error: any) {
      toast.error(errorMessage(error));
    } finally {
      setBtnLoading(false);
    }
  }

  async function logoutUser() {
    Cookies.remove("token", { path: "/" });
    setUser(null);
    setIsAuth(false);
    toast.success("Logged out successfully");
  }

  async function addSkill(
    skill: string,
    setSkill: React.Dispatch<React.SetStateAction<string>>
  ) {
    const skillNames = Array.from(
      new Map(
        skill
          .split(/[,;\n]+/)
          .map((name) => name.trim())
          .filter(Boolean)
          .map((name) => [name.toLocaleLowerCase(), name])
      ).values()
    );

    if (skillNames.length === 0) {
      toast.error("Please enter at least one skill");
      return;
    }

    if (skillNames.some((name) => name.length > 255)) {
      toast.error("Each skill must be 255 characters or fewer");
      return;
    }

    setBtnLoading(true);
    try {
      for (const skillName of skillNames) {
        await axios.post(
          `${user_service}/api/user/skill/add`,
          { skillName },
          {
            headers: {
              Authorization: `Bearer ${Cookies.get("token") ?? ""}`,
            },
          }
        );
      }

      toast.success(
        skillNames.length === 1
          ? `${skillNames[0]} added successfully`
          : `${skillNames.length} skills added successfully`
      );
      setSkill("");
      await fetchUser();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Unable to add the skill list"
      );
    } finally {
      setBtnLoading(false);
    }
  }

  async function removeSkill(skill: string) {
    try {
      const { data } = await axios.put(
        `${user_service}/api/user/skill/delete`,
        { skillName: skill },
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("token") ?? ""}`,
          },
        }
      );
      toast.success(data.message);
      fetchUser();
    } catch (error: any) {
      toast.error(errorMessage(error));
    }
  }

  async function applyJob(job_id: number) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(
        `${user_service}/api/user/apply/job`,
        { job_id },
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("token") ?? ""}`,
          },
        }
      );

      toast.success(data.message);
      fetchApplications();
    } catch (error: any) {
      toast.error(errorMessage(error));
    } finally {
      setBtnLoading(false);
    }
  }

  async function fetchApplications() {
    if (!Cookies.get("token")) {
      setApplications([]);
      return;
    }

    try {
      const { data } = await axios.get(
        `${user_service}/api/user/application/all`,
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("token") ?? ""}`,
          },
        }
      );

      setApplications(data);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        Cookies.remove("token", { path: "/" });
        setUser(null);
        setIsAuth(false);
        setApplications([]);
      }
    }
  }

  useEffect(() => {
    fetchUser();
    fetchApplications();
  }, []);

  return (
    <AppContext.Provider
      value={{
        user,
        loading,
        btnLoading,
        setUser,
        isAuth,
        setIsAuth,
        setLoading,
        logoutUser,
        updateProfilePic,
        updateResume,
        updateUser,
        addSkill,
        removeSkill,
        applyJob,
        applications,
        fetchApplications,
      }}
    >
      {children}
      <Toaster />
    </AppContext.Provider>
  );
};

export const useAppData = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppData must be used within AppProvider");
  }
  return context;
};
