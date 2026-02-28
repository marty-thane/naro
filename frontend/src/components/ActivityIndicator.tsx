import React from "react";
import {
  ActivityIndicator as RNActivityIndicator,
  StyleSheet,
} from "react-native";
import { colors } from "./constants";

interface ActivityIndicatorProps {
  size?: "small" | "large";
  color?: string;
}

export const ActivityIndicator: React.FC<ActivityIndicatorProps> = ({
  size = "large",
  color = colors.brand.primary.base,
}) => {
  return (
    <RNActivityIndicator size={size} color={color} style={styles.indicator} />
  );
};

const styles = StyleSheet.create({
  indicator: {
    // Add any specific styles if needed, e.g., margin
  },
});
