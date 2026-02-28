import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Keyboard, // Import Keyboard
} from "react-native";
import { colors, radii, fontSizes } from "./constants";
import { ActivityIndicator } from "./ActivityIndicator";

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  onPress,
  loading = false,
  style,
  textStyle,
}) => {
  const handlePress = () => {
    Keyboard.dismiss(); // Dismiss keyboard on press
    onPress();
  };

  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={loading ? undefined : handlePress}
      activeOpacity={loading ? 1 : 0.7}
    >
      {loading ? (
        <ActivityIndicator size="small" color={colors.text.inverse} />
      ) : (
        <Text style={[styles.buttonText, textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.brand.primary.base,
    paddingVertical: 12,
    marginBottom: 16,
    borderRadius: radii.small,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  buttonText: {
    color: colors.text.inverse,
    fontSize: fontSizes.sm,
    fontWeight: "bold",
  },
});
