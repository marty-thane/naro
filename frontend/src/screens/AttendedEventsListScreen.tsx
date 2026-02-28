import React, { useState, useCallback } from "react";
import { FlatList } from "react-native";
import { router, useFocusEffect } from "expo-router";
import {
  ScreenView,
  EventCard,
  FabButton,
  ActivityIndicator,
  Paragraph,
} from "@/components";
import { useApi } from "@/hooks";
import { SchemasEventsEventSchema } from "@/api/generated";
import { showErrorAlert } from "@/utils";

export const AttendedEventsListScreen = () => {
  const [events, setEvents] = useState<SchemasEventsEventSchema[]>([]);
  const [loading, setLoading] = useState(true);
  const api = useApi();

  const fetchAttendedEvents = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.events.getAttendedEventsEventsAttendedGet();
      setEvents(response.data.events);
    } catch (error) {
      showErrorAlert(error);
    } finally {
      setLoading(false);
    }
  }, [api]);

  useFocusEffect(
    useCallback(() => {
      fetchAttendedEvents();
    }, [fetchAttendedEvents]),
  );

  const handlePressEvent = (_eventId: number) => {
    // Event cards for attended events are not pressable
    return;
  };

  const handlePressCheckin = () => {
    router.push("/attended-events/checkin");
  };

  if (loading) {
    return (
      <ScreenView centerHorizontal centerVertical>
        <ActivityIndicator />
        <FabButton iconName="check" onPress={handlePressCheckin} />
      </ScreenView>
    );
  }

  if (events.length === 0) {
    return (
      <ScreenView centerHorizontal centerVertical>
        <Paragraph>You haven&apos;t attended any events yet.</Paragraph>
        <FabButton iconName="check" onPress={handlePressCheckin} />
      </ScreenView>
    );
  }

  return (
    <ScreenView style={{ paddingHorizontal: 0, paddingVertical: 0 }}>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <EventCard event={item} onPress={handlePressEvent} />
        )}
      />
      <FabButton iconName="check" onPress={handlePressCheckin} />
    </ScreenView>
  );
};
