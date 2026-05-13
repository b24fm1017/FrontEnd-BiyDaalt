import { apiClient } from './apiClient';

export const notesApi = {
  // Тэмдэглэлүүд авах
  getNotes: () => apiClient('/posts?_limit=10'),
  
  // Тэмдэглэл нэмэх
  createNote: (note) => apiClient('/posts', {
    method: 'POST',
    body: JSON.stringify(note),
  }),
  
  // Тэмдэглэл устгах
  deleteNote: (id) => apiClient(`/posts/${id}`, {
    method: 'DELETE',
  }),
};