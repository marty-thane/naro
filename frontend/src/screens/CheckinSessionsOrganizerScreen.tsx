import React, { useEffect, useState, useCallback } from "react";
import { router, useLocalSearchParams } from "expo-router";
import BleAdvertise from "react-native-ble-advertise";
import { ScreenView, H1, Paragraph, ActivityIndicator } from "@/components";
import { requestBluetoothPermissions, showErrorAlert } from "@/utils";

export const CheckinSessionsOrganizerScreen = () => {
  const { secret, expiresAt, uuid, major, minor } = useLocalSearchParams();
  const [hasPermissions, setHasPermissions] = useState<boolean | null>(null);

  const checkPermissions = useCallback(async () => {
    try {
      const granted = await requestBluetoothPermissions();
      setHasPermissions(granted);
      if (!granted) {
        showErrorAlert(
          new Error(
            "Bluetooth permissions are required for check-in sessions.",
          ),
        );
        router.back();
      }
    } catch (error) {
      showErrorAlert(error);
      router.back();
    }
  }, []);

  useEffect(() => {
    checkPermissions();
  }, [checkPermissions]);

  const startBroadcast = useCallback(
    async (uuid: string, major: number, minor: number) => {
      try {
        BleAdvertise.setCompanyId(0x004c); // Apple Inc. Company Identifier
        await BleAdvertise.broadcast(uuid, major, minor);
      } catch (error) {
        showErrorAlert(error);
        router.back();
      }
    },
    [],
  );

  const stopBroadcast = useCallback(async () => {
    try {
      await BleAdvertise.stopBroadcast();
    } catch {
      // Ignore errors on unmount
    }
  }, []);

  useEffect(() => {
    if (hasPermissions === null) return; // Wait until permissions are checked

    if (
      typeof secret !== "string" ||
      typeof expiresAt !== "string" ||
      typeof uuid !== "string" ||
      typeof major !== "string" ||
      typeof minor !== "string"
    ) {
      showErrorAlert(new Error("Invalid session parameters."));
      router.back();
      return;
    }

    const majorInt = parseInt(major, 10);
    const minorInt = parseInt(minor, 10);

    if (isNaN(majorInt) || isNaN(minorInt)) {
      showErrorAlert(new Error("Invalid session parameters (major/minor)."));
      router.back();
      return;
    }

    startBroadcast(uuid, majorInt, minorInt);

    const expiryDate = new Date(expiresAt);
    const now = new Date();

    if (expiryDate <= now) {
      showErrorAlert(new Error("The check-in session has already expired."));
      router.back();
      return;
    }

    const timer = setTimeout(() => {
      router.back();
    }, expiryDate.getTime() - now.getTime());

    return () => {
      clearTimeout(timer);
      stopBroadcast();
    };
  }, [
    hasPermissions,
    secret,
    expiresAt,
    uuid,
    major,
    minor,
    startBroadcast,
    stopBroadcast,
  ]);

  if (hasPermissions === null) {
    return (
      <ScreenView centerHorizontal centerVertical>
        <ActivityIndicator />
      </ScreenView>
    );
  }

  return (
    <ScreenView centerHorizontal centerVertical>
      <Paragraph>Check-in session secret:</Paragraph>
      <H1>{secret}</H1>
      <ActivityIndicator />
    </ScreenView>
  );
};
