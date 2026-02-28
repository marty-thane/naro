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

export const SignupScreen = () => {
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();

  const displayNameInputRef = useRef<RNTextInput>(null);
  const passwordInputRef = useRef<RNTextInput>(null);

  const handleSignup = async () => {
    setLoading(true);
    try {
      await signUp({ username, display_name: displayName, password });
      // No explicit navigation needed here, as the root layout handles redirection on successful authentication.
    } catch (error) {
      showErrorAlert(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenView centerHorizontal centerVertical>
      <H1>Want to join us?</H1>
      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        returnKeyType="next"
        onSubmitEditing={() => displayNameInputRef.current?.focus()}
        blurOnSubmit={false}
      />
      <TextInput
        ref={displayNameInputRef}
        placeholder="Display Name"
        value={displayName}
        onChangeText={setDisplayName}
        autoCapitalize="words"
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
        onSubmitEditing={handleSignup}
      />
      <PrimaryButton title="Sign Up" onPress={handleSignup} loading={loading} />
      <View style={{ flexDirection: "row" }}>
        <Paragraph>Already have an account? </Paragraph>
        <Link onPress={() => router.push("/login")}>Log In</Link>
      </View>
    </ScreenView>
  );
};
