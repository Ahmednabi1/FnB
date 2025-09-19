
// Mobile menu toggle
document.querySelector('.mobile-menu').addEventListener('click', function () {
    document.querySelector('.nav-links').classList.toggle('active');
    this.classList.toggle('active');

    const spans = this.querySelectorAll('span');
    if (this.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
});

// Header scroll effect
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Animate stats on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                animateCounter(stat);
            });
        }
    });
}, observerOptions);

const statsSection = document.querySelector('.mission-section');
if (statsSection) {
    observer.observe(statsSection);
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            if (target === 95) element.textContent += '%';
            else if (target === 10000) element.textContent += '+';
            else if (target === 50) element.textContent += '+';
            else if (target === 500) element.textContent += '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Timeline animation
const timelineObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.3,
    rootMargin: '0px 0px -50px 0px'
});

// Observe timeline items
document.querySelectorAll('.timeline-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'all 0.6s ease-out';
    timelineObserver.observe(item);
});

// Team social buttons
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        const icon = this.querySelector('i');
        let platform = 'our team member';

        if (icon.classList.contains('fa-linkedin-in')) {
            platform = 'LinkedIn';
        } else if (icon.classList.contains('fa-twitter')) {
            platform = 'Twitter';
        } else if (icon.classList.contains('fa-instagram')) {
            platform = 'Instagram';
        } else if (icon.classList.contains('fa-github')) {
            platform = 'GitHub';
        } else if (icon.classList.contains('fa-envelope')) {
            platform = 'Email';
        }

        const teamMember = this.closest('.team-card').querySelector('h3').textContent;
        alert(`Connect with ${teamMember} on ${platform} - Feature coming soon!`);
    });
});

// CTA button interactions
document.querySelectorAll('.btn-white, .btn-outline').forEach(btn => {
    btn.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-3px) scale(1.02)';
    });

    btn.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(-3px)';
    });
});

// Value cards hover effect
document.querySelectorAll('.value-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(-10px)';
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Removed problematic parallax effect that was causing content overlap
// The hero section now uses standard background-attachment: fixed for better performance

// Add loading animation for page transitions
document.addEventListener('DOMContentLoaded', function () {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Easter egg - Konami code
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', function (e) {
    konamiCode.push(e.code);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }

    if (konamiCode.join('') === konamiSequence.join('')) {
        // Easter egg activation
        const confetti = document.createElement('div');
        confetti.innerHTML = '🎉 You found our secret! Enjoy 10% off your next order with code: ABOUTUS10 🎉';
        confetti.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: var(--gradient-food);
                    color: white;
                    padding: 2rem;
                    border-radius: 15px;
                    box-shadow: var(--shadow-heavy);
                    z-index: 10000;
                    font-size: 1.2rem;
                    text-align: center;
                    animation: pulse 0.5s ease-in-out;
                `;

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
            konamiCode = [];
        }, 5000);
    }
});
