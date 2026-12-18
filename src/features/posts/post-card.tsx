import { AppText } from "@/components/app-text";
import { useColors } from "@/theme/theme";
import { radius, space } from "@/theme/tokens";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { FavoriteButton } from "./favorite-button";
import type { PostWithCount } from "./queries";

export function PostCard({ post }: { post: PostWithCount }) {
  const colors = useColors();
  const count = post.commentCount;

  return (
    <View style={[styles.card, { backgroundColor: colors.bg.surface }]}>
      <Pressable
        style={styles.body}
        onPress={() => router.push(`/post/${post.id}`)}
        accessibilityRole="button"
      >
        <AppText variant="title" numberOfLines={2} style={styles.title}>
          {post.title}
        </AppText>
        <AppText color="muted" numberOfLines={3}>
          {post.body}
        </AppText>
        <AppText variant="caption" color="muted">
          {count} {count === 1 ? "comment" : "comments"}
        </AppText>
      </Pressable>
      <FavoriteButton postId={post.id} style={styles.favorite} />
    </View>
  );
}

export function PostCardSkeleton() {
  const colors = useColors();
  const bar = { backgroundColor: colors.border.subtle };

  return (
    <View style={[styles.card, { backgroundColor: colors.bg.surface }]}>
      <View style={styles.body}>
        <View style={[styles.bar, bar, { width: "85%" }]} />
        <View style={[styles.bar, bar, { width: "100%" }]} />
        <View style={[styles.bar, bar, { width: "30%" }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", borderRadius: radius.md },
  body: { flex: 1, gap: space.sm, padding: space.lg },
  favorite: { padding: space.lg },
  bar: { height: 14, borderRadius: radius.sm },
  title: { textTransform: "capitalize" },
});
