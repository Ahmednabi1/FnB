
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

// Contact form handling
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);

    // Validate required fields
    if (!validateForm(data)) {
        return;
    }

    // Show loading state
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Show success message
        showSuccessMessage();

        // Reset form
        this.reset();

        // Remove validation classes
        const inputs = this.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.classList.remove('error', 'success');
        });

        console.log('Form submitted:', data);
    }, 2000);
});

// Form validation
function validateForm(data) {
    let isValid = true;
    const form = document.getElementById('contactForm');

    // Required fields
    const requiredFields = ['firstName', 'lastName', 'email', 'subject', 'message'];

    requiredFields.forEach(field => {
        const input = form.querySelector(`[name="${field}"]`);
        const value = data[field];

        if (!value || value.trim() === '') {
            showFieldError(input, `${getFieldLabel(field)} is required`);
            isValid = false;
        } else {
            showFieldSuccess(input);
        }
    });

    // Email validation
    if (data.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const emailInput = form.querySelector('[name="email"]');

        if (!emailRegex.test(data.email)) {
            showFieldError(emailInput, 'Please enter a valid email address');
            isValid = false;
        } else {
            showFieldSuccess(emailInput);
        }
    }

    // Phone validation (if provided)
    if (data.phone) {
        const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
        const phoneInput = form.querySelector('[name="phone"]');

        if (!phoneRegex.test(data.phone)) {
            showFieldError(phoneInput, 'Please enter a valid phone number');
            isValid = false;
        } else {
            showFieldSuccess(phoneInput);
        }
    }

    return isValid;
}

function getFieldLabel(fieldName) {
    const labels = {
        firstName: 'First Name',
        lastName: 'Last Name',
        email: 'Email Address',
        subject: 'Subject',
        message: 'Message'
    };
    return labels[fieldName] || fieldName;
}

function showFieldError(input, message) {
    input.style.borderColor = '#ef4444';
    input.classList.add('error');

    // Remove existing error message
    const existingError = input.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = 'color: #ef4444; font-size: 0.85rem; margin-top: 0.5rem;';
    errorDiv.textContent = message;
    input.parentNode.appendChild(errorDiv);
}

function showFieldSuccess(input) {
    input.style.borderColor = '#10b981';
    input.classList.remove('error');
    input.classList.add('success');

    // Remove error message
    const existingError = input.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
}

// Success message functions
function showSuccessMessage() {
    document.getElementById('overlay').classList.add('show');
    document.getElementById('successMessage').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeSuccessMessage() {
    document.getElementById('overlay').classList.remove('show');
    document.getElementById('successMessage').classList.remove('show');
    document.body.style.overflow = '';
}

// Close success message when clicking overlay
document.getElementById('overlay').addEventListener('click', closeSuccessMessage);

// FAQ accordion functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function () {
        const faqItem = this.closest('.faq-item');
        const isActive = faqItem.classList.contains('active');

        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });

        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Real-time form validation
document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea').forEach(input => {
    input.addEventListener('blur', function () {
        const value = this.value.trim();
        const name = this.name;

        // Skip validation for optional phone field
        if (name === 'phone' && !value) {
            return;
        }

        if (this.required && !value) {
            showFieldError(this, `${getFieldLabel(name)} is required`);
        } else if (name === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError(this, 'Please enter a valid email address');
            } else {
                showFieldSuccess(this);
            }
        } else if (name === 'phone' && value) {
            const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
            if (!phoneRegex.test(value)) {
                showFieldError(this, 'Please enter a valid phone number');
            } else {
                showFieldSuccess(this);
            }
        } else if (value) {
            showFieldSuccess(this);
        }
    });
});

// Form reset functionality
document.querySelector('.reset-btn').addEventListener('click', function () {
    setTimeout(() => {
        // Remove all validation classes and messages
        const inputs = document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea');
        inputs.forEach(input => {
            input.style.borderColor = '';
            input.classList.remove('error', 'success');

            const errorMessage = input.parentNode.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.remove();
            }
        });
    }, 100);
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

// Contact card interactions
document.querySelectorAll('.contact-card a[href^="tel:"], .contact-card a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function (e) {
        // Allow default behavior for tel: and mailto: links
        const href = this.getAttribute('href');
        if (href.startsWith('tel:') || href.startsWith('mailto:')) {
            return true;
        }

        // For other links, show notification
        e.preventDefault();
        alert('This feature would integrate with your default phone or email application.');
    });
});

// Add loading animation for page transitions
document.addEventListener('DOMContentLoaded', function () {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Auto-resize textarea
document.getElementById('message').addEventListener('input', function () {
    this.style.height = 'auto';
    this.style.height = Math.max(120, this.scrollHeight) + 'px';
});

// Character count for message field
const messageField = document.getElementById('message');
const maxLength = 1000;

// Add character counter
const charCounter = document.createElement('div');
charCounter.style.cssText = 'text-align: right; font-size: 0.85rem; color: #6b7280; margin-top: 0.5rem;';
charCounter.textContent = `0 / ${maxLength}`;
messageField.parentNode.appendChild(charCounter);

messageField.addEventListener('input', function () {
    const length = this.value.length;
    charCounter.textContent = `${length} / ${maxLength}`;

    if (length > maxLength * 0.9) {
        charCounter.style.color = '#ef4444';
    } else if (length > maxLength * 0.7) {
        charCounter.style.color = '#f59e0b';
    } else {
        charCounter.style.color = '#6b7280';
    }

    if (length > maxLength) {
        this.value = this.value.substring(0, maxLength);
        charCounter.textContent = `${maxLength} / ${maxLength}`;
    }
});

// Map functionality
function openInMaps() {
    const address = "123 Gourmet Street, Food District, FD 12345";
    const encodedAddress = encodeURIComponent(address);

    // Detect device and open appropriate maps app
    if (/Android/i.test(navigator.userAgent)) {
        window.open(`https://maps.google.com/maps?q=${encodedAddress}`, '_blank');
    } else if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        window.open(`https://maps.apple.com/?q=${encodedAddress}`, '_blank');
    } else {
        window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
    }
}

function getDirections() {
    const address = "123 Gourmet Street, Food District, FD 12345";
    const encodedAddress = encodeURIComponent(address);

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function (position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                window.open(`https://www.google.com/maps/dir/${lat},${lng}/${encodedAddress}`, '_blank');
            },
            function () {
                // If location access is denied, open directions without current location
                window.open(`https://www.google.com/maps/dir//${encodedAddress}`, '_blank');
            }
        );
    } else {
        window.open(`https://www.google.com/maps/dir//${encodedAddress}`, '_blank');
    }
}

function shareLocation() {
    const address = "F&B Deluxe Store - 123 Gourmet Street, Food District, FD 12345";
    const url = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("123 Gourmet Street, Food District, FD 12345");

    if (navigator.share) {
        navigator.share({
            title: 'F&B Deluxe Store Location',
            text: address,
            url: url
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        const textArea = document.createElement('textarea');
        textArea.value = `${address}\n${url}`;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);

        // Show feedback
        const btn = event.target.closest('.map-btn');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
            btn.innerHTML = originalHTML;
        }, 1500);

        alert('Location details copied to clipboard!');
    }
}
document.querySelectorAll('.contact-card, .location-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-5px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(-5px)';
    });
});

// Form accessibility improvements
document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea').forEach(input => {
    input.addEventListener('keydown', function (e) {
        // Clear validation styling when user starts typing
        if (this.classList.contains('error')) {
            this.style.borderColor = '';
            this.classList.remove('error');

            const errorMessage = this.parentNode.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.remove();
            }
        }
    });
});
