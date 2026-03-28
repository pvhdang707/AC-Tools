import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { api } from "@/utils/api";
import { getProfile } from "@/services/userService";
import { Address } from "viem";
export interface User {
  walletAddress: string;
  username: string | null;
  bio: string | null;
  telegramUrl: string | null;
  githubUrl: string | null;
  xUrl: string | null;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  isLoadingToken: boolean;
  login: () => void;
  logout: () => void;
  refreshProfile: () => Promise<void>;
  wallet: Address | null;
  connect: (wallet: Address) => void;
  disconnect: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoadingToken, setIsLoadingToken] = useState(false);

  // connect wallet by using address to get user profile
  const [wallet, setWallet] = useState<Address | null>(null);
  const connect = (wallet: Address) => {
    setWallet(wallet);
  };
  const disconnect = () => {
    setWallet(null);
  };

  const login = async () => {
    setIsAuthenticated(true);
    const response = await getProfile();
    const userProfile = response.data;
    setUser(userProfile as unknown as User);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  const refreshProfile = async () => {
    try {
      const response = await getProfile();
      const userProfile = response.data;
      setUser(userProfile as unknown as User);
    } catch (error) {
      console.error("refreshProfile error", error);
    }
  };

  const checkTokenValid = async () => {
    setIsLoadingToken(true);
    try {
      const token = api.getToken();
      if (token) {
        // get user profile to check if token is valid
        const response = await getProfile();
        const userProfile = response.data;
        setUser(userProfile as unknown as User);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("checkTokenValid error", error);
      api.removeToken();
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoadingToken(false);
    }
  };

  useEffect(() => {
    checkTokenValid();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        isLoadingToken,
        login,
        logout,
        refreshProfile,
        wallet,
        connect,
        disconnect,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

