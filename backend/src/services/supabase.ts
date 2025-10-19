import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.log('⚠️  Supabase credentials not configured - using local storage fallback');
}

// Create Supabase client
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Database schema types
export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  category: string;
  created_at: string;
  updated_at: string;
  user_id?: string; // For future user authentication
}

export interface FlashcardSet {
  id: string;
  title: string;
  description?: string;
  created_at: string;
  updated_at: string;
  user_id?: string;
}

// Database operations
export const dbService = {
  // Check if Supabase is configured
  isConfigured(): boolean {
    return supabase !== null;
  },

  // Save flashcards to database
  async saveFlashcards(flashcards: Omit<Flashcard, 'id' | 'created_at' | 'updated_at'>[]): Promise<Flashcard[]> {
    if (!supabase) {
      throw new Error('Supabase not configured');
    }

    const { data, error } = await supabase
      .from('flashcards')
      .insert(flashcards)
      .select();

    if (error) {
      throw new Error(`Failed to save flashcards: ${error.message}`);
    }

    return data || [];
  },

  // Get all flashcards
  async getFlashcards(): Promise<Flashcard[]> {
    if (!supabase) {
      throw new Error('Supabase not configured');
    }

    const { data, error } = await supabase
      .from('flashcards')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch flashcards: ${error.message}`);
    }

    return data || [];
  },

  // Update a flashcard
  async updateFlashcard(id: string, updates: Partial<Flashcard>): Promise<Flashcard> {
    if (!supabase) {
      throw new Error('Supabase not configured');
    }

    const { data, error } = await supabase
      .from('flashcards')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to update flashcard: ${error.message}`);
    }

    return data;
  },

  // Delete a flashcard
  async deleteFlashcard(id: string): Promise<void> {
    if (!supabase) {
      throw new Error('Supabase not configured');
    }

    const { error } = await supabase
      .from('flashcards')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(`Failed to delete flashcard: ${error.message}`);
    }
  },

  // Delete multiple flashcards
  async deleteFlashcards(ids: string[]): Promise<void> {
    if (!supabase) {
      throw new Error('Supabase not configured');
    }

    const { error } = await supabase
      .from('flashcards')
      .delete()
      .in('id', ids);

    if (error) {
      throw new Error(`Failed to delete flashcards: ${error.message}`);
    }
  }
};
