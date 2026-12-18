import { get } from "./client";

export type Post = { id: number; title: string; body: string };

export type PostComment = {
    id: number;
    postId: number;
    name: string;
    email: string;
    body: string;
};

export const all = (signal?: AbortSignal) => get<Post[]>("/posts", { signal });

export const comments = (signal?: AbortSignal) => get<PostComment[]>("/comments", { signal });

export const commentsOf = (postId: number, signal?: AbortSignal) =>
    get<PostComment[]>("/comments", { params: { postId }, signal });