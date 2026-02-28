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

export const OrganizedEventsListScreen = () => {
  const [events, setEvents] = useState<SchemasEventsEventSchema[]>([]);
  const [loading, setLoading] = useState(true);
  const api = useApi();

  const fetchOrganizedEvents = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.events.getOrganizedEventsEventsOrganizedGet();
      setEvents(response.data.events);
    } catch (error) {
      showErrorAlert(error);
    } finally {
      setLoading(false);
    }
  }, [api]);

  useFocusEffect(
    useCallback(() => {
      fetchOrganizedEvents();
    }, [fetchOrganizedEvents]),
  );

  const handlePressEvent = (eventId: number) => {
    router.push(`/organized-events/${eventId}`);
  };

  const handlePressCreateEvent = () => {
    router.push("/organized-events/create");
  };

  if (loading) {
    return (
      <ScreenView centerHorizontal centerVertical>
        <ActivityIndicator />
        <FabButton iconName="add" onPress={handlePressCreateEvent} />
      </ScreenView>
    );
  }

  if (events.length === 0) {
    return (
      <ScreenView centerHorizontal centerVertical>
        <Paragraph> You haven&apos;t organized any events yet.</Paragraph>
        <FabButton iconName="add" onPress={handlePressCreateEvent} />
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
      <FabButton iconName="add" onPress={handlePressCreateEvent} />
    </ScreenView>
  );
};
