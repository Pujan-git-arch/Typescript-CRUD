import axiosInstance from "./axiosInstance";
import type { CreateUserFormData } from "../schema/user.schema";

export const fetchUsers = async () => {
  const res = await axiosInstance.get("/auth/users/");
  return res.data;
};

export const createUser = async (data: CreateUserFormData) => {
  const res = await axiosInstance.post("/auth/register/", data);
  return res.data;
};

export const deleteUser = async (id: number) => {
  const res = await axiosInstance.delete(`/auth/users/${id}/`);
  return res.data;
};
