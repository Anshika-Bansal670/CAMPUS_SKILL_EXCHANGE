// Main Application Logic Module

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    loadDashboard();
    updateSkillCount();
    
    // Close modals when clicking outside
    window.onclick = function(event) {
        const skillModal = document.getElementById('skillModal');
        const messageModal = document.getElementById('messageModal');
        const sessionModal = document.getElementById('sessionModal');
        
        if (event.target === skillModal) closeSkillModal();
        if (event.target === messageModal) closeMessageModal();
        if (event.target === sessionModal) closeSessionModal();
    };
});

// Dashboard Functions
function loadDashboard() {
    const skills = getSkills();
    const matches = getMatches();
    const activities = getActivities();

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const userName = currentUser ? currentUser.name : 'User';
    
    const content = `
        <div class="welcome-banner">
            <div class="welcome-text">
               <h1>Welcome back, ${userName}! 👋</h1>
                <p>You have ${matches.length} new potential matches based on your skills</p>
            </div>
            <div class="match-score" onclick="showMatchDetails()">
                <div class="score-value">85%</div>
                <div>Match Score</div>
            </div>
        </div>

        <div class="section-header">
            <h2><i class="fas fa-code"></i> Your Skills</h2>
            <span class="view-all" onclick="showMySkills()">Manage Skills →</span>
        </div>

        <div class="skills-grid" id="skillsGrid">
            ${skills.map(skill => `
                <div class="skill-card" onclick="viewSkill('${skill.name}')">
                    <div class="skill-icon">
                        <i class="${skill.icon}"></i>
                    </div>
                    <div class="skill-info">
                        <h4>${skill.name}</h4>
                        <div class="skill-tags">
                            ${skill.type === 'teach' || skill.type === 'both' ? '<span class="teach-tag"><i class="fas fa-chalkboard-teacher"></i> Teach</span>' : ''}
                            ${skill.type === 'learn' || skill.type === 'both' ? '<span class="learn-tag"><i class="fas fa-graduation-cap"></i> Learn</span>' : ''}
                            <span class="skill-level">${skill.level}</span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="section-header">
            <h2><i class="fas fa-handshake"></i> Top Partner Matches</h2>
            <span class="view-all" onclick="showPartnerMatches()">View All →</span>
        </div>

        <div class="matches-grid" id="matchesGrid">
            ${matches.map(match => `
                <div class="match-card" onclick="viewPartner('${match.name.toLowerCase().replace(' ', '')}')">
                    <div class="match-avatar">${match.initials}</div>
                    <div class="match-details">
                        <h4>${match.name}</h4>
                        <p>${match.dept}, Year ${match.year}</p>
                        <div class="match-skills">
                            ${match.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
                        </div>
                    </div>
                    <div class="match-percentage ${match.color}">${match.match}%</div>
                </div>
            `).join('')}
        </div>

        <div class="section-header">
            <h2><i class="fas fa-history"></i> Recent Activity</h2>
        </div>

        <div class="activity-feed" id="activityFeed">
            ${activities.slice(0, 3).map(activity => `
                <div class="activity-item" onclick="viewActivity('${activity.id}')">
                    <div class="activity-icon">
                        <i class="fas fa-${activity.icon}"></i>
                    </div>
                    <div class="activity-details">
                        <p>${activity.description}</p>
                        <div class="activity-time">${activity.time}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    document.getElementById('mainContent').innerHTML = content;
}

// Navigation Functions
function showDashboard() {
    updateActiveNav('dashboard');
    loadDashboard();
}

function showPartners() {
    updateActiveNav('partners');
    const matches = getMatches();
    const content = `
        <h1 style="margin-bottom: 1.5rem;">All Partners</h1>
        <div class="matches-grid" style="grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));">
            ${matches.map(match => `
                <div class="match-card" onclick="viewPartner('${match.name.toLowerCase().replace(' ', '')}')">
                    <div class="match-avatar">${match.initials}</div>
                    <div class="match-details">
                        <h4>${match.name}</h4>
                        <p>${match.dept}, Year ${match.year}</p>
                        <div class="match-skills">
                            ${match.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
                        </div>
                    </div>
                    <div class="match-percentage ${match.color}">${match.match}%</div>
                </div>
            `).join('')}
        </div>
    `;
    document.getElementById('mainContent').innerHTML = content;
}

function showAnalytics() {
    updateActiveNav('analytics');
    const matches = getMatches();
    const content = `
        <h1 style="margin-bottom: 1.5rem;">Skill Analytics</h1>
        <div style="display: grid; gap: 2rem;">
            <div style="background: #f8fafc; padding: 1.5rem; border-radius: 12px;">
                <h3 style="margin-bottom: 1rem;">Skill Distribution</h3>
                <div style="height: 300px; display: flex; align-items: flex-end; gap: 1rem;">
                    ${['Python', 'JavaScript', 'SQL', 'ML', 'React', 'Java'].map((skill, index) => `
                        <div style="flex: 1; text-align: center;">
                            <div style="height: ${150 + Math.random() * 100}px; background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); border-radius: 8px 8px 0 0;"></div>
                            <div style="margin-top: 0.5rem; font-size: 0.8rem;">${skill}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
                <div style="background: #f8fafc; padding: 1.5rem; border-radius: 12px;">
                    <h4>Total Matches</h4>
                    <div style="font-size: 2rem; color: #3b82f6;">${matches.length}</div>
                </div>
                <div style="background: #f8fafc; padding: 1.5rem; border-radius: 12px;">
                    <h4>Sessions Completed</h4>
                    <div style="font-size: 2rem; color: #10b981;">24</div>
                </div>
                <div style="background: #f8fafc; padding: 1.5rem; border-radius: 12px;">
                    <h4>Skills Learned</h4>
                    <div style="font-size: 2rem; color: #8b5cf6;">7</div>
                </div>
                <div style="background: #f8fafc; padding: 1.5rem; border-radius: 12px;">
                    <h4>Teaching Hours</h4>
                    <div style="font-size: 2rem; color: #f59e0b;">32</div>
                </div>
            </div>
        </div>
    `;
    document.getElementById('mainContent').innerHTML = content;
}

function showSessions() {
    updateActiveNav('sessions');
    const content = `
        <h1 style="margin-bottom: 1.5rem;">My Sessions</h1>
        <div style="display: grid; gap: 1rem;">
            <div style="background: #f8fafc; padding: 1.5rem; border-radius: 12px; cursor: pointer;" onclick="viewSession('react')">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <h3>React Workshop</h3>
                    <span style="background: #3b82f6; color: white; padding: 0.3rem 1rem; border-radius: 20px;">Today</span>
                </div>
                <p>With: Sarah Parker</p>
                <p>Time: 2:00 PM - 4:00 PM</p>
            </div>
            <div style="background: #f8fafc; padding: 1.5rem; border-radius: 12px; cursor: pointer;" onclick="viewSession('python')">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <h3>Python Pair Programming</h3>
                    <span style="background: #f59e0b; color: white; padding: 0.3rem 1rem; border-radius: 20px;">Tomorrow</span>
                </div>
                <p>With: Tom Lee</p>
                <p>Time: 10:00 AM - 11:30 AM</p>
            </div>
        </div>
    `;
    document.getElementById('mainContent').innerHTML = content;
}

function showMessages() {
    updateActiveNav('messages');
    const content = `
        <h1 style="margin-bottom: 1.5rem;">Messages</h1>
        <div style="display: grid; gap: 1rem;">
            <div style="background: #f8fafc; padding: 1rem; border-radius: 12px; display: flex; gap: 1rem; cursor: pointer;" onclick="openConversation('raj')">
                <div style="width: 50px; height: 50px; background: #3b82f6; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">RJ</div>
                <div style="flex: 1;">
                    <div style="display: flex; justify-content: space-between;">
                        <h4>Raj Kumar</h4>
                        <span style="font-size: 0.8rem; color: #64748b;">1 hour ago</span>
                    </div>
                    <p style="color: #64748b;">Would love to learn React from you</p>
                </div>
            </div>
            <div style="background: #f8fafc; padding: 1rem; border-radius: 12px; display: flex; gap: 1rem; cursor: pointer;" onclick="openConversation('alice')">
                <div style="width: 50px; height: 50px; background: #8b5cf6; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">AS</div>
                <div style="flex: 1;">
                    <div style="display: flex; justify-content: space-between;">
                        <h4>Alice Smith</h4>
                        <span style="font-size: 0.8rem; color: #64748b;">Yesterday</span>
                    </div>
                    <p style="color: #64748b;">Thanks for the Python session!</p>
                </div>
            </div>
        </div>
    `;
    document.getElementById('mainContent').innerHTML = content;
}

function showMySkills() {
    updateActiveMenu('skills');
    const skills = getSkills();
    const content = `
        <h1 style="margin-bottom: 1.5rem;">My Skills</h1>
        <button class="btn-primary" onclick="openSkillModal()" style="margin-bottom: 1.5rem; width: auto;">
            <i class="fas fa-plus"></i> Add New Skill
        </button>
        <div class="skills-grid" style="grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));">
            ${skills.map(skill => `
                <div class="skill-card" onclick="editSkill('${skill.id}')">
                    <div class="skill-icon">
                        <i class="${skill.icon}"></i>
                    </div>
                    <div class="skill-info">
                        <h4>${skill.name}</h4>
                        <div class="skill-tags">
                            ${skill.type === 'teach' || skill.type === 'both' ? '<span class="teach-tag">Teach</span>' : ''}
                            ${skill.type === 'learn' || skill.type === 'both' ? '<span class="learn-tag">Learn</span>' : ''}
                        </div>
                        <div style="font-size: 0.8rem; color: #64748b; margin-top: 0.3rem;">Level: ${skill.level}</div>
                    </div>
                    <i class="fas fa-trash" style="color: #ef4444; cursor: pointer;" onclick="deleteSkill(${skill.id}, event)"></i>
                </div>
            `).join('')}
        </div>
    `;
    document.getElementById('mainContent').innerHTML = content;
}

function showPartnerMatches() {
    updateActiveMenu('matches');
    const matches = getMatches();
    const content = `
        <h1 style="margin-bottom: 1.5rem;">Partner Matches</h1>
        <div class="matches-grid" style="grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));">
            ${matches.map(match => `
                <div class="match-card" onclick="viewPartner('${match.name.toLowerCase().replace(' ', '')}')">
                    <div class="match-avatar">${match.initials}</div>
                    <div class="match-details">
                        <h4>${match.name}</h4>
                        <p>${match.dept}, Year ${match.year}</p>
                        <div class="match-skills">
                            ${match.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
                        </div>
                    </div>
                    <div class="match-percentage ${match.color}">${match.match}%</div>
                </div>
            `).join('')}
        </div>
    `;
    document.getElementById('mainContent').innerHTML = content;
}

function showRecommendations() {
    updateActiveMenu('recommendations');
    showToast('info', 'Recommendations', 'Showing personalized skill recommendations based on your profile.');
}

function showLearningHistory() {
    updateActiveMenu('history');
    const content = `
        <h1 style="margin-bottom: 1.5rem;">Learning History</h1>
        <div style="display: grid; gap: 1rem;">
            <div style="background: #f8fafc; padding: 1rem; border-radius: 12px;">
                <h4>Completed Sessions</h4>
                <p style="color: #64748b;">24 sessions completed</p>
            </div>
            <div style="background: #f8fafc; padding: 1rem; border-radius: 12px;">
                <h4>Skills Learned</h4>
                <p style="color: #64748b;">7 new skills acquired</p>
            </div>
            <div style="background: #f8fafc; padding: 1rem; border-radius: 12px;">
                <h4>Teaching Hours</h4>
                <p style="color: #64748b;">32 hours of teaching</p>
            </div>
        </div>
    `;
    document.getElementById('mainContent').innerHTML = content;
}

function showSettings() {
    updateActiveMenu('settings');
    const content = `
        <h1 style="margin-bottom: 1.5rem;">Settings</h1>
        <div style="background: #f8fafc; padding: 2rem; border-radius: 12px;">
            <form onsubmit="saveSettings(event)">
                <div class="form-group">
                    <label>Notification Preferences</label>
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        <label style="display: flex; align-items: center; gap: 0.5rem;">
                            <input type="checkbox" checked> Email notifications
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem;">
                            <input type="checkbox" checked> Push notifications
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem;">
                            <input type="checkbox"> SMS notifications
                        </label>
                    </div>
                </div>
                <div class="form-group">
                    <label>Privacy Settings</label>
                    <select>
                        <option>Public profile</option>
                        <option>Private profile</option>
                        <option>Only matches can view</option>
                    </select>
                </div>
                <button type="submit" class="btn-primary">Save Settings</button>
            </form>
        </div>
    `;
    document.getElementById('mainContent').innerHTML = content;
}

// Action Functions
function addNewSkill(event) {
    event.preventDefault();
    
    const name = document.getElementById('skillName').value;
    const type = document.getElementById('skillType').value;
    const level = document.querySelector('input[name="level"]:checked');
    
    if (!name || !type || !level) {
        showToast('error', 'Error', 'Please fill all fields');
        return;
    }
    
    const levelValue = level.value;
    const icon = getIconForSkill(name);
    
    const newSkill = {
        name: name,
        type: type,
        level: levelValue,
        icon: icon
    };
    
    addSkill(newSkill);
    showToast('success', 'Skill Added!', `${name} has been added to your skills.`);
    closeSkillModal();
    
    const currentSection = getCurrentSection();
    if (currentSection === 'skills') showMySkills();
    else loadDashboard();
}

function deleteSkill(id, event) {
    event.stopPropagation();
    if (confirm('Are you sure you want to delete this skill?')) {
        removeSkill(id);
        showToast('info', 'Skill Removed', 'The skill has been deleted.');
        
        const currentSection = getCurrentSection();
        if (currentSection === 'skills') showMySkills();
        else loadDashboard();
    }
}

function viewPartner(partnerId) {
    const matches = getMatches();
    const partner = matches.find(m => m.name.toLowerCase().replace(' ', '') === partnerId);
    if (partner) {
        showToast('info', 'Viewing Partner', `Viewing ${partner.name}'s profile`);
        openMessageModal(partner.name);
    }
}

function viewSkill(skillName) {
    showToast('info', 'Skill Details', `Viewing details for ${skillName}`);
}

function viewActivity(activityId) {
    const activities = getActivities();
    const activity = activities.find(a => a.id == activityId);
    if (activity) {
        showToast('info', 'Activity Details', activity.description);
    }
}

function viewSession(sessionId) {
    if (sessionId === 'react') {
        openSessionModal('React Workshop', 'Sarah Parker');
    } else if (sessionId === 'python') {
        openSessionModal('Python Pair Programming', 'Tom Lee');
    }
}

function searchSkill(skillName) {
    showToast('info', 'Searching', `Looking for ${skillName} partners...`);
}

function showMatchDetails() {
    showToast('info', 'Match Score Details', 'Your overall match score is calculated based on skill compatibility, availability, and learning goals.');
}

function showSkillStats() {
    const skills = getSkills();
    const teachCount = skills.filter(s => s.type === 'teach' || s.type === 'both').length;
    const learnCount = skills.filter(s => s.type === 'learn' || s.type === 'both').length;
    showToast('info', 'Skill Statistics', `You have ${skills.length} skills: ${teachCount} teaching, ${learnCount} learning.`);
}

function showMatchStats() {
    const matches = getMatches();
    const topMatch = matches.length > 0 ? matches[0] : { name: 'N/A', match: 0 };
    showToast('info', 'Match Statistics', `You have ${matches.length} potential matches. Top match: ${topMatch.name} at ${topMatch.match}%`);
}

function showSessionStats() {
    showToast('info', 'Session Statistics', 'You have 2 upcoming sessions and have completed 24 sessions total.');
}

function showAllRecommendations() {
    showToast('info', 'Recommendations', 'Showing all recommended partners based on your skills.');
}

function openConversation(person) {
    showToast('info', 'Messages', `Opening conversation with ${person}`);
}

function showNotifications() {
    clearNotifications();
    showToast('info', 'Notifications', 'You have no new notifications.');
}

function updateProfile(event) {
    event.preventDefault();
    const name = document.getElementById('profileName').value;
    document.getElementById('userName').textContent = name;
    showToast('success', 'Profile Updated', 'Your profile has been updated successfully.');
}

function saveSettings(event) {
    if (event) event.preventDefault();
    showToast('success', 'Settings Saved', 'Your preferences have been updated.');
}

function editSkill(id) {
    const skills = getSkills();
    const skill = skills.find(s => s.id === id);
    if (skill) {
        showToast('info', 'Edit Skill', `Editing ${skill.name}`);
        openSkillModal();
    }
}

function sendMessage(event) {
    event.preventDefault();
    const recipient = document.getElementById('messageRecipient').value;
    const message = document.getElementById('messageText').value;
    showToast('success', 'Message Sent', `Your message to ${recipient} has been sent.`);
    closeMessageModal();
}

function scheduleSession(event) {
    event.preventDefault();
    const title = document.getElementById('sessionTitle').value;
    const partner = document.getElementById('sessionPartner').value;
    const date = document.getElementById('sessionDate').value;
    const time = document.getElementById('sessionTime').value;
    showToast('success', 'Session Scheduled', `${title} with ${partner} on ${date} at ${time}`);
    closeSessionModal();
}

// Make all functions globally available
window.loadDashboard = loadDashboard;
window.showDashboard = showDashboard;
window.showPartners = showPartners;
window.showAnalytics = showAnalytics;
window.showSessions = showSessions;
window.showMessages = showMessages;
window.showMySkills = showMySkills;
window.showPartnerMatches = showPartnerMatches;
window.showRecommendations = showRecommendations;
window.showLearningHistory = showLearningHistory;
window.showSettings = showSettings;
window.addNewSkill = addNewSkill;
window.deleteSkill = deleteSkill;
window.viewPartner = viewPartner;
window.viewSkill = viewSkill;
window.viewActivity = viewActivity;
window.viewSession = viewSession;
window.searchSkill = searchSkill;
window.showMatchDetails = showMatchDetails;
window.showSkillStats = showSkillStats;
window.showMatchStats = showMatchStats;
window.showSessionStats = showSessionStats;
window.showAllRecommendations = showAllRecommendations;
window.openConversation = openConversation;
window.showNotifications = showNotifications;
window.updateProfile = updateProfile;
window.saveSettings = saveSettings;
window.editSkill = editSkill;
window.sendMessage = sendMessage;
window.scheduleSession = scheduleSession;
// Check if user is logged in for protected actions
function checkAuth() {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Then in your protected functions (like addNewSkill