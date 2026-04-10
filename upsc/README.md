# 📚 UPSC Study Portal

A comprehensive study portal with progress tracking for UPSC Civil Services Examination preparation.

## 🌟 Features

- **Progress Tracking**: Track completion percentage per subject
- **Dashboard**: Visual progress charts using Chart.js
- **LocalStorage**: Data persists in browser
- **Study Streak**: Track consecutive days of study
- **Continue Where Left**: Resume from last position
- **Dark/Light Mode**: Toggle theme for comfortable reading
- **Responsive Design**: Works on desktop, tablet, and mobile
- **📖 Book Mode**: Sequential chapter-wise reading with sidebar navigation

## 📁 Project Structure

```
upsc/
├── index.html              # Homepage
├── dashboard.html          # Progress tracking dashboard
├── contact.html            # Contact page
├── subjects/               # Subject pages (Book Format)
│   ├── history/index.html          # History book
│   ├── economics/index.html        # Economics book
│   ├── geography/index.html        # Geography book
│   ├── polity/index.html           # Polity book
│   ├── science/index.html          # Science book
│   └── environment/index.html      # Environment book
├── content/               # Chapter content (Markdown files)
│   ├── history/
│   │   ├── ancient-1.md           # Chapter 1: Indus Valley
│   │   ├── ancient-2.md           # Chapter 2: Vedic Period
│   │   ├── medieval-1.md           # Chapter 1: Delhi Sultanate
│   │   └── modern-1.md            # Chapter 1: British East India
│   ├── economics/
│   ├── geography/
│   ├── polity/
│   ├── science-tech/
│   └── environment/
├── css/
│   ├── styles.css          # Main styles
│   ├── dashboard.css       # Dashboard specific styles
│   └── components.css      # Book mode & reusable components
├── js/
│   ├── main.js             # Main functionality
│   ├── dashboard.js        # Dashboard logic & charts
│   ├── storage.js          # LocalStorage management
│   └── progress.js         # Progress tracking logic
├── subjects/*.html         # Legacy subject pages (old format)
└── README.md
```

## 🚀 Getting Started

1. **Clone or download** the repository
2. **Open `index.html`** in any web browser
3. **Start tracking** your UPSC preparation!

## 📖 How to Use Book Mode

### Reading Chapters

1. Click on any **Subject Card** on the homepage
2. You'll see a **Welcome Screen** with 3 parts/sections
3. Click on a **Part** (e.g., Ancient India) to open the first chapter
4. Use **Previous/Next** buttons to navigate between chapters
5. Use the **Sidebar** (📑 button) to see all chapters

### Adding Your Content

#### Create Chapter Files

Add markdown files in the `content/` folder:

```markdown
# Chapter Title

## Section Heading

- Key point 1
- Key point 2
- Key point 3

**Important**: Bold text for emphasis
```

#### File Naming Convention

```
content/[subject]/[section]-[chapter].md
```

Examples:

- `content/history/ancient-1.md` → History → Ancient → Chapter 1
- `content/economics/basics-2.md` → Economics → Basics → Chapter 2
- `content/geography/physical-1.md` → Geography → Physical → Chapter 1

#### Supported Markdown

- `#`, `##`, `###` for headings
- `**text**` for bold
- `*text*` for italic
- `- item` for bullet lists
- `1. item` for numbered lists

### Tracking Progress

- Click **"Mark Complete"** after reading a chapter
- Progress is saved automatically
- Check the **sidebar** for overall progress

## 📅 Subjects Covered

1. **History** - Ancient, Medieval, Modern Indian & World History
2. **Economics** - Indian Economy, Macro Economics, Public Finance
3. **Geography** - Physical, Human, World Geography
4. **Polity** - Indian Constitution, Governance, Administrative
5. **Science & Technology** - Physics, Chemistry, Biology, IT, Space
6. **Environment** - Ecology, Biodiversity, Climate Change

## 💾 Data Storage

All progress data is stored locally in your browser using LocalStorage:

- Chapter completion status
- Study streak
- Last visited timestamp
- Bookmarks

## 🔧 Technologies Used

- HTML5, CSS3, JavaScript (Vanilla)
- Chart.js for visualizations
- LocalStorage for data persistence

## 📝 License

Free to use for UPSC preparation!

## 📅 Version

2.0.0 - February 2025 (Book Mode Added)

---

**Good luck with your UPSC preparation! 🇮🇳**
