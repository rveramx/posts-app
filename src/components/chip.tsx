import { useColors } from "@/theme/theme";
import { radius, space } from "@/theme/tokens";
import { Pressable, StyleSheet } from "react-native";
import { AppText } from "./app-text";

type Props = { label: string; selected: boolean; onPress: () => void };

export function Chip({ label, selected, onPress }: Props) {
  const colors = useColors();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? colors.accent.primary : colors.bg.surface,
        },
      ]}
    >
      <AppText variant="caption" color={selected ? "onAccent" : "primary"}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: space.md,
    paddingHorizontal: space.lg,
    borderRadius: radius.lg,
  },
});
