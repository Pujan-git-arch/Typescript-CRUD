import axiosInstance from "./axiosInstance";
import type { LoginFormData } from "../schema/auth.schema";

export const loginUser = async (data: LoginFormData) => {
  const res = await axiosInstance.post("/auth/login/", data);
  return res.data;
};
