import axios from 'axios';
import { Post, CreatePostData, UpdatePostData, UploadResponse } from '../types';

const API_URL = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: false,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const getPosts = async (): Promise<Post[]> => {
  const response = await api.get<Post[]>('/posts');
  return response.data;
};

export const getPost = async (id: number): Promise<Post> => {
  const response = await api.get<Post>(`/posts/${id}`);
  return response.data;
};

export const createPost = async (postData: CreatePostData): Promise<Post> => {
  const response = await api.post<Post>('/posts', postData);
  return response.data;
};

export const updatePost = async (id: number, postData: UpdatePostData): Promise<Post> => {
  const response = await api.put<Post>(`/posts/${id}`, postData);
  return response.data;
};

export const deletePost = async (id: number): Promise<{ message: string }> => {
  const response = await api.delete<{ message: string }>(`/posts/${id}`);
  return response.data;
};

export const uploadImage = async (imageFile: File): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append('image', imageFile);
  
  const backendUrl = process.env.REACT_APP_API_URL || '/api';
  const uploadUrl = backendUrl.startsWith('http') 
    ? `${backendUrl}/upload/image`
    : `${backendUrl}/upload/image`;
  
  const response = await axios.post<UploadResponse>(
    uploadUrl,
    formData,
    {
      timeout: 30000,
    }
  );
  
  return response.data;
};

export default api;

