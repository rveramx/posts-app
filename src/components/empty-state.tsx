import { space } from "@/theme/tokens";
import { StyleSheet, View } from "react-native";
import { AppText } from "./app-text";

export function EmptyState({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <View style={styles.container}>
      <AppText variant="title">{title}</AppText>
      <AppText color="muted" style={styles.message}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: space.sm,
    paddingTop: space.xxl,
    paddingHorizontal: space.xl,
  },
  message: { textAlign: "center" },
});
