import { apiClient } from "../../../shared/api/client";
import type { Group } from "../model/types.ts";

export const getGroups = async (): Promise<Group[]> => {
  const response = await apiClient.get<Group[]>("/groups");
  return response.data;
};
