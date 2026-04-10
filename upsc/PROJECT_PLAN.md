# 📚 UPSC Study Website - Project Plan

## 🎯 **Project Overview**

A comprehensive study portal with progress tracking, multiple subjects, and extensible architecture.

---

## 📁 **Folder Structure**

```
upsc/
├── index.html              # Homepage
├── contact.html            # Contact page
├── dashboard.html          # Progress tracking dashboard
├── css/
│   ├── styles.css          # Main styles
│   ├── dashboard.css       # Dashboard specific styles
│   └── components.css      # Reusable components
├── js/
│   ├── main.js             # Main functionality
│   ├── dashboard.js        # Dashboard logic & charts
│   ├── progress.js         # Progress tracking
│   └── storage.js          # LocalStorage management
├── subjects/               # Subject pages
│   ├── history.html
│   ├── economics.html
│   ├── geography.html
│   ├── polity.html
│   └── science-tech.html
├── content/
│   ├── history/
│   │   ├── summary.md
│   │   ├── cheatsheet.md
│   │   └── details.md
│   ├── economics/
│   │   ├── summary.md
│   │   ├── cheatsheet.md
│   │   └── details.md
│   ├── geography/
│   │   ├── summary.md
│   │   ├── cheatsheet.md
│   │   └── details.md
│   ├── polity/
│   │   ├── summary.md
│   │   ├── cheatsheet.md
│   │   └── details.md
│   └── science-tech/
│       ├── summary.md
│       ├── cheatsheet.md
│       └── details.md
├── assets/
│   ├── images/
│   └── icons/
└── README.md
```

---

## 🚀 **Key Features**

### 1. **Progress Tracking System**

- LocalStorage-based persistence
- Track completion percentage per subject
- Visual progress bars and graphs (using Chart.js)
- Last visited timestamp per page

### 2. **Dashboard**

- Overall completion graph
- Subject-wise progress chart
- Study streak tracking
- Quick access to continue where left off

### 3. **Navigation**

- Responsive sidebar/header
- Breadcrumb navigation
- Quick jump to last position

### 4. **Subject Pages**

Each subject page includes:

- Summary section (quick revision)
- Cheatsheet (important points)
- Detailed notes
- Progress indicator
- Mark as complete buttons

### 5. **Design**

- Modern, clean UI
- Dark/Light mode toggle
- Mobile responsive
- Smooth animations

---

## 📅 **Implementation Phases**

### Phase 1: Foundation

- [ ] Create folder structure
- [ ] Build core HTML files (index, contact, dashboard)
- [ ] Create CSS framework

### Phase 2: Subject Pages

- [ ] Create History page
- [ ] Create Economics page
- [ ] Create Geography page
- [ ] Create Polity page
- [ ] Create Science & Tech page

### Phase 3: Dashboard & Progress

- [ ] Implement Chart.js integration
- [ ] Build progress tracking logic
- [ ] Create localStorage management
- [ ] Build dashboard visualization

### Phase 4: Polish & Features

- [ ] Add "Continue where left" feature
- [ ] Implement study streak
- [ ] Add animations and transitions
- [ ] Mobile responsiveness

### Phase 5: Content & Testing

- [ ] Add sample content for subjects
- [ ] Test all features
- [ ] Documentation

---

## 🛠️ **Technologies Used**

- HTML5, CSS3, JavaScript (Vanilla)
- Chart.js for graphs
- Font Awesome for icons
- LocalStorage for data persistence
- No backend required (fully static)

---

## 📈 **Extensibility**

To add new subjects/pages:

1. Create HTML file in `subjects/` folder
2. Create corresponding folders in `content/`
3. Add navigation links
4. Progress tracking auto-enables for new pages

---

## 🎨 **Color Scheme**

- Primary: #2563eb (Blue)
- Secondary: #10b981 (Green)
- Accent: #f59e0b (Amber)
- Background: #f8fafc (Light)
- Text: #1e293b (Dark slate)

---

## 📱 **Responsive Design**

- Desktop: Full sidebar + content
- Tablet: Collapsible sidebar
- Mobile: Hamburger menu + stacked content

---

**Created**: January 2025
**Version**: 1.0.0
