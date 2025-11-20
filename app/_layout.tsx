import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../src/assets/configs/colors";
import { StatusBar } from "react-native";

export default function Layout() {
  return <SafeAreaView
    style={{ flex: 1, backgroundColor: Colors.PRIMARY }}>
    <StatusBar translucent />
    <Stack screenOptions={{ headerShown: false }} />
  </SafeAreaView>;
}