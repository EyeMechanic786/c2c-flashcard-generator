import React from 'react';

interface GenerateButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled?: boolean;
  text?: string;
}

const GenerateButton: React.FC<GenerateButtonProps> = ({ 
  onClick, 
  isLoading, 
  disabled = false,
  text = "Generate Flashcards"
}) => {
  return (
    <button 
      className={`btn btn-primary btn-lg ${isLoading ? 'loading' : ''}`}
      onClick={onClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <>
          <span className="loading loading-spinner loading-sm"></span>
          Generating...
        </>
      ) : (
        <>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
          </svg>
          {text}
        </>
      )}
    </button>
  );
};

export default GenerateButton;
