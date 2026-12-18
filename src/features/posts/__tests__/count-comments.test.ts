import type { PostComment } from "@/api/posts";
import { expect, test } from "@jest/globals";
import { countCommentsByPost } from "../count-comments";

const comment = (id: number, postId: number): PostComment => ({
  id,
  postId,
  name: "",
  email: "",
  body: "",
});

test("counts comments per post", () => {
  const counts = countCommentsByPost([
    comment(1, 1),
    comment(2, 1),
    comment(3, 2),
  ]);

  expect(counts.get(1)).toBe(2);
  expect(counts.get(2)).toBe(1);
});

test("posts without comments have no entry", () => {
  expect(countCommentsByPost([]).get(1)).toBeUndefined();
});
