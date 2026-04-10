// ==========================================
// LocalStorage Management System
// ==========================================

const StorageManager = {
    // Keys
    KEYS: {
        PROGRESS: 'upsc_progress',
        LAST_VISITED: 'upsc_last_visited',
        STUDY_STREAK: 'upsc_streak',
        DAILY_GOALS: 'upsc_daily_goals',
        ACHIEVEMENTS: 'upsc_achievements',
        USER_PREFERENCES: 'upsc_preferences',
        CHECKLISTS: 'upsc_checklists'
    },

    // Initialize default data structure
    getDefaultProgress() {
        return {
            history: {
                name: 'History',
                icon: '📜',
                totalPages: 10,
                completedPages: 0,
                lastAccessed: null,
                sections: {
                    summary: { completed: false, progress: 0 },
                    cheatsheet: { completed: false, progress: 0 },
                    details: { completed: false, progress: 0 }
                }
            },
            economics: {
                name: 'Economics',
                icon: '📊',
                totalPages: 10,
                completedPages: 0,
                lastAccessed: null,
                sections: {
                    summary: { completed: false, progress: 0 },
                    cheatsheet: { completed: false, progress: 0 },
                    details: { completed: false, progress: 0 }
                }
            },
            geography: {
                name: 'Geography',
                icon: '🌍',
                totalPages: 10,
                completedPages: 0,
                lastAccessed: null,
                sections: {
                    summary: { completed: false, progress: 0 },
                    cheatsheet: { completed: false, progress: 0 },
                    details: { completed: false, progress: 0 }
                }
            },
            polity: {
                name: 'Polity',
                icon: '⚖️',
                totalPages: 10,
                completedPages: 0,
                lastAccessed: null,
                sections: {
                    summary: { completed: false, progress: 0 },
                    cheatsheet: { completed: false, progress: 0 },
                    details: { completed: false, progress: 0 }
                }
            },
            science: {
                name: 'Science & Tech',
                icon: '🔬',
                totalPages: 10,
                completedPages: 0,
                lastAccessed: null,
                sections: {
                    summary: { completed: false, progress: 0 },
                    cheatsheet: { completed: false, progress: 0 },
                    details: { completed: false, progress: 0 }
                }
            },
            environment: {
                name: 'Environment',
                icon: '🌿',
                totalPages: 10,
                completedPages: 0,
                lastAccessed: null,
                sections: {
                    summary: { completed: false, progress: 0 },
                    cheatsheet: { completed: false, progress: 0 },
                    details: { completed: false, progress: 0 }
                }
            },
            currentAffairs: {
                name: 'Current Affairs',
                icon: '📰',
                totalPages: 10,
                completedPages: 0,
                lastAccessed: null,
                sections: {
                    summary: { completed: false, progress: 0 },
                    cheatsheet: { completed: false, progress: 0 },
                    details: { completed: false, progress: 0 }
                }
            }
        };
    },

    // Generic get/set methods
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Storage get error:', error);
            return defaultValue;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Storage set error:', error);
            return false;
        }
    },

    // Progress management
    getProgress() {
        const progress = this.get(this.KEYS.PROGRESS);
        return progress || this.set(this.KEYS.PROGRESS, this.getDefaultProgress()) || this.getDefaultProgress();
    },

    saveProgress(subject, section = null, completed = false) {
        const progress = this.getProgress();
        
        if (progress[subject]) {
            progress[subject].lastAccessed = new Date().toISOString();
            
            if (section && progress[subject].sections[section]) {
                progress[subject].sections[section].completed = completed;
                progress[subject].sections[section].lastUpdated = new Date().toISOString();
            }
            
            // Recalculate completed pages
            const sections = Object.values(progress[subject].sections);
            const completedSections = sections.filter(s => s.completed).length;
            progress[subject].completedPages = completedSections;
        }
        
        this.set(this.KEYS.PROGRESS, progress);
        return progress;
    },

    // Last visited management
    getLastVisited() {
        return this.get(this.KEYS.LAST_VISITED, {});
    },

    saveLastVisited(page, title) {
        const visited = this.getLastVisited();
        visited[page] = {
            title,
            timestamp: new Date().toISOString(),
            date: new Date().toLocaleDateString()
        };
        this.set(this.KEYS.LAST_VISITED, visited);
    },

    getLastVisitedPage() {
        const visited = this.getLastVisited();
        const entries = Object.entries(visited);
        if (entries.length === 0) return null;
        
        // Sort by timestamp
        entries.sort((a, b) => new Date(b[1].timestamp) - new Date(a[1].timestamp));
        return { key: entries[0][0], ...entries[0][1] };
    },

    // Study streak management
    getStreak() {
        return this.get(this.KEYS.STUDY_STREAK, {
            currentStreak: 0,
            longestStreak: 0,
            lastStudyDate: null,
            totalStudyDays: 0
        });
    },

    updateStreak() {
        const streak = this.getStreak();
        const today = new Date().toDateString();
        const lastStudy = streak.lastStudyDate ? new Date(streak.lastStudyDate).toDateString() : null;
        
        if (lastStudy !== today) {
            if (lastStudy) {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                
                if (lastStudy === yesterday.toDateString()) {
                    streak.currentStreak++;
                } else {
                    streak.currentStreak = 1;
                }
            } else {
                streak.currentStreak = 1;
            }
            
            if (streak.currentStreak > streak.longestStreak) {
                streak.longestStreak = streak.currentStreak;
            }
            
            streak.lastStudyDate = new Date().toISOString();
            streak.totalStudyDays++;
            
            this.set(this.KEYS.STUDY_STREAK, streak);
            this.checkAchievements();
        }
        
        return streak;
    },

    // Daily goals management
    getDailyGoals() {
        return this.get(this.KEYS.DAILY_GOALS, {
            date: new Date().toDateString(),
            goals: [
                { id: 1, text: 'Complete 2 pages of notes', completed: false },
                { id: 2, text: 'Review previous day\'s notes', completed: false },
                { id: 3, text: 'Solve 5 MCQs', completed: false }
            ]
        });
    },

    saveDailyGoal(goalId, completed) {
        const goals = this.getDailyGoals();
        const today = new Date().toDateString();
        
        // Reset goals if new day
        if (goals.date !== today) {
            goals.date = today;
            goals.goals = goals.goals.map(g => ({ ...g, completed: false }));
        }
        
        const goal = goals.goals.find(g => g.id === goalId);
        if (goal) {
            goal.completed = completed;
            this.set(this.KEYS.DAILY_GOALS, goals);
        }
        
        return goals;
    },

    // Achievements management
    getAchievements() {
        return this.get(this.KEYS.ACHIEVEMENTS, {
            unlocked: [],
            unlockedDates: {},
            list: [
                { id: 'first_step', icon: '🎯', name: 'First Step', desc: 'Complete your first page', condition: () => true },
                { id: 'week_streak', icon: '🔥', name: 'Week Warrior', desc: '7 day study streak', condition: (s) => s.currentStreak >= 7 },
                { id: 'month_streak', icon: '💪', name: 'Monthly Master', desc: '30 day study streak', condition: (s) => s.currentStreak >= 30 },
                { id: 'history_novice', icon: '📜', name: 'History Novice', desc: 'Complete History summary', condition: () => true },
                { id: 'economist', icon: '📊', name: 'Economist', desc: 'Complete Economics cheatsheet', condition: () => true },
                { id: 'geographer', icon: '🌍', name: 'Geographer', desc: 'Complete Geography details', condition: () => true },
                { id: 'halfway', icon: '🚀', name: 'Halfway There', desc: '50% overall progress', condition: () => true },
                { id: 'completed', icon: '🏆', name: 'Complete', desc: 'Finish all subjects', condition: () => true }
            ]
        });
    },

    checkAchievements() {
        const achievements = this.getAchievements();
        const streak = this.getStreak();
        
        achievements.list.forEach(ach => {
            if (!achievements.unlocked.includes(ach.id)) {
                if (ach.condition(streak)) {
                    achievements.unlocked.push(ach.id);
                    achievements.unlockedDates[ach.id] = new Date().toISOString();
                    this.set(this.KEYS.ACHIEVEMENTS, achievements);
                    this.showAchievementNotification(ach);
                }
            }
        });
    },

    showAchievementNotification(achievement) {
        const container = document.getElementById('toast-container');
        if (container) {
            const toast = document.createElement('div');
            toast.className = 'toast success';
            toast.innerHTML = `
                <span style="font-size: 1.5rem;">${achievement.icon}</span>
                <div>
                    <strong>Achievement Unlocked!</strong>
                    <p>${achievement.name} - ${achievement.desc}</p>
                </div>
            `;
            container.appendChild(toast);
            
            setTimeout(() => {
                toast.style.opacity = '0';
                setTimeout(() => toast.remove(), 300);
            }, 4000);
        }
    },

    // Checklist management
    getChecklists(subject) {
        const checklists = this.get(this.KEYS.CHECKLISTS, {});
        return checklists[subject] || [];
    },

    saveChecklist(subject, items) {
        const checklists = this.get(this.KEYS.CHECKLISTS, {});
        checklists[subject] = items;
        this.set(this.KEYS.CHECKLISTS, checklists);
    },

    toggleChecklistItem(subject, index) {
        const checklists = this.get(this.KEYS.CHECKLISTS, {});
        if (checklists[subject] && checklists[subject][index]) {
            checklists[subject][index].checked = !checklists[subject][index].checked;
            this.set(this.KEYS.CHECKLISTS, checklists);
            
            // Update progress if all items checked
            const allChecked = checklists[subject].every(item => item.checked);
            if (allChecked) {
                this.saveProgress(subject, 'details', true);
            }
        }
    },

    // User preferences
    getPreferences() {
        return this.get(this.KEYS.USER_PREFERENCES, {
            theme: 'light',
            sidebarCollapsed: false,
            showAnimations: true
        });
    },

    savePreference(key, value) {
        const prefs = this.getPreferences();
        prefs[key] = value;
        this.set(this.KEYS.USER_PREFERENCES, prefs);
    },

    // Utility methods
    getOverallProgress() {
        const progress = this.getProgress();
        let total = 0;
        let completed = 0;
        
        Object.values(progress).forEach(subject => {
            total += subject.totalPages;
            completed += subject.completedPages;
        });
        
        return total > 0 ? Math.round((completed / total) * 100) : 0;
    },

    getSubjectProgress(subject) {
        const progress = this.getProgress();
        if (progress[subject]) {
            return Math.round((progress[subject].completedPages / progress[subject].totalPages) * 100);
        }
        return 0;
    },

    // Reset all data (for testing/clear)
    resetAll() {
        Object.values(this.KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
        location.reload();
    }
};

// Export for use in other files
window.StorageManager = StorageManager;

