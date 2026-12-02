import type { PostCategory } from '@push/api-client'
import { api } from '@/shared/infrastructure'
import { UPLOAD_FIELD } from '../constants'
import type { SocialImage, CreatePostBody } from '../types'
import { uploadPart } from './schemas'

export const fetchPosts = (category: PostCategory | null, cursor: string | undefined) => api.posts.list(category, { cursor })

export const fetchPost = (id: string) => api.posts.get(id)

export const fetchComments = (id: string, cursor: string | undefined) => api.posts.comments(id, { cursor })

export const createComment = (postId: string, text: string, parentId?: string) => api.posts.comment(postId, text, parentId)

export const uploadPostImage = async (image: SocialImage) => {
  const form = new FormData()
  form.append(UPLOAD_FIELD, uploadPart(image) as unknown as Blob)
  return (await api.uploads.image(form)).key
}

export const createPost = (input: CreatePostBody) => api.posts.create(input)

export const savePost = (id: string) => api.posts.save(id)

export const unsavePost = (id: string) => api.posts.unsave(id)
