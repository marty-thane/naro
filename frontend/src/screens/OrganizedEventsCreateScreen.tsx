import React, { useState, useRef } from "react";
import { router } from "expo-router";
import {
  ScreenView,
  TextInput,
  DateTimeInput,
  PrimaryButton,
  DateTimeInputRef,
} from "@/components";
import { useApi } from "@/hooks";
import { CreateEventRequest } from "@/api/generated";
import { showErrorAlert } from "@/utils";

export const OrganizedEventsCreateScreen = () => {
  const [displayName, setDisplayName] = useState("");
  const [startTime, setStartTime] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const api = useApi();

  const dateTimeInputRef = useRef<DateTimeInputRef>(null);

  const handleCreateEvent = async () => {
    setLoading(true);
    try {
      const eventData: CreateEventRequest = {
        display_name: displayName,
        start_time: startTime.toISOString(),
      };
      await api.events.createEventEventsPost(eventData);
      router.back();
    } catch (error) {
      showErrorAlert(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenView>
      <TextInput
        placeholder="Display Name"
        value={displayName}
        onChangeText={setDisplayName}
        autoCapitalize="words"
        returnKeyType="next"
        onSubmitEditing={() => dateTimeInputRef.current?.focus()}
      />
      <DateTimeInput
        ref={dateTimeInputRef}
        value={startTime}
        onChange={setStartTime}
      />
      <PrimaryButton
        title="Create Event"
        onPress={handleCreateEvent}
        loading={loading}
      />
    </ScreenView>
  );
};
