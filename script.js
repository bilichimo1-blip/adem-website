/* =========================================
   1. THEME TOGGLE LOGIC
   ========================================= */
const themeBtn = document.getElementById('themeToggle');
const body = document.body;
const icon = themeBtn.querySelector('i');

// Check Local Storage
const savedTheme = localStorage.getItem('adem-theme');
if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

themeBtn.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('adem-theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

/* =========================================
   2. SCROLL ANIMATIONS (Intersection Observer)
   ========================================= */
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px" // Trigger slightly before element enters
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

/* =========================================
   3. 3D TILT EFFECT FOR CARDS
   ========================================= */
const cards = document.querySelectorAll('.tilt-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Calculate rotation based on cursor position relative to center
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Limit rotation to small angles for subtlety
        const rotateX = ((y - centerY) / centerY) * -5; 
        const rotateY = ((x - centerX) / centerX) * 5;

        // Apply transform with preserve-3d
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    // Reset on mouse leave
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

/* =========================================
   4. SMOOTH SCROLL
   ========================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

/* =========================================
   5. DYNAMIC SOCIAL COLORS (For Glow Effect)
   ========================================= */
document.querySelectorAll('.social-card').forEach(card => {
    // Determine brand color based on class
    let color = '#ffffff';
    if (card.classList.contains('tiktok')) color = '#00f2ea';
    if (card.classList.contains('instagram')) color = '#E1306C';
    if (card.classList.contains('discord')) color = '#5865F2';
    
    card.style.setProperty('--brand-color', color);
});