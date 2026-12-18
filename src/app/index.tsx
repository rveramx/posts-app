import { AppText } from "@/components/app-text";
import { useFavorites, useIsFavorite } from "@/features/posts/favorites-store";
import { Pressable, StyleSheet, View } from "react-native";

export default function Index() {
  const isFavorite = useIsFavorite(1);
  const toggle = useFavorites((state) => state.toggle);

  return (
    <View style={styles.container}>
      <AppText>Edit src/app/index.tsx to edit this screen.</AppText>
       <Pressable onPress={() => toggle(1)}><AppText>{isFavorite ? "favorited" : "not favorited"}</AppText></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
