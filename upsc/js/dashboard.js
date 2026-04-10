// ==========================================
// Dashboard - Progress Visualization
// ==========================================

// Chart.js Configuration
Chart.defaults.font.family = "'Segoe UI', system-ui, sans-serif";
Chart.defaults.color = '#64748b';
Chart.defaults.plugins.legend.labels.usePointStyle = true;

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('dashboard')) {
        initDashboard();
    }
});

function initDashboard() {
    loadOverallProgress();
    loadSubjectProgressChart();
    loadWeeklyActivityChart();
    loadStreakDisplay();
    loadAchievements();
    loadRecentActivity();
    loadQuickActions();
}

// Overall Progress Ring
function loadOverallProgress() {
    const progressRing = document.getElementById('overall-progress-ring');
    if (!progressRing) return;
    
    const overallProgress = StorageManager.getOverallProgress();
    const circumference = 2 * Math.PI * 80;
    
    // Update the SVG circle
    const circle = progressRing.querySelector('.progress-ring-fill');
    if (circle) {
        const offset = circumference - (overallProgress / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }
    
    // Update percentage text
    const percentageEl = progressRing.querySelector('.percentage');
    if (percentageEl) {
        percentageEl.textContent = overallProgress + '%';
    }
    
    // Add gradient definition
    const svg = progressRing.querySelector('svg');
    if (svg) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.innerHTML = `
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style="stop-color:#2563eb" />
                <stop offset="100%" style="stop-color:#10b981" />
            </linearGradient>
        `;
        svg.insertBefore(defs, svg.firstChild);
        
        // Update fill to use gradient
        if (circle) {
            circle.style.stroke = 'url(#gradient)';
        }
    }
}

// Subject Progress Doughnut Chart
function loadSubjectProgressChart() {
    const ctx = document.getElementById('subject-progress-chart');
    if (!ctx) return;
    
    const progress = StorageManager.getProgress();
    const labels = Object.values(progress).map(p => p.name);
    const data = Object.values(progress).map(p => StorageManager.getSubjectProgress(p));
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#f59e0b',
                    '#10b981',
                    '#3b82f6',
                    '#6366f1',
                    '#ec4899',
                    '#22c55e',
                    '#8b5cf6'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#f1f5f9',
                    bodyColor: '#94a3b8',
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.raw + '%';
                        }
                    }
                }
            }
        }
    });
}

// Weekly Activity Bar Chart
function loadWeeklyActivityChart() {
    const ctx = document.getElementById('weekly-activity-chart');
    if (!ctx) return;
    
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const activityData = getWeeklyActivityData();
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: days,
            datasets: [{
                label: 'Pages Read',
                data: activityData,
                backgroundColor: activityData.map(v => v > 0 ? 'linear-gradient(180deg, #2563eb, #1d4ed8)' : '#e2e8f0'),
                borderRadius: 6,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: { size: 12 }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#e2e8f0'
                    },
                    ticks: {
                        stepSize: 1,
                        font: { size: 12 }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    padding: 12,
                    cornerRadius: 8
                }
            }
        }
    });
    
    // Render custom weekly activity bars
    renderWeeklyActivityBars(activityData);
}

function getWeeklyActivityData() {
    // Simulated data - in real app, track actual study sessions
    const today = new Date().getDay();
    const daysData = [2, 4, 3, 5, 2, 1, 0]; // Mon-Sun
    return daysData;
}

function renderWeeklyActivityBars(data) {
    const container = document.getElementById('weekly-activity-bars');
    if (!container) return;
    
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const maxValue = Math.max(...data, 1);
    
    container.innerHTML = days.map((day, i) => `
        <div class="day-activity">
            <span class="day-label">${day}</span>
            <div class="day-bar-container">
                <div class="day-bar ${data[i] === 0 ? 'empty' : ''}" 
                     style="width: ${(data[i] / maxValue) * 100}%">
                    ${data[i] > 0 ? data[i] : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Study Streak Display
function loadStreakDisplay() {
    const streakData = StorageManager.getStreak();
    
    // Update streak number
    const streakNumber = document.getElementById('streak-number');
    if (streakNumber) {
        streakNumber.textContent = streakData.currentStreak;
    }
    
    // Update streak label
    const streakLabel = document.getElementById('streak-label');
    if (streakLabel) {
        streakLabel.textContent = streakData.currentStreak === 1 ? 'day' : 'days';
    }
    
    // Render calendar
    renderStreakCalendar();
}

function renderStreakCalendar() {
    const calendar = document.getElementById('streak-calendar');
    if (!calendar) return;
    
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 = Sunday
    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    
    // Simulated active days
    const activeDays = [true, true, true, true, true, false, false];
    
    calendar.innerHTML = days.map((day, i) => {
        const isToday = i === dayOfWeek;
        const isActive = activeDays[i];
        return `<div class="calendar-day ${isActive ? 'active' : ''} ${isToday ? 'today' : ''}">${day}</div>`;
    }).join('');
}

// Achievements Section
function loadAchievements() {
    const achievements = StorageManager.getAchievements();
    const container = document.getElementById('achievements-grid');
    if (!container) return;
    
    container.innerHTML = achievements.list.map(ach => {
        const unlocked = achievements.unlocked.includes(ach.id);
        return `
            <div class="achievement ${unlocked ? 'unlocked' : 'locked'}" 
                 title="${ach.desc}">
                <div class="achievement-icon">${ach.icon}</div>
                <div class="achievement-name">${ach.name}</div>
                <div class="achievement-desc">${ach.desc}</div>
            </div>
        `;
    }).join('');
}

// Recent Activity
function loadRecentActivity() {
    const activityList = document.getElementById('recent-activity-list');
    if (!activityList) return;
    
    const activities = [
        { icon: '📜', title: 'Completed History Summary', time: '2 hours ago' },
        { icon: '📊', title: 'Started Economics chapter', time: '3 hours ago' },
        { icon: '✅', title: 'Daily goals updated', time: '5 hours ago' },
        { icon: '🔥', title: 'Study streak: 5 days', time: 'Yesterday' }
    ];
    
    activityList.innerHTML = activities.map(act => `
        <div class="activity-item">
            <div class="activity-icon">${act.icon}</div>
            <div class="activity-content">
                <h4>${act.title}</h4>
                <p>Keep up the great work!</p>
            </div>
            <span class="activity-time">${act.time}</span>
        </div>
    `).join('');
}

// Quick Actions
function loadQuickActions() {
    // These are loaded dynamically - functionality handled by main.js
}

// Update Dashboard Stats
function updateDashboardStats() {
    const progress = StorageManager.getProgress();
    let totalCompleted = 0;
    let totalPages = 0;
    
    Object.values(progress).forEach(subject => {
        totalCompleted += subject.completedPages;
        totalPages += subject.totalPages;
    });
    
    // Update stats cards
    const completedEl = document.getElementById('pages-completed');
    if (completedEl) completedEl.textContent = totalCompleted;
    
    const overallEl = document.getElementById('overall-percentage');
    if (overallEl) {
        const percentage = totalPages > 0 ? Math.round((totalCompleted / totalPages) * 100) : 0;
        overallEl.textContent = percentage + '%';
    }
    
    const streakEl = document.getElementById('current-streak');
    if (streakEl) {
        streakEl.textContent = StorageManager.getStreak().currentStreak;
    }
}

// Subject Cards Progress Update
function updateSubjectCards() {
    const progress = StorageManager.getProgress();
    
    Object.entries(progress).forEach(([key, subject]) => {
        const card = document.getElementById(`card-${key}`);
        if (card) {
            const progressBar = card.querySelector('.card-progress-bar');
            const progressText = card.querySelector('.progress-text');
            
            if (progressBar) {
                const percentage = Math.round((subject.completedPages / subject.totalPages) * 100);
                progressBar.style.width = percentage + '%';
            }
            
            if (progressText) {
                progressText.textContent = `${subject.completedPages}/${subject.totalPages} pages`;
            }
        }
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    updateDashboardStats();
    updateSubjectCards();
});

