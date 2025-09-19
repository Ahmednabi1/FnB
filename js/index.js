// Newsletter form submission
document.querySelector('.email-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    const button = this.querySelector('.subscribe-btn');
    const originalText = button.innerHTML;

    // Add loading state
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
    button.disabled = true;

    // Simulate subscription process
    setTimeout(() => {
        button.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
        button.style.background = '#10b981';

        setTimeout(() => {
            // alert(`Thank you! ${email} has been successfully subscribed to our newsletter.`);
            this.reset();
            button.innerHTML = originalText;
            button.style.background = '';
            button.disabled = false;
        }, 1500);
    }, 1000);
});

// Enhanced mobile menu animation
document.querySelector('.mobile-menu').addEventListener('click', function () {
    document.querySelector('.nav-links').classList.toggle('active');
    this.classList.toggle('active');

    // Animate hamburger lines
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

// Add to cart functionality
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function () {
        const productName = this.closest('.product-card').querySelector('h3').textContent;
        const productPrice = this.closest('.product-card').querySelector('.product-price').textContent;

        // Add loading state
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding...';
        this.disabled = true;

        // Simulate adding to cart
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-check"></i> Added!';
            this.style.background = '#10b981';

            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
                this.disabled = false;

                // Show success message
                // alert(`${productName} (${productPrice}) has been added to your cart!`);
            }, 1000);
        }, 800);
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

// Animate stats on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
                animateCounter(stat, target);
            });
        }
    });
}, observerOptions);

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    observer.observe(statsSection);
}

function animateCounter(element, target) {
    let count = 0;
    const suffix = element.textContent.replace(/[0-9]/g, '');
    const increment = target / 100;

    const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(count) + suffix;
        }
    }, 20);
}

