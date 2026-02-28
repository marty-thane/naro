import React from "react";
import { TouchableOpacity, StyleSheet, ViewStyle } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "./constants";

interface FabButtonProps {
  onPress: () => void;
  iconName: keyof typeof MaterialIcons.glyphMap;
  size?: number;
  iconColor?: string;
  backgroundColor?: string;
  style?: ViewStyle;
}

export const FabButton: React.FC<FabButtonProps> = ({
  onPress,
  iconName,
  size = 60,
  iconColor = colors.text.inverse,
  backgroundColor = colors.brand.primary.base,
  style,
}) => {
  const fabSize = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  return (
    <TouchableOpacity
      style={[styles.fabButton, fabSize, { backgroundColor }, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <MaterialIcons name={iconName} size={size * 0.5} color={iconColor} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fabButton: {
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 20,
    right: 20,
    elevation: 4, // For Android shadow
    shadowColor: "#000", // For iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});
