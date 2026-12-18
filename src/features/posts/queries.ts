import type { Post } from "@/api/posts";
import * as postsApi from "@/api/posts";
import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { countCommentsByPost } from "./count-comments";

export type PostWithCount = Post & { commentCount: number };

export const postQueries = {
    list: queryOptions({
        queryKey: ["posts"],
        queryFn: ({ signal }) => postsApi.all(signal),
    }),
    comments: queryOptions({
        queryKey: ["comments"],
        queryFn: ({ signal }) => postsApi.comments(signal),
    }),
    commentsOf: (postId: number) =>
        queryOptions({
            queryKey: ["comments", postId],
            queryFn: ({ signal }) => postsApi.commentsOf(postId, signal),
        }),
};

/**
 * /posts has no comment count, so fetch all comments once, then we count
 * client-side instead of requesting 100 times to /comments?postId={x}.
 */
export function usePostFeed() {
    const posts = useQuery(postQueries.list);
    const counts = useQuery({ ...postQueries.comments, select: countCommentsByPost });

    const items = posts.data?.map((post) => ({
        ...post,
        commentCount: counts.data?.get(post.id) ?? 0,
    }));

    return {
        items,
        isPending: posts.isPending || counts.isPending,
        error: posts.error ?? counts.error,
        refetch: () => Promise.all([posts.refetch(), counts.refetch()]),
    };
}

export function usePost(id: number) {
    return useQuery({
        ...postQueries.list,
        select: (posts) => posts.find((post) => post.id === id),
    });
}


/**
 * Comments are cached by feed so in details we can render
 * immediately while request confirms in the background.
 */
export function usePostComments(postId: number) {
    const queryClient = useQueryClient();

    return useQuery({
        ...postQueries.commentsOf(postId),
        placeholderData: () =>
            queryClient
                .getQueryData(postQueries.comments.queryKey)
                ?.filter((comment) => comment.postId === postId),
    });
}