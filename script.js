// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Dark mode toggle with localStorage and icon update
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Function to update button icon
function updateThemeIcon() {
    themeToggle.textContent = body.classList.contains('dark') ? '🌙' : '☀️';
}

// Check for saved theme and set initial icon
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark');
}
updateThemeIcon();

// Toggle event
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
    updateThemeIcon();
});

// Contact form (basic - logs to console; integrate with a service for real sending)
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    console.log('Form submitted:', Object.fromEntries(formData));
    alert('Message sent! (This is a demo.)');
});