import {
  AuthenticationApi,
  CheckInSessionsApi,
  EventsApi,
  UsersApi,
  Configuration,
  axiosInstance,
} from "@/api";
import { TOKEN_STORAGE_KEY } from "@/contexts/constants";
import { BASE_PATH } from "@/api/generated/base";
import { useMemo } from "react";
import * as SecureStore from "expo-secure-store";

export const useApi = () => {
  const api = useMemo(() => {
    const configuration = new Configuration({
      basePath: BASE_PATH,
      accessToken: async (name?: string, scopes?: string[]) => {
        // The accessToken callback will be invoked by the generated client
        // when an endpoint requires OAuth2 authentication.
        const token = await SecureStore.getItemAsync(TOKEN_STORAGE_KEY);
        return token || "";
      },
    });

    return {
      authentication: new AuthenticationApi(
        configuration,
        BASE_PATH,
        axiosInstance,
      ),
      checkInSessions: new CheckInSessionsApi(
        configuration,
        BASE_PATH,
        axiosInstance,
      ),
      events: new EventsApi(configuration, BASE_PATH, axiosInstance),
      users: new UsersApi(configuration, BASE_PATH, axiosInstance),
    };
  }, []);

  return api;
};
