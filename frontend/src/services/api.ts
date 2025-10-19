import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'http://localhost:3001', // Backend server URL
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service functions
export const apiService = {
  // Health check - test if backend is running
  async healthCheck() {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  },

  // Generate flashcards from text
  async generateFlashcards(text: string) {
    try {
      const response = await api.post('/api/generate-flashcards', {
        text: text
      });
      return response.data;
    } catch (error) {
      console.error('Flashcard generation failed:', error);
      throw error;
    }
  },

  // Test basic API connection
  async testConnection() {
    try {
      const response = await api.get('/');
      return response.data;
    } catch (error) {
      console.error('API connection test failed:', error);
      throw error;
    }
  },

  // Supabase Database Operations
  
  // Save flashcards to database
  async saveFlashcards(flashcards: any[]) {
    try {
      const response = await api.post('/api/flashcards/save', {
        flashcards: flashcards
      });
      return response.data;
    } catch (error) {
      console.error('Save flashcards failed:', error);
      throw error;
    }
  },

  // Get all saved flashcards from database
  async getSavedFlashcards() {
    try {
      const response = await api.get('/api/flashcards');
      return response.data;
    } catch (error) {
      console.error('Get saved flashcards failed:', error);
      throw error;
    }
  },

  // Update a flashcard
  async updateFlashcard(id: string, updates: any) {
    try {
      const response = await api.put(`/api/flashcards/${id}`, updates);
      return response.data;
    } catch (error) {
      console.error('Update flashcard failed:', error);
      throw error;
    }
  },

  // Delete a flashcard
  async deleteFlashcard(id: string) {
    try {
      const response = await api.delete(`/api/flashcards/${id}`);
      return response.data;
    } catch (error) {
      console.error('Delete flashcard failed:', error);
      throw error;
    }
  },

  // Delete multiple flashcards
  async deleteFlashcards(ids: string[]) {
    try {
      const response = await api.delete('/api/flashcards', {
        data: { ids: ids }
      });
      return response.data;
    } catch (error) {
      console.error('Delete flashcards failed:', error);
      throw error;
    }
  },

  // Export flashcards from database
  async exportFlashcards(format: 'anki' | 'json' = 'anki') {
    try {
      const response = await api.get(`/api/flashcards/export?format=${format}`, {
        responseType: 'blob'
      });
      return response.data;
    } catch (error) {
      console.error('Export flashcards failed:', error);
      throw error;
    }
  }
};

export default api;
