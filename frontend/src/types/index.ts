// Post type definition
export interface Post {
  id: number;
  title: string;
  content: string;
  image_url: string | null;
  author: string;
  created_at: string;
  updated_at: string;
}

// Upload response type
export interface UploadResponse {
  message: string;
  image_url: string;
  key: string;
}

// Create post data type
export interface CreatePostData {
  title: string;
  content: string;
  image_url?: string;
  author?: string;
}

// Update post data type
export interface UpdatePostData {
  title?: string;
  content?: string;
  image_url?: string;
}

