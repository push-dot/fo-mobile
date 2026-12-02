import { infiniteQueryOptions, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { PostCategory } from '@push/api-client'
import { loadNextPage } from '@/shared/utils'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import type { CommentVars, Invalidator, NewPost } from '../types'
import { threadComments } from '../utils/thread-comments'
import { createComment, createPost, fetchComments, fetchPost, fetchPosts, savePost, unsavePost, uploadPostImage } from './fetchers'

export const invalidateAfterPostSaveToggle = (qc: Invalidator, id: string) =>
  Promise.all([qc.invalidateQueries({ queryKey: QUERY_KEYS.me.savedPosts }), qc.invalidateQueries({ queryKey: [...QUERY_KEYS.post, id] })])

export const postsQuery = (category: PostCategory | null) =>
  infiniteQueryOptions({
    queryKey: [...QUERY_KEYS.posts, category],
    queryFn: ({ pageParam }) => fetchPosts(category, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.page.nextCursor ?? undefined,
  })

export const usePosts = (category: PostCategory | null) => useInfiniteQuery(postsQuery(category))

export const usePostFeed = (category: PostCategory | null) => {
  const q = usePosts(category)
  return {
    posts: q.data?.pages.flatMap((p) => p.data) ?? [],
    isPending: q.isPending,
    isError: q.isError,
    isFetchingNextPage: q.isFetchingNextPage,
    refetch: () => q.refetch(),
    loadMore: loadNextPage(q),
  }
}

export const usePost = (id: string) => useQuery({ queryKey: [...QUERY_KEYS.post, id], queryFn: () => fetchPost(id) })

export const useComments = (id: string, enabled: boolean) =>
  useInfiniteQuery({
    queryKey: [...QUERY_KEYS.comments, id],
    queryFn: ({ pageParam }) => fetchComments(id, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.page.nextCursor ?? undefined,
    enabled,
  })

export const useCommentThread = (id: string, enabled: boolean) => {
  const q = useComments(id, enabled)
  return {
    rows: threadComments(q.data?.pages.flatMap((p) => p.data) ?? []),
    loading: q.isPending || q.isFetchingNextPage,
    loadMore: loadNextPage(q),
  }
}

export const useCreateComment = (postId: string, onSent: () => void, onFailed: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ text, parentId }: CommentVars) => createComment(postId, text.trim(), parentId),
    onSuccess: () => {
      onSent()
      void qc.invalidateQueries({ queryKey: [...QUERY_KEYS.comments, postId] })
      void qc.invalidateQueries({ queryKey: [...QUERY_KEYS.post, postId] })
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.posts })
    },
    onError: onFailed,
  })
}

export const useCreatePost = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ category, title, body, images }: NewPost) => {
      const imageKeys = await Promise.all(images.map(uploadPostImage))
      return createPost({ category, title: title.trim(), body: body.trim(), imageKeys })
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.posts })
    },
  })
}

export const useTogglePostSave = (id: string, onToggled: (next: boolean, undo: () => void) => void, onFailed: () => void) => {
  const qc = useQueryClient()
  const mutation = useMutation({
    mutationFn: (next: boolean) => (next ? savePost(id) : unsavePost(id)),
    onSuccess: (_data, next) => {
      void invalidateAfterPostSaveToggle(qc, id)
      onToggled(next, () => mutation.mutate(true))
    },
    onError: onFailed,
  })
  return mutation
}

export const usePrefetchPosts = () => {
  const qc = useQueryClient()
  return (category: PostCategory | null) => void qc.prefetchInfiniteQuery(postsQuery(category))
}
