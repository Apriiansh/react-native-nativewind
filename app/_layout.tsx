import { Stack } from "expo-router";
import * as React from "react";
import "./globals.css";

function RootStack() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
