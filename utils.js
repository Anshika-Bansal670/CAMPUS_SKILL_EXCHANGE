// Utility Functions Module - Helper functions

// Toast Notification
function showToast(type, title, message) {
    const toast = document.getElementById('toast');
    const icon = document.getElementById('toastIcon');
    const toastTitle = document.getElementById('toastTitle');
    const toastMessage = document.getElementById('toastMessage');
    
    toast.className = 'toast show ' + type;
    
    let iconClass = 'fas ';
    if (type === 'success') iconClass += 'fa-check-circle';
    else if (type === 'error') iconClass += 'fa-exclamation-circle';
    else iconClass += 'fa-info-circle';
    
    icon.className = iconClass;
    toastTitle.textContent = title;
    toastMessage.textContent = message;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Navigation Helpers
function updateActiveNav(section) {
    setCurrentSection(section);
    
    // Update nav links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    const navElement = document.getElementById(`nav-${section}`);
    if (navElement) navElement.classList.add('active');
    
    // Update sidebar menu
    document.querySelectorAll('.sidebar-menu a').forEach(link => {
        link.classList.remove('active');
    });
    const menuElement = document.getElementById(`menu-dashboard`);
    if (menuElement) menuElement.classList.add('active');
}

function updateActiveMenu(menu) {
    document.querySelectorAll('.sidebar-menu a').forEach(link => {
        link.classList.remove('active');
    });
    const menuElement = document.getElementById(`menu-${menu}`);
    if (menuElement) menuElement.classList.add('active');
}

// Modal Functions
function openSkillModal() {
    document.getElementById('skillModal').classList.add('active');
}

function closeSkillModal() {
    document.getElementById('skillModal').classList.remove('active');
    const form = document.getElementById('skillForm');
    if (form) form.reset();
}

function openMessageModal(recipient) {
    document.getElementById('messageRecipient').value = recipient;
    document.getElementById('messageModal').classList.add('active');
}

function closeMessageModal() {
    document.getElementById('messageModal').classList.remove('active');
    const form = document.getElementById('messageForm');
    if (form) form.reset();
}

function openSessionModal(title, partner) {
    document.getElementById('sessionTitle').value = title || '';
    document.getElementById('sessionPartner').value = partner || '';
    document.getElementById('sessionModal').classList.add('active');
}

function closeSessionModal() {
    document.getElementById('sessionModal').classList.remove('active');
    const form = document.getElementById('sessionForm');
    if (form) form.reset();
}

// Profile Functions
function showProfile() {
    document.getElementById('profilePage').classList.add('active');
}

function closeProfile() {
    document.getElementById('profilePage').classList.remove('active');
}

// Date/Time Helpers
function getCurrentDate() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

function formatTime(time) {
    return time;
}

// Validation Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateSkillName(name) {
    return name && name.trim().length > 0;
}

// Make functions globally available
window.showToast = showToast;
window.updateActiveNav = updateActiveNav;
window.updateActiveMenu = updateActiveMenu;
window.openSkillModal = openSkillModal;
window.closeSkillModal = closeSkillModal;
window.openMessageModal = openMessageModal;
window.closeMessageModal = closeMessageModal;
window.openSessionModal = openSessionModal;
window.closeSessionModal = closeSessionModal;
window.showProfile = showProfile;
window.closeProfile = closeProfile;
window.getCurrentDate = getCurrentDate;
window.formatTime = formatTime;
window.validateEmail = validateEmail;
window.validateSkillName = validateSkillName;