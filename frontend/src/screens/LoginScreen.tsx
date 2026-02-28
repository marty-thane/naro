import React, { useState, useRef } from "react";
import { View, TextInput as RNTextInput } from "react-native";
import { router } from "expo-router";
import {
  ScreenView,
  TextInput,
  PrimaryButton,
  H1,
  Paragraph,
  Link,
} from "@/components";
import { useAuth } from "@/hooks";
import { showErrorAlert } from "@/utils";

export const LoginScreen = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();

  const passwordInputRef = useRef<RNTextInput>(null);

  const handleLogin = async () => {
    setLoading(true);
    try {
      await signIn(username, password);
      // No explicit navigation needed here, as the root layout handles redirection on successful authentication.
    } catch (error) {
      showErrorAlert(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenView centerHorizontal centerVertical>
      <H1>Welcome back!</H1>
      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        returnKeyType="next"
        onSubmitEditing={() => passwordInputRef.current?.focus()}
        blurOnSubmit={false}
      />
      <TextInput
        ref={passwordInputRef}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        returnKeyType="done"
        onSubmitEditing={handleLogin}
      />
      <PrimaryButton title="Log In" onPress={handleLogin} loading={loading} />
      <View style={{ flexDirection: "row" }}>
        <Paragraph>Don&apos;t have an account? </Paragraph>
        <Link onPress={() => router.replace("/signup")}>Sign Up</Link>
      </View>
    </ScreenView>
  );
};
