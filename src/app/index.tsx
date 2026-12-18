import { ErrorState } from "@/components/error-state";
import { PostCard, PostCardSkeleton } from "@/features/posts/posts-card";
import { usePostFeed } from "@/features/posts/queries";
import { space } from "@/theme/tokens";
import { FlatList, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const { items, isPending, error, refetch } = usePostFeed();
  const insets = useSafeAreaInsets();

  if (isPending) {
    return (
      <View style={styles.list}>
        {Array.from({ length: 6 }, (_, i) => (
          <PostCardSkeleton key={i} />
        ))}
      </View>
    );
  }

  /**
   * Only take over the screen when there is nothing cached,
   * failed background re fetch keeps the stale list visible
   */

  if (error && !items) {
    return <ErrorState error={error} onRetry={refetch} />;
  }

  return (
    <FlatList
      data={items}
      keyExtractor={(post) => String(post.id)}
      renderItem={({ item }) => <PostCard post={item} />}
      contentContainerStyle={[
        styles.list,
        { paddingBottom: insets.bottom + space.lg },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: space.lg, gap: space.md },
});
