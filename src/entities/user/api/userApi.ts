import { apiClient } from "../../../shared/api/client";
import type { User } from "../model/types";
import type { CreateUserData } from "../model/schema";

export const getUsers = async (): Promise<User[]> => {
  const response = await apiClient.get<User[]>("/users");
  return response.data;
};

export const createUser = async (user: CreateUserData): Promise<User> => {
  const response = await apiClient.post<User>("/users", {
    ...user,
    createdAt: new Date().toISOString(),
  });

  return response.data;
};

export const deleteUser = async (id: number): Promise<void> => {
  await apiClient.delete(`/users/${id}`);
};
