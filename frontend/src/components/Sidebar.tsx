import React from 'react';
import Flashcard from './Flashcard';
import type { FlashcardData } from './Flashcard';

interface SidebarProps {
  savedFlashcards: FlashcardData[];
  onDeleteFlashcard: (id: string) => void;
  onEditFlashcard: (id: string, question: string, answer: string) => void;
  onExportFlashcards: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  savedFlashcards,
  onDeleteFlashcard,
  onEditFlashcard,
  onExportFlashcards,
  isOpen,
  onToggle
}) => {
  return (
    <>
      {/* Sidebar Toggle Button */}
      <div className="fixed top-20 right-4 z-50">
        <button 
          className="btn btn-circle btn-primary shadow-lg"
          onClick={onToggle}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      {/* Sidebar Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-96 bg-base-100 shadow-xl z-50 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-4 h-full flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Saved Flashcards</h2>
            <button 
              className="btn btn-sm btn-circle btn-outline"
              onClick={onToggle}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          {/* Export Button */}
          <div className="mb-4">
            <button 
              className="btn btn-success btn-sm w-full"
              onClick={onExportFlashcards}
              disabled={savedFlashcards.length === 0}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              Export to Anki ({savedFlashcards.length})
            </button>
          </div>

          {/* Flashcards List */}
          <div className="flex-1 overflow-y-auto space-y-4">
            {savedFlashcards.length === 0 ? (
              <div className="text-center text-base-content/70 py-8">
                <svg className="w-12 h-12 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <p>No saved flashcards yet</p>
                <p className="text-sm">Generate some flashcards to see them here</p>
              </div>
            ) : (
              savedFlashcards.map((flashcard) => (
                <div key={flashcard.id} className="scale-90">
                  <Flashcard
                    flashcard={flashcard}
                    onDelete={onDeleteFlashcard}
                    onEdit={onEditFlashcard}
                  />
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="mt-4 pt-4 border-t border-base-300">
            <p className="text-sm text-base-content/70 text-center">
              {savedFlashcards.length} flashcard{savedFlashcards.length !== 1 ? 's' : ''} saved
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
