import { ApiError } from "@/api/client";
import { useColors } from "@/theme/theme";
import { radius, space } from "@/theme/tokens";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "./app-text";

export function ErrorState({
  error,
  onRetry,
}: {
  error: Error;
  onRetry: () => void;
}) {
  const colors = useColors();
  const offline = error instanceof ApiError && error.isOffline;

  return (
    <View style={styles.container}>
      <Ionicons
        name={offline ? "cloud-offline-outline" : "alert-circle-outline"}
        size={40}
        color={colors.text.error}
      />
      <AppText variant="title" color="error">
        {offline ? "You are offline" : "Something went wrong"}
      </AppText>
      <AppText color="muted">
        {offline
          ? "Check your connection and try again"
          : "There was a problem loading this"}
      </AppText>
      <Pressable
        onPress={onRetry}
        accessibilityRole="button"
        style={[styles.button, { backgroundColor: colors.accent.primary }]}
      >
        <AppText color="onAccent">Try again</AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: space.sm,
    padding: space.xl,
  },
  button: {
    marginTop: space.md,
    paddingVertical: space.md,
    paddingHorizontal: space.xl,
    borderRadius: radius.md,
  },
});
