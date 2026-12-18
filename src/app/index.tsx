import { AppText } from "@/components/app-text";
import { usePostFeed } from "@/features/posts/queries";
import { StyleSheet, View } from "react-native";

export default function Index() {
  const { items, isPending, error } = usePostFeed();
  return (
    <View style={styles.container}>
      <AppText>{isPending ? "loading..." : error ? error.message : `${items?.length} posts, first has ${items?.[0]?.commentCount} comments`}</AppText>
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
