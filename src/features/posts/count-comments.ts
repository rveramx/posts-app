import type { PostComment } from "@/api/posts";

export function countCommentsByPost(comments: PostComment[]) {
  const counts = new Map<number, number>();

  for (const { postId } of comments) {
    counts.set(postId, (counts.get(postId) ?? 0) + 1);
  }
  return counts;
}
