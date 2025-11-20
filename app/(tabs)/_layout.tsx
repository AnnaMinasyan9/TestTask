import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";
import { Icon } from "../../src/components/Icon";
import { Colors } from "../../src/assets/configs/colors";

export default function TabsLayout() {

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBarStyle,
        tabBarLabelStyle: styles.tabBarLabelStyle,
        tabBarActiveTintColor: Colors.ORANGE,
        tabBarInactiveTintColor: Colors.SECONDARY,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <Icon name="Home" fill={focused ? Colors.ORANGE : Colors.SECONDARY} />
          ),
        }}
      />

      <Tabs.Screen
        name="payments"
        options={{
          title: "Payments",
          tabBarIcon: ({ focused }) => (
            <Icon name="Payments" fill={focused ? Colors.ORANGE : Colors.SECONDARY} />
          ),
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: ({ focused }) => (
            <Icon name="History" fill={focused ? Colors.ORANGE : Colors.SECONDARY} />
          ),
        }}
      />

      <Tabs.Screen
        name="analytics"
        options={{
          title: "Analytics",
          tabBarIcon: ({ focused }) => (
            <Icon name="Analytics" fill={focused ? Colors.ORANGE : Colors.SECONDARY} />
          ),
        }}
      />

      <Tabs.Screen
        name="chats"

        options={{
          title: "Chats",

          tabBarIcon: ({ focused }) => (
            <Icon name="Chats" fill={focused ? "orange" : "white"} />
          ),
        }}
      />
    </Tabs>
  );
}
const styles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: Colors.PRIMARY,
    paddingBottom: 10,
    height: 60,
    borderTopWidth: 0
  },
  tabBarLabelStyle: {
    fontSize: 12,
  },
});