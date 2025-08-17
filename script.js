// Show Login Page
function showLoginPage() {
    document.querySelector('.welcome-section').classList.add('hidden');
    document.getElementById('login-form').classList.remove('hidden');
}

// Show Signup Page
function showSignupPage() {
    document.querySelector('.welcome-section').classList.add('hidden');
    document.getElementById('signup-form').classList.remove('hidden');
}

// Go Back to Welcome Page
function goBack() {
    document.querySelector('.welcome-section').classList.remove('hidden');
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('signup-form').classList.add('hidden');
}
    // Stop Notification Vibration on Click
    function stopVibration() {
        const notificationIcon = document.querySelector('.notification-icon');
        notificationIcon.style.animation = 'none';
        setTimeout(() => {
            notificationIcon.style.animation = '';
        }, 100);
    }

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open'); // Toggle the "open" class
}
