/**
 * Alexander Wittstock Portfolio - Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollReveal();
    initSmoothScroll();
});

/**
 * Navigation - Add scrolled class and active states
 */
function initNavigation() {
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');

    // Handle scroll state
    function updateNavState() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Update active link based on scroll position
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateNavState, { passive: true });
    updateNavState();
}

/**
 * Scroll Reveal - Animate elements as they enter viewport
 */
function initScrollReveal() {
    const revealElements = [
        ...document.querySelectorAll('.section-header'),
        ...document.querySelectorAll('.about-text'),
        ...document.querySelectorAll('.highlight-card'),
        ...document.querySelectorAll('.timeline-item'),
        ...document.querySelectorAll('.rowing-image'),
        ...document.querySelectorAll('.rowing-content'),
        ...document.querySelectorAll('.rowing-achievement'),
        ...document.querySelectorAll('.skill-category'),
        ...document.querySelectorAll('.contact-card')
    ];

    // Add reveal class to all elements
    revealElements.forEach(el => el.classList.add('reveal'));

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
}

/**
 * Smooth Scroll - Handle anchor link clicks
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Add subtle parallax effect to hero waves
 */
window.addEventListener('scroll', () => {
    const waves = document.querySelectorAll('.wave');
    const scrolled = window.scrollY;
    
    waves.forEach((wave, index) => {
        const speed = 0.1 * (index + 1);
        wave.style.transform = `translateY(${scrolled * speed}px)`;
    });
}, { passive: true });

/**
 * Typing effect for hero subtitle (optional enhancement)
 */
function initTypingEffect() {
    const subtitle = document.querySelector('.hero-subtitle');
    if (!subtitle) return;
    
    const text = subtitle.textContent;
    subtitle.textContent = '';
    subtitle.style.opacity = '1';
    
    let i = 0;
    function type() {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    
    setTimeout(type, 1000);
}

// Console greeting
console.log('%c👋 Welcome to Alexander Wittstock\'s Portfolio', 'font-size: 16px; font-weight: bold; color: #f59e0b;');
console.log('%cBuilt with passion and attention to detail.', 'font-size: 12px; color: #94a3b8;');

