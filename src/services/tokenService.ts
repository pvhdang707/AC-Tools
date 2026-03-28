import { api } from "@/utils/api";

export async function getTokensByUser(
  page: number = 1,
  limit: number = 10
): Promise<any> {
  const token = api.getToken();
  if (!token) {
    throw new Error("Unauthorized");
  }
  return api.get(`/tokens/user?page=${page}&limit=${limit}`, {
    requireAuth: true,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function getAllTokens(
  page: number = 1,
  limit: number = 10
): Promise<any> {
  return api.get(`/tokens?page=${page}&limit=${limit}`, {
    requireAuth: true,
  });
}

export async function createToken(formData: FormData): Promise<any> {
  const token = api.getToken();
  if (!token) {
    throw new Error("Unauthorized");
  }
  return api.post("/tokens", formData, {
    isFormData: true,
    requireAuth: true,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
