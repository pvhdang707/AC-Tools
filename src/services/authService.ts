import { api } from "@/utils/api";
import { Address } from "viem";

interface SignUpData {
  walletAddress: string;
  password: string;
  confirmPassword: string;
}

interface SignInData {
  walletAddress: string;
  password: string;
}

interface LoginWithWalletData {
  walletAddress: string;
  signature: string;
  message: string;

}

export async function signUp(data: SignUpData): Promise<void> {
  return api.post("/users/sign-up", data, {
    requireAuth: false,
  });
}

export async function signIn(data: SignInData): Promise<any> {
  const response = await api.post("/users/sign-in", data, {
    requireAuth: false,
  });
  if (response) {
    api.setToken(response.data);
    return response;
  }
  return null;
}

export async function requestWalletProfile(wallet: Address): Promise<any> {
  return api.post(`/users/request`, { "walletAddress": wallet }, {
    requireAuth: false,
  });
}

export async function loginWithWallet(data: LoginWithWalletData): Promise<any> {
  const response = await api.post(`/users/login`, data, {
    requireAuth: false,
  })
  if (response) {
    api.setToken(response.data);
    return response;
  }
}