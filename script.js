// ============================================
// PROFESSIONAL PORTFOLIO TEMPLATE
// Version: 1.0
// 
// CUSTOMIZATION GUIDE:
// - Update all placeholder text in HTML
// - Modify colors in styles.css CSS variables
// - Add your actual project links and content
// ============================================

/* ============================================
   NAVIGATION ACTIVE STATE
   Update active nav link on scroll
   ============================================ */

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateActiveNavLink() {
    let currentSection = '';

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === currentSection) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);
document.addEventListener('DOMContentLoaded', updateActiveNavLink);

/* ============================================
   PROJECT FILTERING
   Filter projects by category
   ============================================ */

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        // Update active button state
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        // Get filter category
        const filterCategory = button.getAttribute('data-filter');

        // Filter and animate projects
        projectCards.forEach((card) => {
            const cardCategory = card.getAttribute('data-category');

            if (filterCategory === 'all' || cardCategory === filterCategory) {
                card.classList.remove('hidden');
                // Trigger reflow to restart animation
                card.style.animation = 'none';
                void card.offsetWidth;
                card.style.animation = 'scaleIn 0.6s ease-out';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

/* ============================================
   MOBILE HAMBURGER MENU
   Toggle mobile navigation menu
   ============================================ */

const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when a navigation link is clicked
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

/* ============================================
   CONTACT FORM SUBMISSION
   Handle form submission with validation
   ============================================ */

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const nameInput = contactForm.querySelector('input[name="name"]');
        const emailInput = contactForm.querySelector('input[name="email"]');
        const messageInput = contactForm.querySelector('textarea[name="message"]');

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        // Validation
        if (!name || !email || !message) {
            showFormStatus('Please fill in all fields', 'error');
            return;
        }

        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormStatus('Please enter a valid email address', 'error');
            return;
        }

        // Success message
        showFormStatus('Message Sent! ✓', 'success');
        contactForm.reset();
    });
}

/* ============================================
   FORM STATUS DISPLAY
   Show success or error message
   ============================================ */

function showFormStatus(message, type) {
    const submitBtn = contactForm.querySelector('.submit-button');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = message;
    submitBtn.style.backgroundColor = type === 'success' ? 'var(--accent-color)' : '#e74c3c';

    // Restore button after 3 seconds
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.backgroundColor = 'var(--highlight-color)';
    }, 3000);
}

/* ============================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   Smooth scroll behavior for navigation
   ============================================ */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    });
});

/* ============================================
   INTERSECTION OBSERVER FOR ANIMATIONS
   Animate elements as they come into view
   ============================================ */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe project cards and other elements for animation
document.querySelectorAll('.project-card, .about-content, .skill-category, .testimonial-card').forEach((element) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease-out';
    observer.observe(element);
});

/* ============================================
   PARALLAX EFFECT ON HERO
   Mouse movement parallax on hero section
   ============================================ */

const heroDecoration = document.querySelector('.hero-decoration');

if (heroDecoration) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 20;
        const y = (e.clientY / window.innerHeight) * 20;

        heroDecoration.style.transform = `translate(${x}px, ${y}px)`;
    });
}

/* ============================================
   ACCESSIBILITY & KEYBOARD NAVIGATION
   Keyboard support and accessibility features
   ============================================ */

document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape
    if (e.key === 'Escape' && navLinksContainer) {
        navLinksContainer.classList.remove('active');
        if (hamburger) hamburger.classList.remove('active');
    }

    // Enter key support for filter buttons
    if (e.key === 'Enter' && e.target.classList.contains('filter-btn')) {
        e.target.click();
    }
});

/* ============================================
   LAZY LOAD IMAGES
   Performance optimization for images
   ============================================ */

const projectImages = document.querySelectorAll('.project-image');

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            imageObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

projectImages.forEach((image) => {
    image.style.opacity = '0';
    image.style.transition = 'opacity 0.6s ease-out';
    imageObserver.observe(image);
});

/* ============================================
   PAGE LOAD ANIMATION
   Triggers when page fully loads
   ============================================ */

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

/* ============================================
   HELPER FUNCTION: Debounce
   Useful for optimizing scroll and resize events
   ============================================ */

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll events with debounce
const optimizedScroll = debounce(() => {
    updateActiveNavLink();
}, 100);

window.addEventListener('scroll', optimizedScroll);
