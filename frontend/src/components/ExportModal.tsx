import React, { useState } from 'react';
import { apiService } from '../services/api';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedFlashcards: any[];
  onLocalExport: () => void;
}

const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  savedFlashcards,
  onLocalExport
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportFormat, setExportFormat] = useState<'anki' | 'json'>('anki');
  const [dbStatus, setDbStatus] = useState<'unknown' | 'available' | 'unavailable'>('unknown');

  const handleDatabaseExport = async () => {
    setIsExporting(true);
    try {
      const blob = await apiService.exportFlashcards(exportFormat);
      
      // Create download link
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `c2c-flashcards-${new Date().toISOString().split('T')[0]}.${exportFormat === 'anki' ? 'txt' : 'json'}`;
      a.click();
      URL.revokeObjectURL(url);
      
      alert(`✅ Exported ${savedFlashcards.length} flashcards from database!\n\nFormat: ${exportFormat.toUpperCase()}\nFile: c2c-flashcards-${new Date().toISOString().split('T')[0]}.${exportFormat === 'anki' ? 'txt' : 'json'}`);
    } catch (error) {
      console.error('Database export failed:', error);
      setDbStatus('unavailable');
      alert('❌ Database export failed. Using local export instead.');
      onLocalExport();
    } finally {
      setIsExporting(false);
    }
  };

  const checkDatabaseStatus = async () => {
    try {
      await apiService.getSavedFlashcards();
      setDbStatus('available');
    } catch (error) {
      setDbStatus('unavailable');
    }
  };

  React.useEffect(() => {
    if (isOpen) {
      checkDatabaseStatus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-base-100 rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Export Flashcards</h3>
            <button 
              className="btn btn-sm btn-circle btn-outline"
              onClick={onClose}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          {/* Export Info */}
          <div className="mb-4">
            <p className="text-sm text-base-content/70 mb-2">
              Exporting {savedFlashcards.length} flashcard{savedFlashcards.length !== 1 ? 's' : ''}
            </p>
            
            {/* Database Status */}
            <div className="alert alert-info mb-4">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <div className="text-xs">
                {dbStatus === 'available' && '✅ Database available - Export from database'}
                {dbStatus === 'unavailable' && '⚠️ Database not available - Export from local storage'}
                {dbStatus === 'unknown' && '🔄 Checking database status...'}
              </div>
            </div>
          </div>

          {/* Format Selection */}
          <div className="mb-4">
            <label className="label">
              <span className="label-text">Export Format</span>
            </label>
            <div className="flex gap-2">
              <button
                className={`btn btn-sm flex-1 ${exportFormat === 'anki' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setExportFormat('anki')}
              >
                Anki (.txt)
              </button>
              <button
                className={`btn btn-sm flex-1 ${exportFormat === 'json' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setExportFormat('json')}
              >
                JSON (.json)
              </button>
            </div>
            <div className="text-xs text-base-content/50 mt-1">
              {exportFormat === 'anki' 
                ? 'Tab-separated format for Anki import'
                : 'JSON format for other applications'
              }
            </div>
          </div>

          {/* Export Buttons */}
          <div className="flex gap-2">
            {dbStatus === 'available' ? (
              <button
                className={`btn btn-primary flex-1 ${isExporting ? 'loading' : ''}`}
                onClick={handleDatabaseExport}
                disabled={isExporting}
              >
                {isExporting ? 'Exporting...' : 'Export from Database'}
              </button>
            ) : (
              <button
                className="btn btn-secondary flex-1"
                onClick={() => {
                  onLocalExport();
                  onClose();
                }}
              >
                Export from Local Storage
              </button>
            )}
          </div>

          {/* Instructions */}
          <div className="mt-4 p-3 bg-base-200 rounded-lg">
            <h4 className="font-semibold text-sm mb-2">Import Instructions:</h4>
            <div className="text-xs text-base-content/70 space-y-1">
              {exportFormat === 'anki' ? (
                <>
                  <p>1. Open Anki</p>
                  <p>2. File → Import</p>
                  <p>3. Select the downloaded .txt file</p>
                  <p>4. Choose your deck and settings</p>
                </>
              ) : (
                <>
                  <p>1. Use the JSON file with other applications</p>
                  <p>2. Contains question, answer, and category data</p>
                  <p>3. Includes creation timestamps</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;
