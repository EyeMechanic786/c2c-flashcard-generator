import React from 'react';
import Flashcard from './Flashcard';
import type { FlashcardData } from './Flashcard';

interface FlashcardGridProps {
  flashcards: FlashcardData[];
  onSaveFlashcard: (flashcard: FlashcardData) => void;
  onDeleteFlashcard: (id: string) => void;
  onEditFlashcard: (id: string, question: string, answer: string) => void;
  isLoading?: boolean;
}

const FlashcardGrid: React.FC<FlashcardGridProps> = ({
  flashcards,
  onSaveFlashcard,
  onDeleteFlashcard,
  onEditFlashcard,
  isLoading = false
}) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="mt-4 text-base-content/70">Generating flashcards...</p>
        </div>
      </div>
    );
  }

  if (flashcards.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4 opacity-50">📚</div>
        <h3 className="text-xl font-semibold mb-2">No flashcards generated yet</h3>
        <p className="text-base-content/70">
          Paste some medical text and click "Generate Flashcards" to get started
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">
          Generated Flashcards ({flashcards.length})
        </h3>
        <div className="badge badge-primary">
          Ready to save
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {flashcards.map((flashcard) => (
          <Flashcard
            key={flashcard.id}
            flashcard={flashcard}
            onSave={onSaveFlashcard}
            onDelete={onDeleteFlashcard}
            onEdit={onEditFlashcard}
          />
        ))}
      </div>
    </div>
  );
};

export default FlashcardGrid;
