import { z } from "zod";

export const CreateUserSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "Введите имя!")
    .max(50, "Введите меньше 50 символов!"),

  lastName: z
    .string()
    .trim()
    .min(1, "Введите фамилию!")
    .max(50, "Введите меньше 50 символов!"),

  email: z.email("Введите корректный email!"),

  position: z
    .string()
    .trim()
    .min(1, "Введите должность!")
    .max(50, "Введите меньше 50 символов!"),

  groupName: z
    .string()
    .trim()
    .max(50, "Введите меньше 50 символов!")
    .nullable(),
});

export type CreateUserData = z.infer<typeof CreateUserSchema>;
