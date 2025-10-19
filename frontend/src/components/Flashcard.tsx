import React, { useState } from 'react';

interface FlashcardData {
  id: string;
  question: string;
  answer: string;
  category?: string;
  createdAt: Date;
}

interface FlashcardProps {
  flashcard: FlashcardData;
  onEdit?: (id: string, question: string, answer: string) => void;
  onDelete?: (id: string) => void;
  onSave?: (flashcard: FlashcardData) => void;
}

const Flashcard: React.FC<FlashcardProps> = ({ 
  flashcard, 
  onEdit, 
  onDelete, 
  onSave 
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editQuestion, setEditQuestion] = useState(flashcard.question);
  const [editAnswer, setEditAnswer] = useState(flashcard.answer);

  const handleSave = () => {
    if (onEdit) {
      onEdit(flashcard.id, editQuestion, editAnswer);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditQuestion(flashcard.question);
    setEditAnswer(flashcard.answer);
    setIsEditing(false);
  };

  return (
    <div className="card bg-base-100 shadow-lg border border-base-300">
      <div className="card-body">
        {/* Header with actions */}
        <div className="flex justify-between items-start mb-4">
          <div className="badge badge-secondary badge-sm">
            {flashcard.category || 'Medical'}
          </div>
          <div className="flex gap-2">
            {onSave && (
              <button 
                className="btn btn-sm btn-success"
                onClick={() => onSave(flashcard)}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Save
              </button>
            )}
            {onEdit && (
              <button 
                className="btn btn-sm btn-outline"
                onClick={() => setIsEditing(!isEditing)}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                </svg>
                Edit
              </button>
            )}
            {onDelete && (
              <button 
                className="btn btn-sm btn-error"
                onClick={() => onDelete(flashcard.id)}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                </svg>
                Delete
              </button>
            )}
          </div>
        </div>

        {/* Flashcard content */}
        {isEditing ? (
          <div className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Question</span>
              </label>
              <textarea 
                className="textarea textarea-bordered" 
                value={editQuestion}
                onChange={(e) => setEditQuestion(e.target.value)}
                rows={3}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Answer</span>
              </label>
              <textarea 
                className="textarea textarea-bordered" 
                value={editAnswer}
                onChange={(e) => setEditAnswer(e.target.value)}
                rows={4}
              />
            </div>
            <div className="flex gap-2">
              <button className="btn btn-sm btn-success" onClick={handleSave}>
                Save Changes
              </button>
              <button className="btn btn-sm btn-outline" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Question */}
            <div className="p-4 bg-primary/10 rounded-lg">
              <h3 className="font-semibold text-primary mb-2">Question:</h3>
              <p className="text-base-content">{flashcard.question}</p>
            </div>

            {/* Flip button */}
            <div className="text-center">
              <button 
                className="btn btn-outline btn-sm"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                {isFlipped ? 'Show Question' : 'Show Answer'}
              </button>
            </div>

            {/* Answer (shown when flipped) */}
            {isFlipped && (
              <div className="p-4 bg-secondary/10 rounded-lg">
                <h3 className="font-semibold text-secondary mb-2">Answer:</h3>
                <p className="text-base-content">{flashcard.answer}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Flashcard;
export type { FlashcardData };
