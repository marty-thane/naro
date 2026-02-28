import React from "react";
import {
  StyleSheet,
  ViewStyle,
  KeyboardAvoidingViewProps,
  KeyboardAvoidingView,
  Platform,
  Pressable, // Use Pressable instead of TouchableWithoutFeedback
  Keyboard,
} from "react-native";
import { colors } from "./constants";

interface ScreenViewProps extends KeyboardAvoidingViewProps {
  centerHorizontal?: boolean;
  centerVertical?: boolean;
  style?: ViewStyle;
  children: React.ReactNode;
}

export const ScreenView: React.FC<ScreenViewProps> = ({
  centerHorizontal = false,
  centerVertical = false,
  style,
  children,
  ...rest
}) => {
  const containerStyles: ViewStyle[] = [styles.container];

  if (centerHorizontal) {
    containerStyles.push(styles.centerHorizontal);
  }
  if (centerVertical) {
    containerStyles.push(styles.centerVertical);
  }

  return (
    <Pressable
      onPress={Keyboard.dismiss}
      accessible={false}
      style={styles.pressableContainer}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={[containerStyles, style]}
        {...(rest as KeyboardAvoidingViewProps)}
      >
        {children}
      </KeyboardAvoidingView>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.background,
    paddingHorizontal: 16,
  },
  pressableContainer: {
    flex: 1,
  },
  centerHorizontal: {
    alignItems: "center",
  },
  centerVertical: {
    justifyContent: "center",
  },
});
