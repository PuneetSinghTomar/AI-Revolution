// Shared TypeScript types for the GrowMind AI app

export interface GalleryItem {
  id: string
  url: string
}

export interface Project {
  id: string
  title: string
  slug?: string
  shortDescription?: string
  description: string
  category: string
  tech: string[]
  tags?: string[]
  year?: string
  image: string
  gallery?: GalleryItem[]
  liveUrl?: string
  featured?: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject?: string
  message: string
  createdAt: Date | string
}

export interface UploadedFile {
  id: string
  storage_path: string
  original_filename: string
  content_type: string
  size: number
  is_deleted: boolean
  created_at: Date | string
}

export interface UploadResponse {
  id: string
  url: string
  size: number
  content_type: string
}
