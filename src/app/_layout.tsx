import { queryClient } from "@/api/query-client";
import { useColors } from "@/theme/theme";
import { fonts } from "@/theme/tokens";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";

export default function RootLayout() {
  const colors = useColors();

  return (
    <QueryClientProvider client={queryClient}>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg.canvas },
          headerTintColor: colors.text.primary,
          headerTitleStyle: { fontFamily: fonts.semibold },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.bg.canvas },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Posts" }} />
        <Stack.Screen name="post/[id]" options={{ title: "Post" }} />
      </Stack>
    </QueryClientProvider>
  );
}
