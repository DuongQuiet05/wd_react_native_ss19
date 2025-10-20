import { initLoginIfNeeded } from "@/utils/auto-login";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import React, { useEffect } from "react";
const queryClient = new QueryClient();

export default function RootLayout() {
  useEffect(() => {
    initLoginIfNeeded();
  }, []);

  // Layout gốc để quản lý các màn hình modal trong tương lai
  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }} />
    </QueryClientProvider>
  );
}
