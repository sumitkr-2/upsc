// ==========================================
// Main JavaScript - Interactive Features
// ==========================================

// Initialize app on DOM load
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Initialize theme
    initTheme();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize progress tracking
    initProgressBar();
    
    // Initialize checklists
    initChecklists();
    
    // Update streak
    StorageManager.updateStreak();
    
    // Show last visited notification
    showLastVisitedNotification();
}

// Theme Management
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const preferences = StorageManager.getPreferences();
    
    // Apply saved theme
    if (preferences.theme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
    StorageManager.savePreference('theme', isDark ? 'light' : 'dark');
    
    // Update icon
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.textContent = isDark ? '☀️' : '🌙';
    }
}

// Mobile Menu
function initMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('main-nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
}

// Reading Progress Bar
function initProgressBar() {
    const progressBar = document.getElementById('reading-progress');
    
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight - windowHeight;
            const scrolled = window.scrollY;
            const progress = (scrolled / documentHeight) * 100;
            progressBar.style.width = progress + '%';
        });
    }
}

// Tab Navigation
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Remove active from all tabs
            tabBtns.forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
            
            // Add active to clicked
            btn.classList.add('active');
            const targetSection = document.getElementById(tabId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Save progress when viewing section
                const subject = getCurrentSubject();
                const section = tabId;
                if (subject && section) {
                    StorageManager.saveProgress(subject, section, false);
                    StorageManager.saveLastVisitedPage(window.location.href, document.title);
                }
            }
        });
    });
}

// Mark Section as Complete
function markSectionComplete(subject, section) {
    StorageManager.saveProgress(subject, section, true);
    showToast('🎉 Great job! Section marked as complete!', 'success');
    
    // Trigger confetti effect
    createConfetti();
    
    // Check achievements
    StorageManager.checkAchievements();
}

// Checklist functionality
function initChecklists() {
    const checklists = document.querySelectorAll('.checklist');
    
    checklists.forEach(list => {
        const subject = list.getAttribute('data-subject');
        const savedItems = StorageManager.getChecklists(subject);
        
        if (savedItems.length > 0) {
            renderChecklist(list, savedItems, subject);
        }
    });
}

function renderChecklist(container, items, subject) {
    container.innerHTML = '';
    
    items.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'checkbox-wrapper' + (item.checked ? ' checked' : '');
        div.innerHTML = `
            <input type="checkbox" ${item.checked ? 'checked' : ''} 
                   onchange="toggleChecklist('${subject}', ${index})">
            <span>${item.text}</span>
        `;
        container.appendChild(div);
    });
}

function toggleChecklist(subject, index) {
    StorageManager.toggleChecklistItem(subject, index);
    const checkbox = document.querySelector(`.checklist[data-subject="${subject}"] .checkbox-wrapper:nth-child(${index + 1})`);
    if (checkbox) {
        checkbox.classList.toggle('checked');
    }
}

// Show last visited notification
function showLastVisitedNotification() {
    const lastVisited = StorageManager.getLastVisitedPage();
    if (lastVisited && lastVisited.key !== window.location.href) {
        const notification = document.getElementById('last-visited-notification');
        if (notification) {
            const time = getRelativeTime(lastVisited.timestamp);
            notification.innerHTML = `
                <div class="last-visited-icon">📖</div>
                <div class="last-visited-info">
                    <h4>Continue where you left off</h4>
                    <p>${lastVisited.title} - ${time}</p>
                </div>
                <a href="${lastVisited.key}" class="btn btn-primary" style="margin-left: auto;">
                    Continue
                </a>
            `;
            notification.style.display = 'flex';
        }
    }
}

// Utility: Get relative time
function getRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
}

// Toast notifications
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Confetti effect
function createConfetti() {
    const colors = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
    const container = document.createElement('div');
    container.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; overflow: hidden; z-index: 9999;';
    document.body.appendChild(container);
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: absolute;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}%;
            top: -10px;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            animation: fall ${2 + Math.random() * 3}s linear forwards;
        `;
        container.appendChild(confetti);
    }
    
    setTimeout(() => container.remove(), 5000);
}

// Add confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Get current subject from URL
function getCurrentSubject() {
    const path = window.location.pathname;
    if (path.includes('history')) return 'history';
    if (path.includes('economics')) return 'economics';
    if (path.includes('geography')) return 'geography';
    if (path.includes('polity')) return 'polity';
    if (path.includes('science')) return 'science';
    if (path.includes('environment')) return 'environment';
    if (path.includes('current-affairs')) return 'currentAffairs';
    return null;
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Copy to clipboard helper
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('📋 Copied to clipboard!', 'success');
    }).catch(() => {
        showToast('Failed to copy', 'error');
    });
}

// Print page helper
function printPage() {
    window.print();
}

// Initialize tabs if they exist
document.addEventListener('DOMContentLoaded', initTabs);

