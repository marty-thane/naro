import React, { useState, forwardRef } from "react";
import {
  View,
  TextInput as RNTextInput,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps as RNTextInputProps,
} from "react-native";
import { colors, radii, fontSizes } from "./constants";

interface TextInputProps extends RNTextInputProps {
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
}

export const TextInput = forwardRef<RNTextInput, TextInputProps>(({
  containerStyle,
  inputStyle,
  onFocus,
  onBlur,
  ...rest
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (event: any) => {
    setIsFocused(true);
    onFocus && onFocus(event);
  };

  const handleBlur = (event: any) => {
    setIsFocused(false);
    onBlur && onBlur(event);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <RNTextInput
        ref={ref}
        style={[styles.input, isFocused && styles.focusedInput, inputStyle]}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholderTextColor={colors.text.disabled}
        {...rest}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: "100%",
  },
  input: {
    borderWidth: 1,
    borderColor: colors.neutral.border,
    borderRadius: radii.small,
    paddingVertical: 8,
    paddingHorizontal: 16,
    fontSize: fontSizes.sm,
    color: colors.text.primary,
    backgroundColor: colors.neutral.surface,
  },
  focusedInput: {
    borderColor: colors.brand.primary.base,
  },
});
