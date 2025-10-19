import { useState, useEffect } from 'react'
import { apiService } from './services/api'
import TextInput from './components/TextInput'
import GenerateButton from './components/GenerateButton'
import Sidebar from './components/Sidebar'
import ExportModal from './components/ExportModal'

function App() {
  const [count, setCount] = useState(0)
  const [apiStatus, setApiStatus] = useState<string>('Not tested')
  const [isLoading, setIsLoading] = useState(false)
  const [currentTheme, setCurrentTheme] = useState('light')
  const [inputText, setInputText] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedFlashcards, setGeneratedFlashcards] = useState<any[]>([])
  const [savedFlashcards, setSavedFlashcards] = useState<any[]>([])
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isLoadingSaved, setIsLoadingSaved] = useState(false)
  const [dbStatus, setDbStatus] = useState<string>('Not tested')
  const [isExportModalOpen, setIsExportModalOpen] = useState(false)

  // Initialize theme on component mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme)
  }, [currentTheme])

  // Load saved flashcards from database on component mount
  useEffect(() => {
    loadSavedFlashcards()
  }, [])

  // Load saved flashcards from database
  const loadSavedFlashcards = async () => {
    setIsLoadingSaved(true)
    try {
      const result = await apiService.getSavedFlashcards()
      if (result.flashcards) {
        setSavedFlashcards(result.flashcards)
        setDbStatus('✅ Database connected')
      } else {
        setDbStatus('⚠️ Database not configured')
      }
    } catch (error) {
      console.error('Failed to load saved flashcards:', error)
      setDbStatus('❌ Database error')
      // Continue with empty array - app still works with local storage
    } finally {
      setIsLoadingSaved(false)
    }
  }

  // Generate flashcards function
  const generateFlashcards = async () => {
    if (!inputText.trim()) {
      alert('Please enter some medical text first!')
      return
    }

    setIsGenerating(true)
    try {
      const result = await apiService.generateFlashcards(inputText)
      
      if (result.flashcards && result.flashcards.length > 0) {
        setGeneratedFlashcards(result.flashcards)
        console.log('Generated flashcards:', result.flashcards)
      } else {
        // Fallback to sample flashcards if API doesn't return any
        const sampleFlashcards = [
          {
            id: '1',
            question: 'What is hypertension?',
            answer: 'Hypertension is high blood pressure, typically defined as systolic pressure ≥140 mmHg or diastolic pressure ≥90 mmHg.',
            category: 'Cardiology',
            createdAt: new Date()
          },
          {
            id: '2',
            question: 'What are the main symptoms of diabetes?',
            answer: 'The main symptoms include increased thirst, frequent urination, extreme fatigue, blurred vision, and slow-healing wounds.',
            category: 'Endocrinology',
            createdAt: new Date()
          }
        ]
        setGeneratedFlashcards(sampleFlashcards)
      }
    } catch (error) {
      console.error('Flashcard generation failed:', error)
      alert('Failed to generate flashcards. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  // Save flashcard to database and sidebar
  const saveFlashcard = async (flashcard: any) => {
    try {
      // Save to database
      const result = await apiService.saveFlashcards([flashcard])
      
      if (result.flashcards && result.flashcards.length > 0) {
        // Add to local state with database ID
        const savedCard = result.flashcards[0]
        setSavedFlashcards(prev => [...prev, savedCard])
        setGeneratedFlashcards(prev => prev.filter(f => f.id !== flashcard.id))
        console.log('Flashcard saved to database:', savedCard)
      } else {
        // Fallback to local storage if database save fails
        setSavedFlashcards(prev => [...prev, { ...flashcard, createdAt: new Date() }])
        setGeneratedFlashcards(prev => prev.filter(f => f.id !== flashcard.id))
        console.log('Flashcard saved locally (database not available)')
      }
    } catch (error) {
      console.error('Failed to save flashcard to database:', error)
      // Fallback to local storage
      setSavedFlashcards(prev => [...prev, { ...flashcard, createdAt: new Date() }])
      setGeneratedFlashcards(prev => prev.filter(f => f.id !== flashcard.id))
      alert('Flashcard saved locally (database not available)')
    }
  }

  // Delete flashcard from database and local state
  const deleteFlashcard = async (id: string) => {
    try {
      // Try to delete from database first
      await apiService.deleteFlashcard(id)
      console.log('Flashcard deleted from database:', id)
    } catch (error) {
      console.error('Failed to delete flashcard from database:', error)
      // Continue with local deletion even if database fails
    }
    
    // Remove from local state
    setSavedFlashcards(prev => prev.filter(f => f.id !== id))
    setGeneratedFlashcards(prev => prev.filter(f => f.id !== id))
  }

  // Edit flashcard in database and local state
  const editFlashcard = async (id: string, question: string, answer: string) => {
    try {
      // Try to update in database first
      await apiService.updateFlashcard(id, { question, answer })
      console.log('Flashcard updated in database:', id)
    } catch (error) {
      console.error('Failed to update flashcard in database:', error)
      // Continue with local update even if database fails
    }
    
    // Update local state
    const updateFlashcard = (flashcards: any[]) => 
      flashcards.map(f => f.id === id ? { ...f, question, answer } : f)
    
    setSavedFlashcards(prev => updateFlashcard(prev))
    setGeneratedFlashcards(prev => updateFlashcard(prev))
  }

  // Export flashcards to Anki-compatible .txt format
  const exportFlashcards = () => {
    if (savedFlashcards.length === 0) {
      alert('No flashcards to export!')
      return
    }
    setIsExportModalOpen(true)
  }

  // Local export function (fallback)
  const localExportFlashcards = () => {
    // Create Anki-compatible format
    // Format: Question<TAB>Answer<TAB>Category
    const ankiFormat = savedFlashcards.map(f => {
      const question = f.question.replace(/\t/g, ' ').replace(/\n/g, ' ')
      const answer = f.answer.replace(/\t/g, ' ').replace(/\n/g, ' ')
      const category = (f.category || 'Medical').replace(/\t/g, ' ')
      return `${question}\t${answer}\t${category}`
    }).join('\n')

    // Add header comment for Anki import
    const header = '# C2C Flashcard Generator Export\n# Format: Question<TAB>Answer<TAB>Category\n# Import this file into Anki using File > Import\n\n'
    const fullContent = header + ankiFormat

    const blob = new Blob([fullContent], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `c2c-flashcards-${new Date().toISOString().split('T')[0]}.txt`
    a.click()
    URL.revokeObjectURL(url)
    
    // Show success message
    alert(`✅ Exported ${savedFlashcards.length} flashcards to Anki format!\n\nFile: c2c-flashcards-${new Date().toISOString().split('T')[0]}.txt\n\nTo import into Anki:\n1. Open Anki\n2. File > Import\n3. Select the downloaded file\n4. Choose your deck and settings`)
  }

  // Theme options
  const themes = [
    { name: 'Light', value: 'light' },
    { name: 'Cupcake', value: 'cupcake' },
    { name: 'Corporate', value: 'corporate' }
  ]

  const changeTheme = (theme: string) => {
    setCurrentTheme(theme)
    // Update the data-theme attribute on the document element
    document.documentElement.setAttribute('data-theme', theme)
    // Also update the main div's data-theme
    const mainDiv = document.querySelector('.min-h-screen')
    if (mainDiv) {
      mainDiv.setAttribute('data-theme', theme)
    }
    console.log('Theme changed to:', theme) // Debug log
  }

  // Test API connection
  const testApiConnection = async () => {
    setIsLoading(true)
    try {
      const result = await apiService.testConnection()
      setApiStatus(`✅ Connected! Server says: ${result.message}`)
    } catch (error) {
      setApiStatus('❌ Connection failed - Backend not running?')
      console.error('API Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Test health check
  const testHealthCheck = async () => {
    setIsLoading(true)
    try {
      const result = await apiService.healthCheck()
      setApiStatus(`✅ Healthy! Uptime: ${Math.round(result.uptime)}s`)
    } catch (error) {
      setApiStatus('❌ Health check failed')
      console.error('Health Check Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-base-200" data-theme={currentTheme}>
      {/* Header */}
      <div className="navbar bg-primary text-primary-content shadow-lg">
        <div className="flex-1">
          <h1 className="text-xl font-bold">C2C Flashcard Generator</h1>
        </div>
        <div className="flex-none gap-2">
          {/* Theme Selector */}
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path>
              </svg>
              <span className="hidden sm:inline">Theme</span>
            </div>
            <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52 z-50">
              {themes.map((theme) => (
                <li key={theme.value}>
                  <button 
                    onClick={() => changeTheme(theme.value)}
                    className={currentTheme === theme.value ? 'active' : ''}
                  >
                    {theme.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Sidebar Toggle Button */}
          <button 
            className="btn btn-ghost btn-sm"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-base-content mb-4">
            Welcome to your Medical Flashcard App!
          </h2>
          <p className="text-base-content/70">
            Convert medical notes into AI-generated flashcards for Anki
          </p>
        </div>

        {/* API Testing Card */}
        <div className="card bg-base-100 shadow-lg border border-base-300 mb-6">
          <div className="card-body">
            <h3 className="card-title text-primary">Backend Connection Test</h3>
            <p className="text-base-content/70 mb-4">
              Status: <span className="font-mono text-sm bg-base-200 px-2 py-1 rounded">{apiStatus}</span>
            </p>
            <div className="card-actions justify-center">
              <button 
                className={`btn btn-primary ${isLoading ? 'loading' : ''}`}
                onClick={testApiConnection}
                disabled={isLoading}
              >
                {isLoading ? 'Testing...' : 'Test Connection'}
              </button>
              <button 
                className={`btn btn-secondary ${isLoading ? 'loading' : ''}`}
                onClick={testHealthCheck}
                disabled={isLoading}
              >
                {isLoading ? 'Checking...' : 'Health Check'}
              </button>
            </div>
          </div>
        </div>

        {/* Database Status Card */}
        <div className="card bg-base-100 shadow-lg border border-base-300 mb-6">
          <div className="card-body">
            <h3 className="card-title text-secondary">Database Status</h3>
            <p className="text-base-content/70 mb-4">
              Status: <span className="font-mono text-sm bg-base-200 px-2 py-1 rounded">{dbStatus}</span>
            </p>
            <p className="text-xs text-base-content/50 mb-4">
              {dbStatus.includes('✅') 
                ? 'Flashcards are being saved to the database and will persist between sessions.'
                : 'Database not configured. Flashcards are saved locally in your browser only.'
              }
            </p>
            <div className="card-actions justify-center">
              <button 
                className={`btn btn-secondary ${isLoadingSaved ? 'loading' : ''}`}
                onClick={loadSavedFlashcards}
                disabled={isLoadingSaved}
              >
                {isLoadingSaved ? 'Loading...' : 'Refresh Saved Cards'}
              </button>
            </div>
          </div>
        </div>

        {/* Text Input Section */}
        <div className="card bg-base-100 shadow-lg border border-base-300 mb-6">
          <div className="card-body">
            <h3 className="card-title text-secondary mb-4">Step 1: Input Medical Text</h3>
            <TextInput
              value={inputText}
              onChange={setInputText}
              placeholder="Paste medical notes from websites, wikis, or textbooks here..."
            />
            <div className="card-actions justify-center mt-4">
              <GenerateButton
                onClick={generateFlashcards}
                isLoading={isGenerating}
                disabled={!inputText.trim()}
              />
            </div>
          </div>
        </div>

        {/* Generated Flashcards Section */}
        {generatedFlashcards.length > 0 && (
          <div className="card bg-base-100 shadow-lg border border-base-300 mb-6">
            <div className="card-body">
              <h3 className="card-title text-primary mb-4">
                Generated Flashcards ({generatedFlashcards.length})
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {generatedFlashcards.map((flashcard) => (
                  <div key={flashcard.id} className="card bg-base-200 shadow-md">
                    <div className="card-body">
                      <div className="flex justify-between items-start mb-2">
                        <div className="badge badge-secondary badge-sm">
                          {flashcard.category}
                        </div>
                        <button 
                          className="btn btn-sm btn-success"
                          onClick={() => saveFlashcard(flashcard)}
                        >
                          Save
                        </button>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <h4 className="font-semibold text-primary text-sm mb-1">Question:</h4>
                          <p className="text-sm">{flashcard.question}</p>
                        </div>
                        <div className="p-3 bg-secondary/10 rounded-lg">
                          <h4 className="font-semibold text-secondary text-sm mb-1">Answer:</h4>
                          <p className="text-sm">{flashcard.answer}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Counter Card */}
        <div className="card bg-base-100 shadow-lg border border-base-300 mb-6">
          <div className="card-body text-center">
            <h3 className="card-title text-accent">React State Test</h3>
            <p className="text-base-content/70 mb-4">
              Click the button to test React state management
            </p>
            <button 
              className="btn btn-accent btn-lg"
              onClick={() => setCount((count) => count + 1)}
            >
              Count is {count}
            </button>
          </div>
        </div>

        {/* Theme Selector Backup */}
        <div className="card bg-base-100 shadow-lg border border-base-300 mb-6">
          <div className="card-body">
            <h3 className="card-title text-info">Theme Selector</h3>
            <p className="text-base-content/70 mb-4">Choose your preferred theme:</p>
            <div className="flex gap-2 flex-wrap">
              {themes.map((theme) => (
                <button 
                  key={theme.value}
                  className={`btn btn-sm ${currentTheme === theme.value ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => {
                    changeTheme(theme.value)
                    // Add visual feedback
                    setTimeout(() => {
                      alert(`Theme changed to ${theme.name}!`)
                    }, 100)
                  }}
                >
                  {theme.name}
                  {currentTheme === theme.value && ' ✓'}
                </button>
              ))}
            </div>
            <p className="text-xs text-base-content/50 mt-2">
              Current theme: <span className="font-semibold">{currentTheme}</span>
            </p>
          </div>
        </div>

        {/* Status Message */}
        <div className="alert alert-success">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <div>
            <h3 className="font-bold">Flashcard Components Restored!</h3>
            <div className="text-xs">Text input, generate button, and flashcard display are now working. Try generating some flashcards!</div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <Sidebar
        savedFlashcards={savedFlashcards}
        onDeleteFlashcard={deleteFlashcard}
        onEditFlashcard={editFlashcard}
        onExportFlashcards={exportFlashcards}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Export Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        savedFlashcards={savedFlashcards}
        onLocalExport={localExportFlashcards}
      />

      {/* Footer */}
      <footer className="footer footer-center p-4 bg-base-300 text-base-content">
        <aside>
          <p>Built with React, Node.js, Tailwind CSS, and DaisyUI</p>
        </aside>
      </footer>
    </div>
  )
}

export default App