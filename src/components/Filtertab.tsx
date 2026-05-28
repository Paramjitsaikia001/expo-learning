import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { FILTER_OPTIONS, FilterOptions } from "@/constants/tasks";
import Colors from "@/constants/colors";

type FiltertabProps = {
  selected: FilterOptions;
  onSelected: (filter: FilterOptions) => void;
};

const Filtertab = ({ selected, onSelected }: FiltertabProps) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      
    >
      <FlatList
        data={FILTER_OPTIONS}
        keyExtractor={(item) => item}
        renderItem={( {item ,index}) => (
          <TouchableOpacity
            key={item}
            style={[styles.tab, item == selected && styles.tabSelected]}
            onPress={() =>{ onSelected(item); console.log(item)}}
          >
            <Text
              style={[
                styles.tabText,
                item == selected && styles.tabTextSelected,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
  )}
          horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      />
    </ScrollView>
  );
};

export default Filtertab;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 10,
    paddingVertical: 12,
  },
  tab: {
    alignSelf: "flex-start",
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.textSecondary,
  },
  tabTextSelected: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
