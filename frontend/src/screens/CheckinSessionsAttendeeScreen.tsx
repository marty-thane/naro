import React, { useEffect, useState, useCallback } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { DeviceEventEmitter } from "react-native";
import { startScanning, stopScanning } from "react-native-beacon-radar";
import { ScreenView, H1, Paragraph, ActivityIndicator } from "@/components";
import { requestBluetoothPermissions, showErrorAlert } from "@/utils";
import { useApi } from "@/hooks";

interface Beacon {
  uuid: string;
  major: number;
  minor: number;
  distance: number;
  rssi: number;
}

export const CheckinSessionsAttendeeScreen = () => {
  const { secret, uuid, displayName, expiresAt } = useLocalSearchParams();
  const [hasPermissions, setHasPermissions] = useState<boolean | null>(null);
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const api = useApi();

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

  const startBeaconScanning = useCallback(async (scanUuid: string) => {
    try {
      await startScanning(scanUuid, {
        useForegroundService: false,
        useBackgroundScanning: false,
      });
    } catch (error) {
      showErrorAlert(error);
      router.back();
    }
  }, []);

  const stopBeaconScanning = useCallback(async () => {
    try {
      await stopScanning();
    } catch {
      // Ignore errors on unmount or if already stopped
    }
  }, []);

  useEffect(() => {
    if (hasPermissions === null || isCheckingIn) return;

    if (
      typeof uuid !== "string" ||
      typeof secret !== "string" ||
      typeof displayName !== "string" ||
      typeof expiresAt !== "string"
    ) {
      showErrorAlert(new Error("Invalid session parameters."));
      router.back();
      return;
    }

    const expiryDate = new Date(expiresAt);
    const now = new Date();

    if (expiryDate <= now) {
      showErrorAlert(new Error("The check-in session has already expired."));
      router.back();
      return;
    }

    const handleBeaconsDetected = async (detectedBeacons: Beacon[]) => {
      if (isCheckingIn) return;

      const matchingBeacons = detectedBeacons.filter(
        (beacon) => beacon.uuid.toLowerCase() === uuid.toLowerCase(),
      );

      if (matchingBeacons.length > 0) {
        const closestBeacon = matchingBeacons.reduce((prev, current) =>
          prev.distance < current.distance ? prev : current,
        );

        setIsCheckingIn(true);
        await stopBeaconScanning(); // Stop scanning once a beacon is detected and we are attempting check-in

        try {
          await api.checkInSessions.submitCheckinCheckinSessionsSessionSecretPost(
            secret,
            {
              major: closestBeacon.major,
              minor: closestBeacon.minor,
            },
          );
          router.replace("/(main)/(tabs)/attended-events"); // Redirect as per user request
        } catch (error) {
          showErrorAlert(error);
          setIsCheckingIn(false);
          // Optionally, restart scanning here or guide the user to re-initiate
        }
      }
    };

    startBeaconScanning(uuid);
    const subscription = DeviceEventEmitter.addListener(
      "onBeaconsDetected",
      handleBeaconsDetected,
    );

    const timer = setTimeout(() => {
      showErrorAlert(new Error("The check-in session has expired."));
      stopBeaconScanning(); // Ensure scanning stops if session expires
      router.back();
    }, expiryDate.getTime() - now.getTime());

    return () => {
      clearTimeout(timer);
      subscription.remove();
      stopBeaconScanning();
    };
  }, [
    hasPermissions,
    uuid,
    secret,
    displayName,
    expiresAt,
    isCheckingIn,
    startBeaconScanning,
    stopBeaconScanning,
    api.checkInSessions,
  ]);

  if (hasPermissions === null || isCheckingIn) {
    return (
      <ScreenView centerHorizontal centerVertical>
        <ActivityIndicator />
      </ScreenView>
    );
  }

  return (
    <ScreenView centerHorizontal centerVertical>
      <Paragraph>Attempting to check in to an event:</Paragraph>
      <H1>{displayName}</H1>
      <ActivityIndicator />
    </ScreenView>
  );
};
