import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from "react-native";
import { colors, fontSizes, radii } from "./constants";
import { SchemasEventsEventSchema } from "@/api/generated";
import { formatDateTime } from "@/utils";

interface EventCardProps {
  event: SchemasEventsEventSchema;
  onPress: (eventId: number) => void;
  style?: ViewStyle;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  onPress,
  style,
}) => {
  const formattedTime = formatDateTime(new Date(event.start_time));

  return (
    <TouchableOpacity
      style={[styles.card, style]}
      onPress={() => onPress(event.id)}
      activeOpacity={0.7}
    >
      <View>
        <Text style={styles.eventName}>{event.display_name}</Text>
        <Text style={styles.eventTime}>{formattedTime}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.neutral.surface,
    borderRadius: radii.medium,
    padding: 16,
    marginBottom: 16,
    marginHorizontal: 16,
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Shadow for Android
    elevation: 3,
  },
  eventName: {
    fontSize: fontSizes.md,
    fontWeight: "bold",
    color: colors.text.primary,
    marginBottom: 4,
  },
  eventTime: {
    fontSize: fontSizes.sm,
    color: colors.text.secondary,
  },
});
