import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: "#0B0B0F" },
            headerTintColor: "#fff",
            contentStyle: { backgroundColor: "#0B0B0F" }
          }}
        />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
