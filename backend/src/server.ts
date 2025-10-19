import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import { dbService, supabase } from './services/supabase';

// Load environment variables
dotenv.config();

// Initialize OpenAI client only if API key is available
let openai: OpenAI | null = null;
if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
  console.log('✅ OpenAI client initialized');
} else {
  console.log('⚠️  OpenAI API key not configured - using mock data');
}

// Check Supabase configuration
if (dbService.isConfigured()) {
  console.log('✅ Supabase database configured');
} else {
  console.log('⚠️  Supabase not configured - using local storage fallback');
}

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors()); // Allow frontend to communicate with backend
app.use(express.json()); // Parse JSON requests

// Basic route to test server
app.get('/', (req, res) => {
  res.json({ 
    message: 'C2C Flashcard API Server is running!',
    timestamp: new Date().toISOString()
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Flashcard generation endpoint with OpenAI
app.post('/api/generate-flashcards', async (req, res) => {
  const { text } = req.body;
  
  if (!text) {
    return res.status(400).json({ 
      error: 'Text is required for flashcard generation' 
    });
  }

  try {
    // Check if OpenAI client is available
    if (!openai) {
      console.log('Using mock flashcards - OpenAI not configured');
      const mockFlashcards = [
        {
          id: 'mock_1',
          question: 'What is hypertension?',
          answer: 'Hypertension is high blood pressure, typically defined as systolic pressure ≥140 mmHg or diastolic pressure ≥90 mmHg.',
          category: 'Cardiology',
          createdAt: new Date()
        },
        {
          id: 'mock_2',
          question: 'What are the main symptoms of diabetes?',
          answer: 'The main symptoms include increased thirst, frequent urination, extreme fatigue, blurred vision, and slow-healing wounds.',
          category: 'Endocrinology',
          createdAt: new Date()
        },
        {
          id: 'mock_3',
          question: 'What is the normal heart rate range for adults?',
          answer: 'The normal resting heart rate for adults is 60-100 beats per minute (bpm).',
          category: 'Cardiology',
          createdAt: new Date()
        }
      ];

      return res.json({
        message: 'Using mock flashcards (OpenAI API not configured)',
        flashcards: mockFlashcards,
        count: mockFlashcards.length
      });
    }

    // Create a prompt for generating medical flashcards
    const prompt = `You are a medical education expert. Create 3-5 high-quality flashcards from the following medical text. Each flashcard should have a clear question and a comprehensive answer.

Medical Text: "${text}"

Please format your response as a JSON array with this structure:
[
  {
    "question": "Clear, specific question about the medical concept",
    "answer": "Comprehensive answer with medical details",
    "category": "Medical specialty (e.g., Cardiology, Neurology, etc.)"
  }
]

Focus on:
- Important medical facts, symptoms, treatments, or procedures
- Clear, testable questions
- Detailed, accurate answers
- Appropriate medical terminology`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a medical education expert who creates high-quality flashcards for medical students and professionals."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 1500,
      temperature: 0.7,
    });

    const responseText = completion.choices[0]?.message?.content;
    
    if (!responseText) {
      throw new Error('No response from OpenAI');
    }

    // Parse the JSON response
    let flashcards;
    try {
      flashcards = JSON.parse(responseText);
    } catch (parseError) {
      console.error('Error parsing OpenAI response:', parseError);
      throw new Error('Invalid response format from OpenAI');
    }

    // Add IDs to flashcards
    const flashcardsWithIds = flashcards.map((flashcard: any, index: number) => ({
      id: `ai_${Date.now()}_${index}`,
      question: flashcard.question,
      answer: flashcard.answer,
      category: flashcard.category || 'Medical',
      createdAt: new Date()
    }));

    res.json({
      message: 'Flashcards generated successfully',
      flashcards: flashcardsWithIds,
      count: flashcardsWithIds.length
    });

  } catch (error) {
    console.error('Error generating flashcards:', error);
    
    // Fallback to mock flashcards if OpenAI fails
    const mockFlashcards = [
      {
        id: 'error_mock_1',
        question: 'What is hypertension?',
        answer: 'Hypertension is high blood pressure, typically defined as systolic pressure ≥140 mmHg or diastolic pressure ≥90 mmHg.',
        category: 'Cardiology',
        createdAt: new Date()
      },
      {
        id: 'error_mock_2',
        question: 'What are the main symptoms of diabetes?',
        answer: 'The main symptoms include increased thirst, frequent urination, extreme fatigue, blurred vision, and slow-healing wounds.',
        category: 'Endocrinology',
        createdAt: new Date()
      }
    ];

    res.json({
      message: 'Using mock flashcards (OpenAI API error)',
      flashcards: mockFlashcards,
      count: mockFlashcards.length,
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Supabase Database Endpoints

// Save flashcards to database
app.post('/api/flashcards/save', async (req, res) => {
  const { flashcards } = req.body;

  if (!flashcards || !Array.isArray(flashcards)) {
    return res.status(400).json({
      error: 'Flashcards array is required'
    });
  }

  try {
    if (!dbService.isConfigured()) {
      return res.status(500).json({
        error: 'Database not configured. Please set up Supabase credentials.',
        message: 'Flashcards saved locally in browser only'
      });
    }

    // Transform flashcards to database format
    const dbFlashcards = flashcards.map((card: any) => ({
      question: card.question,
      answer: card.answer,
      category: card.category || 'Medical'
    }));

    const savedFlashcards = await dbService.saveFlashcards(dbFlashcards);

    res.json({
      message: 'Flashcards saved successfully',
      flashcards: savedFlashcards,
      count: savedFlashcards.length
    });

  } catch (error) {
    console.error('Error saving flashcards:', error);
    res.status(500).json({
      error: 'Failed to save flashcards',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Get all saved flashcards
app.get('/api/flashcards', async (req, res) => {
  try {
    if (!dbService.isConfigured()) {
      return res.status(500).json({
        error: 'Database not configured. Please set up Supabase credentials.',
        flashcards: []
      });
    }

    const flashcards = await dbService.getFlashcards();

    res.json({
      message: 'Flashcards retrieved successfully',
      flashcards: flashcards,
      count: flashcards.length
    });

  } catch (error) {
    console.error('Error fetching flashcards:', error);
    res.status(500).json({
      error: 'Failed to fetch flashcards',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Update a flashcard
app.put('/api/flashcards/:id', async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  try {
    if (!dbService.isConfigured()) {
      return res.status(500).json({
        error: 'Database not configured. Please set up Supabase credentials.'
      });
    }

    const updatedFlashcard = await dbService.updateFlashcard(id, updates);

    res.json({
      message: 'Flashcard updated successfully',
      flashcard: updatedFlashcard
    });

  } catch (error) {
    console.error('Error updating flashcard:', error);
    res.status(500).json({
      error: 'Failed to update flashcard',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Delete a flashcard
app.delete('/api/flashcards/:id', async (req, res) => {
  const { id } = req.params;

  try {
    if (!dbService.isConfigured()) {
      return res.status(500).json({
        error: 'Database not configured. Please set up Supabase credentials.'
      });
    }

    await dbService.deleteFlashcard(id);

    res.json({
      message: 'Flashcard deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting flashcard:', error);
    res.status(500).json({
      error: 'Failed to delete flashcard',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Delete multiple flashcards
app.delete('/api/flashcards', async (req, res) => {
  const { ids } = req.body;

  if (!ids || !Array.isArray(ids)) {
    return res.status(400).json({
      error: 'Array of flashcard IDs is required'
    });
  }

  try {
    if (!dbService.isConfigured()) {
      return res.status(500).json({
        error: 'Database not configured. Please set up Supabase credentials.'
      });
    }

    await dbService.deleteFlashcards(ids);

    res.json({
      message: `${ids.length} flashcards deleted successfully`
    });

  } catch (error) {
    console.error('Error deleting flashcards:', error);
    res.status(500).json({
      error: 'Failed to delete flashcards',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Export flashcards endpoint
app.get('/api/flashcards/export', async (req, res) => {
  const { format = 'anki' } = req.query;

  try {
    if (!dbService.isConfigured()) {
      return res.status(500).json({
        error: 'Database not configured. Please set up Supabase credentials.',
        message: 'Export not available without database'
      });
    }

    const flashcards = await dbService.getFlashcards();

    if (flashcards.length === 0) {
      return res.status(404).json({
        error: 'No flashcards found to export'
      });
    }

    if (format === 'anki') {
      // Create Anki-compatible format
      const ankiFormat = flashcards.map(f => {
        const question = f.question.replace(/\t/g, ' ').replace(/\n/g, ' ');
        const answer = f.answer.replace(/\t/g, ' ').replace(/\n/g, ' ');
        const category = (f.category || 'Medical').replace(/\t/g, ' ');
        return `${question}\t${answer}\t${category}`;
      }).join('\n');

      const header = '# C2C Flashcard Generator Export\n# Format: Question<TAB>Answer<TAB>Category\n# Import this file into Anki using File > Import\n\n';
      const fullContent = header + ankiFormat;

      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="c2c-flashcards-${new Date().toISOString().split('T')[0]}.txt"`);
      res.send(fullContent);
    } else if (format === 'json') {
      // JSON format for other uses
      const exportData = flashcards.map(f => ({
        question: f.question,
        answer: f.answer,
        category: f.category || 'Medical',
        created_at: f.created_at
      }));

      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename="c2c-flashcards-${new Date().toISOString().split('T')[0]}.json"`);
      res.json(exportData);
    } else {
      res.status(400).json({
        error: 'Invalid format. Supported formats: anki, json'
      });
    }

  } catch (error) {
    console.error('Error exporting flashcards:', error);
    res.status(500).json({
      error: 'Failed to export flashcards',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
});
