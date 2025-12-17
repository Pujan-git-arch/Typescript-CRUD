import { z } from "zod";

export const createUserSchema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(5),
  user_role: z.enum(["admin", "superadmin", "content_manager"]),
});

export type CreateUserFormData = z.infer<typeof createUserSchema>;
