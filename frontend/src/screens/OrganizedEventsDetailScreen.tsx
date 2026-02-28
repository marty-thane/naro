import React, { useState, useCallback } from "react";
import { FlatList } from "react-native";
import { router, useLocalSearchParams, useFocusEffect } from "expo-router";
import {
  ScreenView,
  H1,
  H2,
  Paragraph,
  PrimaryButton,
  ActivityIndicator,
} from "@/components";
import { useApi } from "@/hooks";
import {
  GetOrganizedEventDetailsResponse,
  CreateCheckinSessionRequest,
  UserSchema,
} from "@/api/generated";
import { formatDateTime, showErrorAlert } from "@/utils";

export const OrganizedEventsDetailScreen = () => {
  const { id } = useLocalSearchParams();
  const eventId = typeof id === "string" ? parseInt(id, 10) : undefined;

  const [eventDetails, setEventDetails] =
    useState<GetOrganizedEventDetailsResponse | null>(null);
  const [loadingEvent, setLoadingEvent] = useState(true);
  const [creatingSession, setCreatingSession] = useState(false);
  const api = useApi();

  const fetchEventDetails = useCallback(async () => {
    if (eventId === undefined) {
      return;
    }
    setLoadingEvent(true);
    try {
      const response =
        await api.events.getOrganizedEventDetailsEventsOrganizedEventIdGet(
          eventId,
        );
      setEventDetails(response.data);
    } catch (error) {
      showErrorAlert(error);
    } finally {
      setLoadingEvent(false);
    }
  }, [api, eventId]);

  useFocusEffect(
    useCallback(() => {
      fetchEventDetails();
    }, [fetchEventDetails]),
  );

  const handleCreateCheckinSession = async () => {
    if (eventId === undefined) {
      return;
    }
    setCreatingSession(true);
    try {
      const createSessionRequest: CreateCheckinSessionRequest = {
        event_id: eventId,
      };
      const response =
        await api.checkInSessions.createCheckinSessionCheckinSessionsPost(
          createSessionRequest,
        );
      router.push({
        pathname: "/checkin-sessions/organizer",
        params: {
          uuid: response.data.id,
          secret: response.data.secret,
          major: response.data.major,
          minor: response.data.minor,
          expiresAt: response.data.expires_at,
        },
      });
    } catch (error) {
      showErrorAlert(error);
    } finally {
      setCreatingSession(false);
    }
  };

  if (loadingEvent) {
    return (
      <ScreenView centerHorizontal centerVertical>
        <ActivityIndicator />
      </ScreenView>
    );
  }

  if (!eventDetails) {
    return (
      <ScreenView centerHorizontal centerVertical>
        <Paragraph>Event not found or an error occurred.</Paragraph>
      </ScreenView>
    );
  }

  return (
    <ScreenView>
      <H1>{eventDetails.display_name}</H1>
      <Paragraph>{formatDateTime(new Date(eventDetails.start_time))}</Paragraph>

      <PrimaryButton
        title="Create Check-in Session"
        onPress={handleCreateCheckinSession}
        loading={creatingSession}
      />

      <H2>Attendees ({eventDetails.attendees.length})</H2>
      {eventDetails.attendees.length === 0 ? (
        <Paragraph style={{ textAlign: "center" }}>No attendees yet.</Paragraph>
      ) : (
        <FlatList
          data={eventDetails.attendees}
          keyExtractor={(attendee: UserSchema) => attendee.id.toString()}
          renderItem={({ item }) => <Paragraph>{item.display_name}</Paragraph>}
        />
      )}
    </ScreenView>
  );
};
