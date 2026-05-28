import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import Colors from "@/constants/colors";

type DateItem = {
  month: string;
  day: number;
  weekday: string;
  key: string;
};

const generateDate = (): DateItem[] => {
  const base = new Date(2026, 5, 25);
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(base);
    date.setDate(base.getDate() + i);
    return {
      month: date.toLocaleDateString("en-US", { month: "short" }),
      day: date.getDay(),
      weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
      key: date.toISOString(),
    };
  });
};

const DATES = generateDate();
const Default_date = DATES[2].key;

const Dateselector = () => {
  const [selectedDate, setSelectedDate] = useState(Default_date);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <FlatList
        data={DATES}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <TouchableOpacity
            key={item.key}
            style={[
              styles.dateItem,
              item.key == selectedDate && styles.dateItemSelected,
            ]}
            onPress={() => setSelectedDate(item.key)}
          >
            <Text
              style={[
                styles.month,
                item.key == selectedDate && styles.selectedText,
              ]}
            >
              {item.month}
            </Text>
            <Text
              style={[
                styles.day,
                item.key == selectedDate && styles.selectedText,
              ]}
            >
              {item.day}
            </Text>
            <Text
              style={[
                styles.weekday,
                item.key == selectedDate && styles.selectedText,
              ]}
            >
              {item.weekday}
            </Text>
          </TouchableOpacity>
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </ScrollView>
  );
};

export default Dateselector;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 8,
    paddingVertical: 10,
  },
  dateItem: {
    alignItems: "center",
    alignSelf: "flex-start",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    minWidth: 64,
  },
  dateItemSelected: {
    backgroundColor: Colors.primary,
  },
  month: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  day: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  weekday: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  selectedText: {
    color: "#FFFFFF",
  },
});
