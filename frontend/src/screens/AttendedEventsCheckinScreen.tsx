import React, { useState } from "react";
import { router } from "expo-router";
import { TextInput as RNTextInput } from "react-native";
import { ScreenView, TextInput, PrimaryButton } from "@/components";
import { useApi } from "@/hooks";
import { showErrorAlert } from "@/utils";

export const AttendedEventsCheckinScreen = () => {
  const [sessionSecret, setSessionSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const api = useApi();

  const handleCheckIn = async () => {
    setLoading(true);
    try {
      const response =
        await api.checkInSessions.getCheckinSessionCheckinSessionsSessionSecretGet(
          sessionSecret,
        );
      router.push({
        pathname: "/checkin-sessions/attendee",
        params: {
          uuid: response.data.id,
          displayName: response.data.event.display_name,
          expiresAt: response.data.expires_at,
          secret: sessionSecret,
        },
      });
    } catch (error) {
      showErrorAlert(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenView>
      <TextInput
        placeholder="Session Secret"
        value={sessionSecret}
        onChangeText={setSessionSecret}
        keyboardType="numeric"
        autoCapitalize="none"
        maxLength={6}
        returnKeyType="done"
        onSubmitEditing={handleCheckIn}
      />
      <PrimaryButton
        title="Check In"
        onPress={handleCheckIn}
        loading={loading}
      />
    </ScreenView>
  );
};
