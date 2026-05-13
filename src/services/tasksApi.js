import { apiClient } from './apiClient';

export const tasksApi = {
  // Жагсаалт авах
  getTasks: () => apiClient('/todos?_limit=10'),
  
  // Шинээр нэмэх
  createTask: (task) => apiClient('/todos', {
    method: 'POST',
    body: JSON.stringify(task),
  }),
  
  // Устгах
  deleteTask: (id) => apiClient(`/todos/${id}`, {
    method: 'DELETE',
  }),

  // Төлөв өөрчлөх (Toggle)
  updateTask: (id, updates) => apiClient(`/todos/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  }),
};