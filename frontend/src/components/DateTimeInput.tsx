import React, { useState, useImperativeHandle } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  TextStyle,
  ViewStyle,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { colors, fontSizes, radii } from "./constants";
import { formatDateTime } from "@/utils";

interface DateTimeInputProps {
  value: Date;
  onChange: (date: Date) => void;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  minimumDate?: Date;
  maximumDate?: Date;
}

export interface DateTimeInputRef {
  focus: () => void;
}

export const DateTimeInput = React.forwardRef<
  DateTimeInputRef,
  DateTimeInputProps
>(
  (
    { value, onChange, containerStyle, textStyle, minimumDate, maximumDate },
    ref,
  ) => {
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [tempDate, setTempDate] = useState(value || new Date()); // Stores date selected from date picker

    const isFocused = showDatePicker || showTimePicker;

    const handlePressInput = () => {
      setShowDatePicker(true);
    };

    useImperativeHandle(ref, () => ({
      focus: handlePressInput,
    }));

    const onDateChange = (event: any, selectedDate?: Date) => {
      setShowDatePicker(false);
      if (event.type === "set" && selectedDate) {
        setTempDate(selectedDate);
        setShowTimePicker(true);
      } else {
        // Date picker was dismissed/cancelled, do not show time picker
        setShowTimePicker(false);
      }
    };

    const onTimeChange = (event: any, selectedTime?: Date) => {
      setShowTimePicker(false);
      if (event.type === "set" && selectedTime) {
        // Combine date from tempDate with time from selectedTime
        const newDateTime = new Date(tempDate);
        newDateTime.setHours(selectedTime.getHours());
        newDateTime.setMinutes(selectedTime.getMinutes());
        onChange(newDateTime);
      }
      // If time picker was dismissed/cancelled, just hide it. The original value remains.
    };

    return (
      <View style={[styles.container, containerStyle]}>
        <TouchableOpacity
          onPress={handlePressInput}
          style={[styles.inputContainer, isFocused && styles.focusedInput]}
        >
          <Text style={[styles.inputText, textStyle]}>
            {formatDateTime(value)}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={tempDate}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onDateChange}
            minimumDate={minimumDate}
            maximumDate={maximumDate}
          />
        )}

        {showTimePicker && (
          <DateTimePicker
            value={tempDate} // Use tempDate which has the selected date
            mode="time"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onTimeChange}
          />
        )}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: "100%",
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: colors.neutral.border,
    borderRadius: radii.small,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: colors.neutral.surface,
    minHeight: fontSizes.sm * 2.5,
  },
  inputText: {
    fontSize: fontSizes.sm,
    color: colors.text.primary,
  },
  focusedInput: {
    borderColor: colors.brand.primary.base,
  },
});
