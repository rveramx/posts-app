import { typography, useColors } from "@/theme/theme";
import { fonts, radius, space } from "@/theme/tokens";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, TextInput, View, type TextInputProps } from "react-native";

export function SearchBar(props: TextInputProps) {
  const colors = useColors();

  return (
    <View style={[styles.container, { backgroundColor: colors.bg.surface }]}>
      <Ionicons name="search" size={18} color={colors.text.muted} />
      <TextInput
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        clearButtonMode="while-editing"
        maxFontSizeMultiplier={1.6}
        placeholderTextColor={colors.text.muted}
        {...props}
        style={[styles.input, { color: colors.text.primary }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    paddingHorizontal: space.md,
    borderRadius: radius.md,
  },
  input: {
    flex: 1,
    paddingVertical: space.md,
    fontFamily: fonts.regular,
    fontSize: typography.body.fontSize,
  },
});
