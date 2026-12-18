import { AppText } from "@/components/app-text";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { CommentItem } from "@/features/posts/comment-item";
import { FavoriteButton } from "@/features/posts/favorite-button";
import { PostCardSkeleton } from "@/features/posts/post-card";
import { usePost, usePostComments } from "@/features/posts/queries";
import { space } from "@/theme/tokens";
import { Stack, useLocalSearchParams } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PostScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const postId = Number(id);
  const post = usePost(postId);
  const comments = usePostComments(postId);
  const insets = useSafeAreaInsets();

  if (post.isPending) {
    return (
      <View style={styles.content}>
        <PostCardSkeleton />
      </View>
    );
  }

  if (!post.data) {
    return post.error ? (
      <ErrorState error={post.error} onRetry={post.refetch} />
    ) : (
      <EmptyState title="Post not found" message="It may have been removed." />
    );
  }

  const commentsFallback = comments.isPending ? (
    <AppText color="muted">Loading comments...</AppText>
  ) : comments.error ? (
    <ErrorState error={comments.error} onRetry={comments.refetch} />
  ) : (
    <AppText color="muted">No comments yet.</AppText>
  );

  return (
    <>
      <Stack.Screen
        options={{ headerRight: () => <FavoriteButton postId={postId} /> }}
      />
      <FlatList
        data={comments.data}
        keyExtractor={(comment) => String(comment.id)}
        renderItem={({ item }) => <CommentItem comment={item} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <AppText variant="title" style={styles.title}>
              {post.data.title}
            </AppText>
            <AppText>{post.data.body}</AppText>
            <AppText variant="caption" color="muted">
              Comments
            </AppText>
          </View>
        }
        ListEmptyComponent={commentsFallback}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + space.lg },
        ]}
      />
    </>
  );
}

const styles = StyleSheet.create({
  content: { padding: space.lg, gap: space.md },
  header: { gap: space.sm, paddingBottom: space.sm },
  title: { textTransform: "capitalize" },
});
