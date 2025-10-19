# 🧠 C2C Flashcard Generator

[![GitHub](https://img.shields.io/github/license/EyeMechanic786/c2c-flashcard-generator)](https://github.com/EyeMechanic786/c2c-flashcard-generator/blob/main/LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?logo=node.js&logoColor=white)](https://nodejs.org/)

> **AI-powered medical flashcard generator with seamless Anki export**

Transform medical notes into intelligent flashcards using OpenAI's GPT-3.5-turbo, save them persistently, and export directly to Anki for efficient studying.

## ✨ Features

- 🤖 **AI-Powered Generation** - Uses OpenAI GPT-3.5-turbo for intelligent flashcard creation
- 🎨 **Modern UI** - Beautiful interface with Tailwind CSS + DaisyUI components
- 🌈 **Theme Support** - Multiple themes (Light, Cupcake, Corporate)
- 💾 **Persistent Storage** - Supabase database integration with local fallback
- 📤 **Anki Export** - Direct import into Anki with proper formatting
- ✏️ **Full CRUD** - Save, edit, delete flashcards with real-time updates
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- 🛡️ **Error Handling** - Comprehensive error management and user feedback
- 🔒 **Type Safety** - Built with TypeScript for reliable development

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- OpenAI API key
- Supabase account (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/EyeMechanic786/c2c-flashcard-generator.git
cd c2c-flashcard-generator

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Configure environment variables
cd ../backend
cp env.example env.local
# Edit env.local with your API keys

# Start development servers
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm run dev
```

### 🌐 Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

## 📖 How to Use

### 1. Generate Flashcards
- Paste medical text into the input area
- Click "Generate Flashcards"
- Review AI-generated flashcards

### 2. Save & Manage
- Click "Save" on individual flashcards
- Access saved cards via the sidebar menu
- Edit or delete cards as needed

### 3. Export to Anki
- Click "Export to Anki" in the sidebar
- Choose format (Anki .txt or JSON)
- Download and import into Anki

## 🛠️ Technology Stack

### Frontend
- **React 19** - Modern UI library with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Beautiful component library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type-safe server development
- **OpenAI API** - GPT-3.5-turbo integration
- **Supabase** - PostgreSQL database

### Database & Storage
- **Supabase** - PostgreSQL backend with real-time features
- **Local Storage** - Graceful fallback when database unavailable
- **Row Level Security** - Secure data access

## ⚙️ Configuration

### OpenAI API Setup
1. Get an API key from [OpenAI Platform](https://platform.openai.com/)
2. Add to `backend/env.local`:
   ```env
   OPENAI_API_KEY=your_api_key_here
   ```

### Supabase Setup (Optional)
1. Create a project at [Supabase](https://supabase.com/)
2. Run the SQL schema from `backend/supabase-schema.sql`
3. Add credentials to `backend/env.local`:
   ```env
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_key
   ```

## 📚 Documentation

- 📋 [Development Plan](DEVELOPMENT_PLAN.md) - Detailed development roadmap
- 🗄️ [Supabase Setup](SUPABASE_SETUP.md) - Database configuration guide  
- 📤 [Anki Export Guide](ANKI_EXPORT_GUIDE.md) - Export and import instructions

## 🏗️ Project Structure

```
c2c-flashcard-generator/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   └── App.tsx         # Main app component
│   ├── package.json
│   └── tailwind.config.js
├── backend/                 # Node.js backend
│   ├── src/
│   │   ├── server.ts       # Express server
│   │   └── services/       # Database services
│   ├── supabase-schema.sql # Database schema
│   └── package.json
├── README.MD               # This file
├── DEVELOPMENT_PLAN.md     # Development roadmap
├── SUPABASE_SETUP.md      # Database setup guide
└── ANKI_EXPORT_GUIDE.md   # Export instructions
```

## 🎯 API Endpoints

### Flashcard Generation
- `POST /api/generate-flashcards` - Generate flashcards from text

### Database Operations
- `POST /api/flashcards/save` - Save flashcards to database
- `GET /api/flashcards` - Retrieve all saved flashcards
- `PUT /api/flashcards/:id` - Update a flashcard
- `DELETE /api/flashcards/:id` - Delete a flashcard
- `GET /api/flashcards/export` - Export flashcards

### Health Checks
- `GET /` - Basic API status
- `GET /health` - Detailed health check

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues:

1. 📖 Check the documentation first
2. 🔍 Review browser console logs
3. ✅ Ensure all dependencies are installed
4. 🔑 Verify environment variables are set correctly
5. 🐛 Open an issue on GitHub

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) for the powerful AI API
- [Supabase](https://supabase.com/) for the database backend
- [Tailwind CSS](https://tailwindcss.com/) and [DaisyUI](https://daisyui.com/) for the UI framework
- [Anki](https://apps.ankiweb.net/) for the flashcard application

---

**Built with ❤️ for medical students and professionals**