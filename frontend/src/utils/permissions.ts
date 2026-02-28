import { PermissionsAndroid, Platform } from "react-native";

export const requestBluetoothPermissions = async (): Promise<boolean> => {
  if (Platform.OS !== "android") {
    return true;
  }

  const permissions = [
    PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
    PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
    PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE,
    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  ];

  const granted = await PermissionsAndroid.requestMultiple(permissions);

  return permissions.every(
    (permission) => granted[permission] === PermissionsAndroid.RESULTS.GRANTED,
  );
};
