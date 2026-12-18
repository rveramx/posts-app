import { Chip } from "@/components/chip";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { SearchBar } from "@/components/search-bar";
import { useFavorites } from "@/features/posts/favorites-store";
import { filterPosts } from "@/features/posts/filter-posts";
import { PostCard, PostCardSkeleton } from "@/features/posts/post-card";
import { usePostFeed } from "@/features/posts/queries";
import { space } from "@/theme/tokens";
import { NO_IDS, SKELETON_ROWS } from "@/utils/constants";
import { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function FeedScreen() {
  const { items, isPending, error, refetch } = usePostFeed();
  const [query, setQuery] = useState("");
  const [isFavoritesOnly, setIsFavoritesOnly] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const insets = useSafeAreaInsets();

  /**
   * Subscribe to favorite ids only while the filter is on, otherwise toggling
   * a favorite re-renders just that card, instead fo the whole screen.
   */
  const favoriteIds = useFavorites((state) =>
    isFavoritesOnly ? state.ids : NO_IDS,
  );

  if (isPending) {
    return (
      <View style={styles.list}>
        {SKELETON_ROWS.map((row) => (
          <PostCardSkeleton key={row} />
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

  const visible = filterPosts(
    items ?? [],
    query,
    isFavoritesOnly ? favoriteIds : undefined,
  );

  const empty =
    isFavoritesOnly && favoriteIds.length === 0
      ? {
          title: "No favorites yet",
          message: "Tap the heart on any post to keep it here.",
        }
      : { title: "No matches", message: `Nothing matches "${query.trim()}".` };

  /**
   * Local flag instead of isRefetching: background refetches (app focus(
   * shouldn't make the pull-to-refresh spinner appear on their own.
   */
  const onRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.controls}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search posts"
          accessibilityLabel="Search posts"
        />
        <Chip
          label="Favorites"
          selected={isFavoritesOnly}
          onPress={() => setIsFavoritesOnly((on) => !on)}
        />
      </View>
      <FlatList
        data={visible}
        keyExtractor={(post) => String(post.id)}
        renderItem={({ item }) => <PostCard post={item} />}
        ListEmptyComponent={<EmptyState {...empty} />}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + space.lg },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    paddingHorizontal: space.lg,
    paddingTop: space.sm,
  },
  list: { padding: space.lg, gap: space.md },
});
