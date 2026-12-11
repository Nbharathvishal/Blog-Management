import { apiRequest } from './api';
import type { ApiResponse, Blog, BlogFormValues } from '@/types/blog';

export const blogService = {
  async list(page = 1, limit = 50): Promise<ApiResponse<Blog[]>> {
    return apiRequest<ApiResponse<Blog[]>>(
      `/blogs?page=${page}&limit=${limit}`
    );
  },

  async getById(id: number | string): Promise<ApiResponse<Blog>> {
    return apiRequest<ApiResponse<Blog>>(`/blogs/${id}`);
  },

  async create(values: BlogFormValues): Promise<ApiResponse<Blog>> {
    const formData = new FormData();
    formData.append('title', values.title.trim());
    formData.append('description', values.description.trim());
    formData.append('publish_date', values.publish_date);
    if (values.image) {
      formData.append('image', values.image);
    }

    return apiRequest<ApiResponse<Blog>>('/blogs', {
      method: 'POST',
      body: formData,
    });
  },

  async update(
    id: number | string,
    values: BlogFormValues
  ): Promise<ApiResponse<Blog>> {
    const formData = new FormData();
    formData.append('title', values.title.trim());
    formData.append('description', values.description.trim());
    formData.append('publish_date', values.publish_date);
    if (values.image) {
      formData.append('image', values.image);
    }

    return apiRequest<ApiResponse<Blog>>(`/blogs/${id}`, {
      method: 'PUT',
      body: formData,
    });
  },

  async remove(id: number | string): Promise<ApiResponse<{ id: number }>> {
    return apiRequest<ApiResponse<{ id: number }>>(`/blogs/${id}`, {
      method: 'DELETE',
    });
  },
};
