# Anki Export Guide

This guide explains how to export flashcards from the C2C Flashcard Generator to Anki.

## Export Formats

The app supports two export formats:

### 1. **Anki Format (.txt)**
- **Format**: Tab-separated values (TSV)
- **Structure**: `Question<TAB>Answer<TAB>Category`
- **File Extension**: `.txt`
- **Best for**: Direct import into Anki

### 2. **JSON Format (.json)**
- **Format**: JavaScript Object Notation
- **Structure**: Array of objects with question, answer, category, and timestamps
- **File Extension**: `.json`
- **Best for**: Other applications or data processing

## How to Export

### Method 1: Using the Export Modal (Recommended)

1. **Open the Sidebar** - Click the menu button (☰) in the top-right corner
2. **Click Export** - Click the "Export to Anki" button in the sidebar
3. **Choose Format** - Select between Anki (.txt) or JSON (.json)
4. **Export** - Click the export button
5. **Download** - The file will automatically download to your computer

### Method 2: Direct Export (Fallback)

If the database isn't configured, the app will automatically use local storage export:
- Same process as above, but exports from browser memory only
- Data will be lost on page refresh

## Importing into Anki

### Step-by-Step Instructions:

1. **Open Anki** on your computer
2. **Go to File Menu** → **Import**
3. **Select Your Deck** - Choose which deck to import into
4. **Choose File** - Select the downloaded `.txt` file
5. **Configure Import Settings**:
   - **Field Separator**: Tab
   - **Allow HTML**: Yes (if your flashcards contain formatting)
   - **Update existing notes**: Choose based on your preference
6. **Click Import** - Your flashcards will be added to Anki

### Import Settings Explained:

| Setting | Recommended Value | Description |
|---------|------------------|-------------|
| Field Separator | Tab | Matches our export format |
| Allow HTML | Yes | Preserves any formatting |
| Update existing notes | When field names match | Updates existing cards if found |
| Skip notes that have missing fields | Yes | Avoids importing incomplete cards |

## File Format Details

### Anki Export Format (.txt)
```
# C2C Flashcard Generator Export
# Format: Question<TAB>Answer<TAB>Category
# Import this file into Anki using File > Import

What is hypertension?	Hypertension is high blood pressure, typically defined as systolic pressure ≥140 mmHg or diastolic pressure ≥90 mmHg.	Cardiology
What are the main symptoms of diabetes?	The main symptoms include increased thirst, frequent urination, extreme fatigue, blurred vision, and slow-healing wounds.	Endocrinology
```

### JSON Export Format (.json)
```json
[
  {
    "question": "What is hypertension?",
    "answer": "Hypertension is high blood pressure, typically defined as systolic pressure ≥140 mmHg or diastolic pressure ≥90 mmHg.",
    "category": "Cardiology",
    "created_at": "2025-10-19T18:00:00.000Z"
  },
  {
    "question": "What are the main symptoms of diabetes?",
    "answer": "The main symptoms include increased thirst, frequent urination, extreme fatigue, blurred vision, and slow-healing wounds.",
    "category": "Endocrinology",
    "created_at": "2025-10-19T18:00:00.000Z"
  }
]
```

## Troubleshooting

### Common Issues:

1. **"No flashcards to export"**
   - Make sure you have saved flashcards in the sidebar
   - Generate and save some flashcards first

2. **Import fails in Anki**
   - Check that you selected "Tab" as the field separator
   - Ensure the file is a `.txt` file, not `.json`
   - Try enabling "Allow HTML" in import settings

3. **Database export not available**
   - This is normal if Supabase isn't configured
   - The app will automatically use local storage export
   - Follow the `SUPABASE_SETUP.md` guide to enable database export

4. **File download doesn't work**
   - Check your browser's download settings
   - Ensure pop-ups are allowed for the site
   - Try a different browser if issues persist

### File Naming Convention:

Exported files are automatically named with the current date:
- **Anki format**: `c2c-flashcards-2025-10-19.txt`
- **JSON format**: `c2c-flashcards-2025-10-19.json`

## Advanced Features

### Database Export vs Local Export:

- **Database Export**: Exports all flashcards from the database (persistent)
- **Local Export**: Exports only flashcards currently in browser memory (temporary)

### Batch Export:

The export includes ALL saved flashcards, not just the ones currently visible. This ensures you don't lose any data.

### Category Support:

Flashcards are exported with their categories, which can be used in Anki to:
- Organize cards into different decks
- Add tags for better organization
- Filter cards by medical specialty

## Tips for Best Results

1. **Review flashcards** before exporting to ensure quality
2. **Use descriptive categories** for better organization in Anki
3. **Export regularly** to avoid losing work
4. **Test import** with a small batch first
5. **Backup your Anki collection** before importing large batches

## Support

If you encounter issues:
1. Check this guide first
2. Review the browser console for error messages
3. Ensure both frontend and backend servers are running
4. Check the database status in the app

The export feature is designed to be robust and user-friendly, with automatic fallbacks to ensure you can always export your flashcards!
