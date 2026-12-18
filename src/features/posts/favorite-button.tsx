import { useColors } from "@/theme/theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, type ViewStyle } from "react-native";
import { useFavorites, useIsFavorite } from "./favorites-store";

export function FavoriteButton({
  postId,
  style,
}: {
  postId: number;
  style?: ViewStyle;
}) {
  const colors = useColors();
  const isFavorite = useIsFavorite(postId);
  const toggle = useFavorites((s) => s.toggle);

  return (
    <Pressable
      style={style}
      hitSlop={12}
      onPress={() => toggle(postId)}
      accessibilityRole="button"
      accessibilityLabel="Favorite"
      accessibilityState={{ selected: isFavorite }}
    >
      <Ionicons
        name={isFavorite ? "heart" : "heart-outline"}
        size={22}
        color={isFavorite ? colors.accent.secondary : colors.text.muted}
      />
    </Pressable>
  );
}
