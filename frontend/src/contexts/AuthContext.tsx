import React, {
  createContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import * as SecureStore from "expo-secure-store";
import { useApi } from "@/hooks/useApi";

import { GetUsersMeResponse, SignupRequest, setupInterceptors } from "@/api";
import { TOKEN_STORAGE_KEY } from "./constants";

interface AuthContextType {
  signIn: (username: string, password: string) => Promise<void>;
  signOut: () => void;
  signUp: (signupRequest: SignupRequest) => Promise<void>;
  user: GetUsersMeResponse | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<GetUsersMeResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const api = useApi();

  const loadUser = useCallback(async () => {
    setIsLoading(true);
    try {
      const token = await SecureStore.getItemAsync(TOKEN_STORAGE_KEY);
      if (token) {
        const userData = await api.users.getUsersMeUsersMeGet();
        setUser(userData.data);
      }
    } catch (error) {
      await SecureStore.deleteItemAsync(TOKEN_STORAGE_KEY);
      setUser(null);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [api]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const signOut = useCallback(async () => {
    await SecureStore.deleteItemAsync(TOKEN_STORAGE_KEY);
    setUser(null);
  }, []);

  useEffect(() => {
    setupInterceptors(signOut);
  }, [signOut]);

  const signIn = async (username: string, password: string) => {
    const response = await api.authentication.loginLoginPost(
      username,
      password,
    );
    const token = response.data.access_token;
    await SecureStore.setItemAsync(TOKEN_STORAGE_KEY, token);
    await loadUser();
  };

  const signUp = async (signupRequest: SignupRequest) => {
    await api.authentication.signupSignupPost(signupRequest);
    await signIn(signupRequest.username, signupRequest.password);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        signIn,
        signOut,
        signUp,
        user,
        isLoading,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
