import type { PostWithCount } from "./queries";

export function filterPosts(
  posts: PostWithCount[],
  query: string,
  onlyIds?: number[],
) {
  const q = query.trim().toLowerCase();
  return posts.filter(
    (post) =>
      (!onlyIds || onlyIds.includes(post.id)) &&
      (post.title.toLowerCase().includes(q) ||
        post.body.toLowerCase().includes(q)),
  );
}
