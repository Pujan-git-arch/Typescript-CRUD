import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createUserSchema,
  
} from "../schema/user.schema";
import type { CreateUserFormData } from "../schema/user.schema";

import { createUser } from "../api/users.api";
import { useQueryClient } from "@tanstack/react-query";

export default function CreateUserForm() {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema),
  });

  const onSubmit = async (data: CreateUserFormData) => {
    await createUser(data);
    queryClient.invalidateQueries({ queryKey: ["users"] });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>Create User</h3>

      <input {...register("username")} placeholder="Username" />
      {errors.username && <p>{errors.username.message}</p>}

      <input {...register("email")} placeholder="Email" />
      {errors.email && <p>{errors.email.message}</p>}

      <input type="password" {...register("password")} placeholder="Password" />
      {errors.password && <p>{errors.password.message}</p>}

      <select {...register("user_role")}>
        <option value="">Select role</option>
        <option value="admin">Admin</option>
        <option value="superadmin">Super Admin</option>
        <option value="content_manager">Content Manager</option>
      </select>
      {errors.user_role && <p>{errors.user_role.message}</p>}

      <button type="submit">Create</button>
    </form>
  );
}
