import { api } from "@/utils/api";

export async function getProfile(): Promise<any> {
    // get token from local storage
  const token = api.getToken();
  if (!token) {
    throw new Error("Unauthorized");
  }
  return api.get("/users/profile", {
    requireAuth: true,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function updateProfile(profile: any): Promise<any> {
  const token = api.getToken();
  if (!token) {
    throw new Error("Unauthorized");
  }
  return api.put("/users/profile", profile, {
    requireAuth: true,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}