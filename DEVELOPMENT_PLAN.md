# C2C Flashcard to Anki - Development Plan

## Project Overview
A web application that converts medical notes/text into AI-generated flashcards with Anki export functionality.

## Core Features
1. **Text Input**: Paste medical notes from websites/wikis
2. **AI Flashcard Generation**: Convert text to Q&A flashcards
3. **Flashcard Management**: Save, edit, and organize flashcards in sidebar
4. **Anki Export**: Export flashcards to Anki-compatible format (.apkg)

## Technology Stack Options

### Option 1: Modern JavaScript Stack (Recommended for beginners)
**Frontend**: React + TypeScript + Tailwind CSS
**Backend**: Node.js + Express + TypeScript
**Database**: SQLite (development) / PostgreSQL (production)
**AI Integration**: OpenAI API or Anthropic Claude API
**Deployment**: Vercel (frontend) + Railway/Render (backend)

**Pros**: 
- Large community, extensive documentation
- TypeScript provides type safety
- Easy deployment options
- Good for learning modern web development

**Cons**: 
- Requires learning React ecosystem
- More complex than simple HTML/CSS/JS

### Option 2: Python Full-Stack
**Frontend**: Flask + Jinja2 templates + Bootstrap
**Backend**: Flask/FastAPI + Python
**Database**: SQLite (development) / PostgreSQL (production)
**AI Integration**: OpenAI API or local models
**Deployment**: Heroku/Railway/Render

**Pros**: 
- Single language (Python)
- Excellent AI/ML ecosystem
- Simple to get started
- Good for rapid prototyping

**Cons**: 
- Less modern frontend experience
- Limited real-time features

### Option 3: Simple Static Approach
**Frontend**: HTML + CSS + JavaScript (Vanilla)
**Backend**: Python Flask (minimal API)
**AI Integration**: OpenAI API
**Storage**: Local storage + simple file export
**Deployment**: GitHub Pages + PythonAnywhere

**Pros**: 
- Simplest to start
- No complex build processes
- Easy to understand and modify
- Fast development

**Cons**: 
- Limited scalability
- Basic user experience
- No persistent storage

### Option 4: Next.js Full-Stack
**Frontend**: Next.js + TypeScript + Tailwind CSS
**Backend**: Next.js API routes
**Database**: Prisma + SQLite/PostgreSQL
**AI Integration**: OpenAI API
**Deployment**: Vercel (full-stack)

**Pros**: 
- Single framework for everything
- Excellent developer experience
- Built-in optimizations
- Easy deployment

**Cons**: 
- Learning curve for Next.js
- Vendor lock-in to Vercel

## Development Phases

### Phase 1: MVP (2-3 weeks)
- [ ] Set up development environment
- [ ] Create basic UI with text input area
- [ ] Implement AI integration for flashcard generation
- [ ] Display generated flashcards
- [ ] Basic Anki export functionality

### Phase 2: Core Features (2-3 weeks)
- [ ] Add sidebar for saved flashcards
- [ ] Implement flashcard editing capabilities
- [ ] Improve UI/UX design
- [ ] Add flashcard categories/tags
- [ ] Enhanced Anki export with formatting

### Phase 3: Polish & Advanced Features (2-3 weeks)
- [ ] User authentication (optional)
- [ ] Flashcard templates
- [ ] Batch processing
- [ ] Export options (CSV, JSON)
- [ ] Performance optimizations

### Phase 4: Production Ready (1-2 weeks)
- [ ] Error handling and validation
- [ ] Testing (unit + integration)
- [ ] Documentation
- [ ] Deployment and hosting
- [ ] User feedback collection

## Technical Considerations

### AI Integration
- **OpenAI GPT-4**: Best quality, paid API
- **Anthropic Claude**: Good alternative, competitive pricing
- **Local Models**: Free but requires powerful hardware
- **Hugging Face**: Free tier available, good for experimentation

### Styling & UI Framework Options

#### Option A: CSS Frameworks
- **Tailwind CSS**: Utility-first, highly customizable, modern
- **Bootstrap**: Mature, lots of components, easy to use
- **Material-UI**: Google's design system, React components
- **Chakra UI**: Simple, modular, accessible components

#### Option B: Custom CSS
- **CSS Modules**: Scoped styles, good for React
- **Styled Components**: CSS-in-JS, dynamic styling
- **SCSS/Sass**: Enhanced CSS with variables and mixins
- **Vanilla CSS**: Full control, no dependencies

#### Option C: UI Component Libraries
- **Ant Design**: Enterprise-class UI design language
- **Mantine**: Modern React components library
- **Headless UI**: Unstyled, accessible components
- **Radix UI**: Low-level UI primitives

### Data Storage Options

#### Client-Side Storage
- **Local Storage**: Simple key-value storage, persists across sessions
- **Session Storage**: Temporary storage, cleared on tab close
- **IndexedDB**: Advanced client-side database, supports complex queries
- **WebSQL**: Deprecated but still supported in some browsers

#### Server-Side Storage
- **SQLite**: File-based database, perfect for development
- **PostgreSQL**: Full-featured relational database
- **MongoDB**: NoSQL document database
- **Firebase Firestore**: Cloud database with real-time updates

#### Hybrid Approaches
- **Local + Cloud Sync**: Store locally, sync to cloud
- **Progressive Web App**: Offline-first with background sync
- **File-based**: Export/import JSON/CSV files

### Anki Export Options

#### Format Options
- **.apkg files**: Native Anki package format (recommended)
- **CSV files**: Simple comma-separated values
- **JSON files**: Structured data format
- **XML files**: Extensible markup language

#### Implementation Libraries
- **genanki (Python)**: Most popular Anki library
- **anki-apkg-export (JavaScript)**: Node.js library
- **anki-export (Python)**: Alternative Python library
- **Custom implementation**: Direct .apkg file creation

#### Export Features
- **Basic export**: Simple question-answer pairs
- **Rich formatting**: HTML, images, audio support
- **Card templates**: Custom front/back designs
- **Tags and categories**: Organize cards in Anki
- **Media support**: Images, audio files
- **Cloze deletions**: Fill-in-the-blank cards

## Technology Stack Recommendations

### For Each Stack - Specific Recommendations:

#### Option 1: Modern JavaScript Stack
- **Styling**: Tailwind CSS + Headless UI components
- **Storage**: SQLite (dev) → PostgreSQL (prod) with Prisma ORM
- **Anki Export**: anki-apkg-export library or custom .apkg implementation

#### Option 2: Python Full-Stack  
- **Styling**: Bootstrap + custom CSS
- **Storage**: SQLite (dev) → PostgreSQL (prod) with SQLAlchemy
- **Anki Export**: genanki library (most mature option)

#### Option 3: Simple Static Approach
- **Styling**: Bootstrap or Tailwind CSS (CDN)
- **Storage**: Local Storage + JSON file export/import
- **Anki Export**: Simple CSV export (Anki can import CSV)

#### Option 4: Next.js Full-Stack
- **Styling**: Tailwind CSS + Radix UI components
- **Storage**: Prisma + SQLite/PostgreSQL
- **Anki Export**: Custom .apkg implementation or anki-apkg-export

## Recommended Starting Point
**Option 1 (React + Node.js)** for a modern, scalable solution, or **Option 3 (Simple Static)** if you want to get started quickly and iterate.

## Next Steps
1. Choose your preferred technology stack
2. Set up development environment
3. Create a basic prototype
4. Test AI integration with sample medical text
5. Implement core flashcard generation

Would you like me to elaborate on any of these options or help you get started with a specific technology stack?
