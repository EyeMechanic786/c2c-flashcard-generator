# Describe
I want to create a web application that allows users to paste text ina textbox that is copied from a medical notes website or wikis. The user cliks a button and AI generates a set of flashcards with questions and answers. They can choose to save these flashcards to a side-bar for later sue. The flashcards have questions on the front and the answers on the back. The users can choose to export their saved flashcrads to Anki.

# Technology Stack

## Frontend
- **React** - Modern UI library for building user interfaces
- **Node.js** - JavaScript runtime for backend development

## Styling
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library built on top of Tailwind CSS

## Backend & Database
- **Supabase** - Backend-as-a-Service with PostgreSQL database
- **OpenAI API** - AI integration for flashcard generation

## Export Format
- **.txt files** - Simple text format for Anki import (keeping it simple)

# Development Steps

## Phase 1: Project Setup & Basic Structure

### Step 1: Initialize React Frontend
- [ ] Create React app with Vite (faster than Create React App)
- [ ] Set up TypeScript configuration
- [ ] Test basic React app runs locally
- [ ] **Checkpoint**: Verify "Hello World" displays in browser

### Step 2: Initialize Node.js Backend
- [ ] Create Express.js server
- [ ] Set up basic API routes structure
- [ ] Add CORS middleware for frontend communication
- [ ] **Checkpoint**: Test API endpoint returns JSON response

### Step 3: Connect Frontend to Backend
- [ ] Install axios for API calls
- [ ] Create API service layer
- [ ] Test frontend can communicate with backend
- [ ] **Checkpoint**: Frontend successfully calls backend API

## Phase 2: Styling & UI Foundation

### Step 4: Install Tailwind CSS + DaisyUI
- [ ] Install and configure Tailwind CSS
- [ ] Install DaisyUI component library
- [ ] Create basic layout with header, main content, sidebar
- [ ] **Checkpoint**: Verify styling works and components render

### Step 5: Create Basic UI Components
- [ ] Text input area for medical notes
- [ ] Generate button
- [ ] Sidebar for saved flashcards
- [ ] Basic flashcard display component
- [ ] **Checkpoint**: UI looks good and is responsive

## Phase 3: Core Functionality

### Step 6: Supabase Database Setup
- [ ] Create Supabase project
- [ ] Design database schema (flashcards table)
- [ ] Install Supabase client
- [ ] **Checkpoint**: Can save/retrieve flashcards from database

### Step 7: OpenAI API Integration
- [ ] Set up OpenAI API key (environment variables)
- [ ] Create API endpoint for flashcard generation
- [ ] Test with sample medical text
- [ ] **Checkpoint**: AI successfully generates flashcards from text

### Step 8: Flashcard Management
- [ ] Implement save flashcards to sidebar
- [ ] Add edit/delete functionality
- [ ] Create flashcard categories/tags
- [ ] **Checkpoint**: Can manage flashcards in sidebar

## Phase 4: Export Functionality

### Step 9: .txt File Export
- [ ] Create export function for .txt format
- [ ] Format flashcards for Anki import
- [ ] Add download functionality
- [ ] **Checkpoint**: Can export flashcards as downloadable .txt file

### Step 10: Testing & Polish
- [ ] Test with real medical text samples
- [ ] Add error handling and validation
- [ ] Improve UI/UX based on testing
- [ ] **Checkpoint**: App works end-to-end with real data

## Phase 5: Deployment

### Step 11: Production Setup
- [ ] Set up environment variables for production
- [ ] Deploy backend to hosting service (Railway/Render)
- [ ] Deploy frontend to Vercel/Netlify
- [ ] **Checkpoint**: App is live and accessible online

## Testing Checkpoints
Each step includes a checkpoint to verify functionality before moving to the next step. This ensures we catch issues early and maintain working code throughout development.

## Next Step
Ready to start with **Step 1: Initialize React Frontend**?