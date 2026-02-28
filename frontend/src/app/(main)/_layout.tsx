import { Stack } from "expo-router";
import { colors } from "@/components/constants";

export default function MainLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerShadowVisible: false,
        headerTintColor: colors.brand.primary.base,
        headerStyle: {
          backgroundColor: colors.neutral.background,
        },
        headerTitleStyle: {
          color: colors.text.primary,
        },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="attended-events/checkin"
        options={{ title: "Check-in" }}
      />
      <Stack.Screen
        name="checkin-sessions/attendee"
        options={{ title: "Attendee Session", headerShown: false }}
      />
      <Stack.Screen
        name="checkin-sessions/organizer"
        options={{ title: "Organizer Session", headerShown: false }}
      />
      <Stack.Screen
        name="organized-events/create"
        options={{ title: "Create Event" }}
      />
      <Stack.Screen
        name="organized-events/[id]"
        options={{ title: "Event Details" }}
      />
      <Stack.Screen name="settings" options={{ title: "Settings" }} />
    </Stack>
  );
}
