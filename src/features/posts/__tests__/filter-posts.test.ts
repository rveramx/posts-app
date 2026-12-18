import { expect, test } from "@jest/globals";
import { filterPosts } from "../filter-posts";
import type { PostWithCount } from "../queries";

const posts: PostWithCount[] = [
  { id: 1, title: "Morning Coffee", body: "about beans", commentCount: 5 },
  { id: 2, title: "Evening walk", body: "the river at dusk", commentCount: 5 },
  { id: 3, title: "Coffee again", body: "more beans", commentCount: 5 },
];

const ids = (result: PostWithCount[]) => result.map((post) => post.id);

test("ignores case and surrounding whitespace", () => {
  expect(ids(filterPosts(posts, "  COFFEE "))).toEqual([1, 3]);
});

test("matches the body, not just the title", () => {
  expect(ids(filterPosts(posts, "river"))).toEqual([2]);
});

test("an empty query returns everything", () => {
  expect(ids(filterPosts(posts, ""))).toEqual([1, 2, 3]);
});

test("combines the favorites filter with the query", () => {
  expect(ids(filterPosts(posts, "coffee", [3]))).toEqual([3]);
});

test("an empty favorites list returns nothing", () => {
  expect(filterPosts(posts, "", [])).toEqual([]);
});
