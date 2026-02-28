import React from "react";
import {
  ScreenView,
  H1,
  Paragraph,
  PrimaryButton,
  ActivityIndicator,
} from "@/components";
import { useAuth } from "@/hooks";
import { colors } from "@/components/constants";

export const SettingsScreen = () => {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  if (!user) {
    return (
      <ScreenView centerHorizontal centerVertical>
        <ActivityIndicator />
      </ScreenView>
    );
  }

  return (
    <ScreenView>
      <H1>{user.display_name}</H1>
      <Paragraph>{user.username}</Paragraph>
      <PrimaryButton
        title="Log Out"
        onPress={handleLogout}
        style={{ backgroundColor: colors.feedback.error }}
      />
    </ScreenView>
  );
};
