import { View } from "react-native";
import { AuthProvider } from "@/contexts";
import { useAuth } from "@/hooks";
import { colors } from "@/components/constants";
import { Slot, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import * as NavigationBar from "expo-navigation-bar";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const InitialLayout = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const inAuthGroup = segments[0] === "(auth)";

    if (isAuthenticated) {
      // Redirect authenticated users from auth screens to the main app.
      if (inAuthGroup) {
        router.replace("/organized-events");
      }
    } else {
      // Redirect unauthenticated users to the login screen.
      if (!inAuthGroup) {
        router.replace("/login");
      }
    }

    SplashScreen.hideAsync();
  }, [isAuthenticated, isLoading, segments, router]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.neutral.background }}>
      {!isLoading && <Slot />}
    </View>
  );
};

export default function RootLayout() {
  useEffect(() => {
    NavigationBar.setStyle("dark");
  }, []);

  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <InitialLayout />
    </AuthProvider>
  );
}
