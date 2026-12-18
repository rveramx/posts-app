import type { PostComment } from "@/api/posts";
import { AppText } from "@/components/app-text";
import { useColors } from "@/theme/theme";
import { radius, space } from "@/theme/tokens";
import { StyleSheet, View } from "react-native";

export function CommentItem({ comment }: { comment: PostComment }) {
  const colors = useColors();

  return (
    <View style={[styles.item, { backgroundColor: colors.bg.surface }]}>
      <AppText variant="caption">{comment.name}</AppText>
      <AppText variant="caption" color="muted">
        {comment.email}
      </AppText>
      <AppText>{comment.body}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  item: { gap: space.xs, padding: space.lg, borderRadius: radius.md },
});
