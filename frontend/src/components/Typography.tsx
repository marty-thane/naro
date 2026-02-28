import React from "react";
import { Text, StyleSheet, TextStyle, TouchableOpacity } from "react-native";
import { fontSizes, colors } from "./constants";

interface TypographyProps {
  children: React.ReactNode;
  style?: TextStyle;
}

interface LinkProps {
  children: React.ReactNode;
  style?: TextStyle;
  onPress: () => void;
}

export const H1: React.FC<TypographyProps> = ({ children, style }) => {
  return <Text style={[styles.h1, style]}>{children}</Text>;
};

export const H2: React.FC<TypographyProps> = ({ children, style }) => {
  return <Text style={[styles.h2, style]}>{children}</Text>;
};

export const Paragraph: React.FC<TypographyProps> = ({ children, style }) => {
  return <Text style={[styles.paragraph, style]}>{children}</Text>;
};

export const Link: React.FC<LinkProps> = ({ children, style, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Text style={[styles.link, style]}>{children}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  h1: {
    fontSize: fontSizes.xl,
    color: colors.text.primary,
    marginBottom: 16,
    fontWeight: "bold",
  },
  h2: {
    fontSize: fontSizes.lg,
    color: colors.text.primary,
    marginBottom: 16,
    fontWeight: "bold",
  },
  paragraph: {
    fontSize: fontSizes.sm,
    color: colors.text.secondary,
    marginBottom: 16,
  },
  link: {
    fontSize: fontSizes.sm,
    color: colors.brand.primary.base,
    marginBottom: 16,
  },
});
