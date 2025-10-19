-- C2C Flashcard Generator Database Schema
-- Run this SQL in your Supabase SQL Editor

-- Enable Row Level Security
ALTER TABLE IF EXISTS flashcards ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS flashcard_sets ENABLE ROW LEVEL SECURITY;

-- Create flashcards table
CREATE TABLE IF NOT EXISTS flashcards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT DEFAULT 'Medical',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Create flashcard_sets table (for organizing flashcards)
CREATE TABLE IF NOT EXISTS flashcard_sets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Create flashcard_set_items table (many-to-many relationship)
CREATE TABLE IF NOT EXISTS flashcard_set_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  flashcard_id UUID REFERENCES flashcards(id) ON DELETE CASCADE,
  set_id UUID REFERENCES flashcard_sets(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(flashcard_id, set_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_flashcards_user_id ON flashcards(user_id);
CREATE INDEX IF NOT EXISTS idx_flashcards_category ON flashcards(category);
CREATE INDEX IF NOT EXISTS idx_flashcards_created_at ON flashcards(created_at);
CREATE INDEX IF NOT EXISTS idx_flashcard_sets_user_id ON flashcard_sets(user_id);
CREATE INDEX IF NOT EXISTS idx_flashcard_set_items_flashcard_id ON flashcard_set_items(flashcard_id);
CREATE INDEX IF NOT EXISTS idx_flashcard_set_items_set_id ON flashcard_set_items(set_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_flashcards_updated_at 
    BEFORE UPDATE ON flashcards 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_flashcard_sets_updated_at 
    BEFORE UPDATE ON flashcard_sets 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security Policies
-- Allow all operations for now (you can restrict later based on user authentication)

-- Flashcards policies
CREATE POLICY "Allow all operations on flashcards" ON flashcards
  FOR ALL USING (true);

-- Flashcard sets policies  
CREATE POLICY "Allow all operations on flashcard_sets" ON flashcard_sets
  FOR ALL USING (true);

-- Flashcard set items policies
CREATE POLICY "Allow all operations on flashcard_set_items" ON flashcard_set_items
  FOR ALL USING (true);

-- Insert some sample data for testing
INSERT INTO flashcards (question, answer, category) VALUES
  ('What is hypertension?', 'Hypertension is high blood pressure, typically defined as systolic pressure ≥140 mmHg or diastolic pressure ≥90 mmHg.', 'Cardiology'),
  ('What are the main symptoms of diabetes?', 'The main symptoms include increased thirst, frequent urination, extreme fatigue, blurred vision, and slow-healing wounds.', 'Endocrinology'),
  ('What is the normal heart rate range for adults?', 'The normal resting heart rate for adults is 60-100 beats per minute (bpm).', 'Cardiology'),
  ('What is the definition of sepsis?', 'Sepsis is a life-threatening condition caused by the body''s response to an infection, leading to organ dysfunction.', 'Emergency Medicine'),
  ('What are the ABCs of emergency assessment?', 'Airway, Breathing, and Circulation - the primary assessment priorities in emergency situations.', 'Emergency Medicine')
ON CONFLICT DO NOTHING;

-- Create a sample flashcard set
INSERT INTO flashcard_sets (title, description) VALUES
  ('Emergency Medicine Basics', 'Essential flashcards for emergency medicine')
ON CONFLICT DO NOTHING;

-- Add some flashcards to the set
INSERT INTO flashcard_set_items (flashcard_id, set_id)
SELECT f.id, s.id
FROM flashcards f, flashcard_sets s
WHERE f.category = 'Emergency Medicine' AND s.title = 'Emergency Medicine Basics'
ON CONFLICT DO NOTHING;
