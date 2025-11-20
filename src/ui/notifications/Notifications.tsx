import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import dayjs from "dayjs";
import { INotification, notifications, tabs } from "./mock/notifications";
import { Header } from "./components/Header";
import { NotificationItem } from "./components/NotificationItem";
import { Colors } from "../../assets/configs/colors";

export default function NotificationsScreen() {
  const [activeTab, setActiveTab] = useState<"All" | INotification["type"]>("All");

  const filtered =
    activeTab === "All"
      ? notifications
      : notifications.filter((n) => n.type === activeTab);

  const grouped = filtered.reduce<Record<string, INotification[]>>((acc, item) => {
    const dateKey = dayjs(item.date).format("YYYY-MM-DD");
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(item);
    return acc;
  }, {});

  const sortedDates = Object.keys(grouped).sort((a, b) => (a < b ? 1 : -1));

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.tabs}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tabItem, isActive && styles.activeTabItem]}
            >
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <FlatList
        data={sortedDates}
        keyExtractor={(date) => date}
        renderItem={({ item }) => (
          <NotificationItem item={item} groupedData={grouped} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
     backgroundColor: Colors.PRIMARY, 
     padding: 16,
     },
  tabs: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 74,
  },

  tabItem: {
    paddingBottom: 8,
    alignItems: "center",
    paddingHorizontal: 6,
  },

  activeTabItem: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.ORANGE,
  },

  tabText: {
    color: Colors.GRAY,
    fontSize: 14,
    fontWeight: "400",
  },

  activeTabText: {
    color: Colors.SECONDARY,
    fontWeight: "600",
  },
});
