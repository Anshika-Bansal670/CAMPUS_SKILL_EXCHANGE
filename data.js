// Data Management Module - All application data

// Global Variables
let skills = [
    { id: 1, name: 'Python', type: 'teach', level: 'advanced', icon: 'fab fa-python' },
    { id: 2, name: 'JavaScript', type: 'both', level: 'intermediate', icon: 'fab fa-js' },
    { id: 3, name: 'SQL', type: 'teach', level: 'advanced', icon: 'fas fa-database' },
    { id: 4, name: 'Machine Learning', type: 'learn', level: 'beginner', icon: 'fas fa-robot' }
];

let matches = [
    { id: 1, name: 'Alice Smith', initials: 'AS', dept: 'Data Science', year: 2, skills: ['Python', 'ML', 'SQL'], match: 95, color: 'high' },
    { id: 2, name: 'Raj Kumar', initials: 'RJ', dept: 'Web Dev', year: 3, skills: ['React', 'Node.js', 'MongoDB'], match: 92, color: 'high' },
    { id: 3, name: 'Emma Wilson', initials: 'EW', dept: 'CS', year: 4, skills: ['Java', 'Spring', 'AWS'], match: 87, color: 'medium' },
    { id: 4, name: 'Michael Chen', initials: 'MC', dept: 'AI', year: 3, skills: ['Python', 'TensorFlow', 'NLP'], match: 94, color: 'high' }
];

let activities = [
    { id: 1, type: 'match', description: 'New match found with Alice Smith (95%)', time: '5 minutes ago', icon: 'handshake' },
    { id: 2, type: 'message', description: 'Message from Raj: "Would love to learn React from you"', time: '1 hour ago', icon: 'comments' },
    { id: 3, type: 'session', description: 'Session completed: Python tutoring with David', time: '2 hours ago', icon: 'calendar-check' },
    { id: 4, type: 'skill', description: 'Your Python skill was viewed 15 times', time: '3 hours ago', icon: 'code' }
];

let notifications = 3;
let currentSection = 'dashboard';

// Data Functions
function getSkills() {
    return skills;
}

function getMatches() {
    return matches;
}

function getActivities() {
    return activities;
}

function addSkill(skill) {
    skill.id = skills.length + 1;
    skills.push(skill);
    updateSkillCount();
    return skill;
}

function removeSkill(skillId) {
    skills = skills.filter(s => s.id !== skillId);
    updateSkillCount();
    return true;
}

function updateSkillCount() {
    const skillCountElement = document.getElementById('skillCount');
    if (skillCountElement) {
        skillCountElement.textContent = skills.length;
    }
}

function getNotifications() {
    return notifications;
}

function setNotifications(value) {
    notifications = value;
    const badge = document.getElementById('notificationCount');
    if (badge) {
        badge.textContent = notifications;
    }
}

function clearNotifications() {
    notifications = 0;
    const badge = document.getElementById('notificationCount');
    if (badge) {
        badge.textContent = notifications;
    }
}

function getCurrentSection() {
    return currentSection;
}

function setCurrentSection(section) {
    currentSection = section;
}

function getIconForSkill(skillName) {
    const name = skillName.toLowerCase();
    if (name.includes('python')) return 'fab fa-python';
    if (name.includes('js') || name.includes('javascript')) return 'fab fa-js';
    if (name.includes('react')) return 'fab fa-react';
    if (name.includes('java')) return 'fab fa-java';
    if (name.includes('sql')) return 'fas fa-database';
    if (name.includes('ml') || name.includes('machine')) return 'fas fa-robot';
    if (name.includes('design')) return 'fas fa-paint-brush';
    return 'fas fa-code';
}

// Make functions globally available
window.getSkills = getSkills;
window.getMatches = getMatches;
window.getActivities = getActivities;
window.addSkill = addSkill;
window.removeSkill = removeSkill;
window.updateSkillCount = updateSkillCount;
window.getNotifications = getNotifications;
window.setNotifications = setNotifications;
window.clearNotifications = clearNotifications;
window.getCurrentSection = getCurrentSection;
window.setCurrentSection = setCurrentSection;
window.getIconForSkill = getIconForSkill;