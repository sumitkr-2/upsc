/**
 * Progress Tracking System
 * UPSC Study Portal
 */

const ProgressManager = {
    // Initialize progress for a subject
    initSubjectProgress(subjectId) {
        const progress = this.getProgress();
        if (!progress[subjectId]) {
            progress[subjectId] = {
                summaryCompleted: false,
                cheatsheetCompleted: false,
                detailsCompleted: false,
                totalTimeSpent: 0,
                lastVisited: null,
                streak: 0,
                notes: []
            };
            this.saveProgress(progress);
        }
        return progress[subjectId];
    },

    // Get all progress data
    getProgress() {
        const data = localStorage.getItem('upscProgress');
        return data ? JSON.parse(data) : {};
    },

    // Save progress data
    saveProgress(progressData) {
        localStorage.setItem('upscProgress', JSON.stringify(progressData));
    },

    // Mark a section as completed
    markSectionComplete(subjectId, section) {
        const progress = this.getProgress();
        this.initSubjectProgress(subjectId);
        progress[subjectId][section] = true;
        progress[subjectId].lastVisited = new Date().toISOString();
        this.saveProgress(progress);
        this.updateOverallProgress();
        return progress[subjectId];
    },

    // Mark a section as incomplete
    markSectionIncomplete(subjectId, section) {
        const progress = this.getProgress();
        if (progress[subjectId]) {
            progress[subjectId][section] = false;
            this.saveProgress(progress);
            this.updateOverallProgress();
        }
        return progress[subjectId];
    },

    // Get completion percentage for a subject
    getSubjectProgress(subjectId) {
        const progress = this.getProgress();
        this.initSubjectProgress(subjectId);
        const subjectData = progress[subjectId];
        
        let completed = 0;
        if (subjectData.summaryCompleted) completed++;
        if (subjectData.cheatsheetCompleted) completed++;
        if (subjectData.detailsCompleted) completed++;
        
        return Math.round((completed / 3) * 100);
    },

    // Get overall completion percentage
    getOverallProgress() {
        const subjects = ['history', 'economics', 'geography', 'polity', 'science', 'environment'];
        let totalProgress = 0;
        
        subjects.forEach(subject => {
            totalProgress += this.getSubjectProgress(subject);
        });
        
        return Math.round(totalProgress / subjects.length);
    },

    // Track time spent on a subject
    trackTimeSpent(subjectId, minutes) {
        const progress = this.getProgress();
        this.initSubjectProgress(subjectId);
        progress[subjectId].totalTimeSpent += minutes;
        progress[subjectId].lastVisited = new Date().toISOString();
        this.saveProgress(progress);
    },

    // Get study streak (consecutive days)
    getStudyStreak() {
        const data = localStorage.getItem('upscStreak');
        if (!data) return 0;
        
        const streakData = JSON.parse(data);
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        
        if (streakData.lastStudyDate === today) {
            return streakData.currentStreak;
        } else if (streakData.lastStudyDate === yesterday) {
            return streakData.currentStreak;
        } else {
            return 0;
        }
    },

    // Update streak when user studies
    updateStreak() {
        const today = new Date().toDateString();
        const data = localStorage.getItem('upscStreak');
        let streakData = data ? JSON.parse(data) : { lastStudyDate: null, currentStreak: 0 };
        
        if (streakData.lastStudyDate !== today) {
            const yesterday = new Date(Date.now() - 86400000).toDateString();
            
            if (streakData.lastStudyDate === yesterday) {
                streakData.currentStreak++;
            } else {
                streakData.currentStreak = 1;
            }
            
            streakData.lastStudyDate = today;
            localStorage.setItem('upscStreak', JSON.stringify(streakData));
        }
        
        return streakData.currentStreak;
    },

    // Get last visited subject
    getLastVisited() {
        const data = localStorage.getItem('upscLastVisited');
        return data ? JSON.parse(data) : null;
    },

    // Set last visited
    setLastVisited(subjectId, section = null) {
        const data = {
            subject: subjectId,
            section: section,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('upscLastVisited', JSON.stringify(data));
        this.updateStreak();
    },

    // Get continue data (last position)
    getContinueData() {
        return this.getLastVisited();
    },

    // Add a note to subject
    addNote(subjectId, noteContent) {
        const progress = this.getProgress();
        this.initSubjectProgress(subjectId);
        
        if (!progress[subjectId].notes) {
            progress[subjectId].notes = [];
        }
        
        progress[subjectId].notes.push({
            content: noteContent,
            timestamp: new Date().toISOString()
        });
        
        this.saveProgress(progress);
        return progress[subjectId].notes;
    },

    // Get all notes for a subject
    getNotes(subjectId) {
        const progress = this.getProgress();
        this.initSubjectProgress(subjectId);
        return progress[subjectId].notes || [];
    },

    // Get dashboard statistics
    getDashboardStats() {
        const subjects = ['history', 'economics', 'geography', 'polity', 'science', 'environment'];
        const progress = this.getProgress();
        
        let totalTimeSpent = 0;
        let completedSections = 0;
        let totalSections = subjects.length * 3;
        
        subjects.forEach(subject => {
            const subjectData = this.initSubjectProgress(subject);
            totalTimeSpent += (subjectData.totalTimeSpent || 0);
            if (subjectData.summaryCompleted) completedSections++;
            if (subjectData.cheatsheetCompleted) completedSections++;
            if (subjectData.detailsCompleted) completedSections++;
        });
        
        return {
            overallProgress: this.getOverallProgress(),
            totalTimeSpent: Math.round(totalTimeSpent / 60), // Convert to hours
            completedSections: completedSections,
            totalSections: totalSections,
            studyStreak: this.getStudyStreak(),
            lastVisited: this.getLastVisited()
        };
    },

    // Update overall progress display
    updateOverallProgress() {
        const progress = this.getOverallProgress();
        const progressElements = document.querySelectorAll('.overall-progress-value');
        progressElements.forEach(el => {
            el.textContent = progress + '%';
        });
        
        // Update progress bars
        const progressBars = document.querySelectorAll('.progress-fill[data-progress]');
        progressBars.forEach(bar => {
            bar.style.width = bar.dataset.progress + '%';
        });
    },

    // Reset all progress (use with caution)
    resetAllProgress() {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
            localStorage.removeItem('upscProgress');
            localStorage.removeItem('upscStreak');
            localStorage.removeItem('upscLastVisited');
            location.reload();
        }
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ProgressManager;
}

