// Main JavaScript for RankSurge Local Landing Page

// Error handling wrapper
function safeExecute(fn, context = 'Unknown') {
    try {
        return fn();
    } catch (error) {
        console.error(`Error in ${context}:`, error);
        // Could send to error tracking service here
        return null;
    }
}

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Debounce function for performance
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    safeExecute(() => initializeNavigation(), 'Navigation');
    safeExecute(() => initializeScrollAnimations(), 'Scroll Animations');
    safeExecute(() => initializeTestimonialCarousel(), 'Testimonial Carousel');
    safeExecute(() => initializePricingCalculator(), 'Pricing Calculator');
    safeExecute(() => initializeFormValidation(), 'Form Validation');
    safeExecute(() => initializeSmoothScrolling(), 'Smooth Scrolling');
    safeExecute(() => initializeIntersectionObserver(), 'Intersection Observer');
    safeExecute(() => initializeMobileStickyCtA(), 'Mobile Sticky CTA');
    safeExecute(() => initializeCTAHandlers(), 'CTA Handlers');
    safeExecute(() => initializeKeyboardNavigation(), 'Keyboard Navigation');
});

// Navigation functionality
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    // Mobile menu toggle with accessibility
    hamburger.addEventListener('click', function() {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        const newState = !isExpanded;

        hamburger.setAttribute('aria-expanded', newState);
        navMenu.classList.toggle('active', newState);
        document.body.style.overflow = newState ? 'hidden' : 'auto';

        // Focus management
        if (newState) {
            navMenu.querySelector('.nav-link')?.focus();
        } else {
            hamburger.focus();
        }
    });

    // Close mobile menu when clicking on a link
    navMenu.addEventListener('click', function(e) {
        if (e.target.classList.contains('nav-link')) {
            hamburger.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Navbar scroll effect with throttling
    let lastScrollY = window.scrollY;
    const handleScroll = throttle(function() {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }

        // Hide/show navbar on scroll (only if user prefers motion)
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
        }

        lastScrollY = currentScrollY;
    }, 16); // ~60fps

    window.addEventListener('scroll', handleScroll, { passive: true });
}

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll animations using Intersection Observer
function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Elements to animate
    const animatedElements = document.querySelectorAll(`
        .pain-point,
        .process-step,
        .feature,
        .pricing-card,
        .hero-stats .stat
    `);

    animatedElements.forEach((el, index) => {
        // Add appropriate animation class based on element type
        if (el.classList.contains('pain-point') || el.classList.contains('feature')) {
            el.classList.add('fade-in');
        } else if (el.classList.contains('process-step')) {
            if (index % 2 === 0) {
                el.classList.add('slide-in-left');
            } else {
                el.classList.add('slide-in-right');
            }
        } else {
            el.classList.add('fade-in');
        }

        // Add stagger delay
        el.style.transitionDelay = `${index * 0.1}s`;

        observer.observe(el);
    });
}

// Initialize scroll animations
function initializeScrollAnimations() {
    // Counter animation for hero stats
    const stats = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const animateCounters = () => {
        if (hasAnimated) return;

        stats.forEach(stat => {
            const target = parseInt(stat.textContent.replace(/[^\d]/g, ''));
            const increment = target / 50;
            let current = 0;

            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    if (stat.textContent.includes('%')) {
                        stat.textContent = Math.floor(current) + '%';
                    } else if (stat.textContent.includes('$')) {
                        stat.textContent = '$' + Math.floor(current / 100) / 10 + 'M';
                    } else if (stat.textContent.includes(',')) {
                        stat.textContent = Math.floor(current).toLocaleString();
                    } else {
                        stat.textContent = Math.floor(current);
                    }
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = stat.textContent; // Restore original format
                }
            };

            updateCounter();
        });

        hasAnimated = true;
    };

    // Trigger counter animation when hero section is visible
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(animateCounters, 500);
            }
        });
    }, { threshold: 0.3 });

    const heroSection = document.getElementById('hero');
    if (heroSection) {
        heroObserver.observe(heroSection);
    }
}

// Testimonial carousel functionality
function initializeTestimonialCarousel() {
    const testimonials = document.querySelectorAll('.testimonial');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    let currentSlide = 0;
    let autoSlideInterval;

    function showSlide(index) {
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });

        // Remove active from all indicators and update aria-pressed
        indicators.forEach((indicator, i) => {
            indicator.classList.remove('active');
            indicator.setAttribute('aria-pressed', 'false');
        });

        // Show current testimonial and indicator
        if (testimonials[index] && indicators[index]) {
            testimonials[index].classList.add('active');
            indicators[index].classList.add('active');
            indicators[index].setAttribute('aria-pressed', 'true');

            // Announce change to screen readers
            const announcement = `Testimonial ${index + 1} of ${testimonials.length} is now active`;
            announceToScreenReader(announcement);
        }
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
        showSlide(currentSlide);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }

    // Indicator clicks with accessibility
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            stopAutoSlide();
            startAutoSlide();
        });

        // Keyboard support for indicators
        indicator.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                indicator.click();
            }
        });
    });

    // Pause on hover
    const carousel = document.getElementById('testimonials-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoSlide);
        carousel.addEventListener('mouseleave', startAutoSlide);
    }

    // Initialize
    showSlide(0);
    startAutoSlide();
}

// Dynamic pricing calculator
function initializePricingCalculator() {
    const clientSlider = document.getElementById('client-slider');
    const clientCount = document.getElementById('client-count');
    const timeSaved = document.getElementById('time-saved');
    const costSavings = document.getElementById('cost-savings');
    const additionalRevenue = document.getElementById('additional-revenue');

    if (!clientSlider) return;

    function calculateROI(clients) {
        const hoursPerClientPerMonth = 40;
        const hourlyRate = 30;
        const additionalRevenuePerClient = 2000;

        const totalTimeSaved = clients * hoursPerClientPerMonth;
        const totalCostSavings = totalTimeSaved * hourlyRate;
        const totalAdditionalRevenue = clients * additionalRevenuePerClient;

        return {
            timeSaved: totalTimeSaved,
            costSavings: totalCostSavings,
            additionalRevenue: totalAdditionalRevenue
        };
    }

    function updateCalculator() {
        const clients = parseInt(clientSlider.value);
        const roi = calculateROI(clients);

        // Update display with smooth animation
        animateValue(clientCount, parseInt(clientCount.textContent) || 0, clients, 300);
        animateValue(timeSaved, parseInt(timeSaved.textContent.replace(/[^\d]/g, '')) || 0, roi.timeSaved, 500, ' hours');
        animateValue(costSavings, parseInt(costSavings.textContent.replace(/[^\d]/g, '')) || 0, roi.costSavings, 500, '$', ',');
        animateValue(additionalRevenue, parseInt(additionalRevenue.textContent.replace(/[^\d]/g, '')) || 0, roi.additionalRevenue, 500, '$', ',');
    }

    function animateValue(element, start, end, duration, suffix = '', format = '') {
        const startTime = performance.now();
        const change = end - start;

        function updateValue(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3); // Ease out cubic
            const current = Math.round(start + (change * easeOut));

            let displayValue = current;
            if (format === ',') {
                displayValue = current.toLocaleString();
            }

            element.textContent = displayValue + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateValue);
            }
        }

        requestAnimationFrame(updateValue);
    }

    // Event listener
    clientSlider.addEventListener('input', updateCalculator);

    // Initialize
    updateCalculator();
}

// Form validation
function initializeFormValidation() {
    const demoForm = document.getElementById('demo-form');
    if (!demoForm) return;

    const fields = {
        name: {
            element: document.getElementById('name'),
            errorElement: document.getElementById('name-error'),
            validators: [
                { test: (value) => value.trim().length > 0, message: 'Name is required' },
                { test: (value) => value.trim().length >= 2, message: 'Name must be at least 2 characters' }
            ]
        },
        email: {
            element: document.getElementById('email'),
            errorElement: document.getElementById('email-error'),
            validators: [
                { test: (value) => value.trim().length > 0, message: 'Email is required' },
                { test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), message: 'Please enter a valid email address' }
            ]
        },
        agency: {
            element: document.getElementById('agency'),
            errorElement: document.getElementById('agency-error'),
            validators: [
                { test: (value) => value.trim().length > 0, message: 'Agency name is required' }
            ]
        },
        clients: {
            element: document.getElementById('clients'),
            errorElement: document.getElementById('clients-error'),
            validators: [
                { test: (value) => value !== '', message: 'Please select the number of clients' }
            ]
        }
    };

    function validateField(fieldName) {
        const field = fields[fieldName];
        const value = field.element.value;
        let isValid = true;

        // Clear previous error
        field.errorElement.textContent = '';
        field.element.style.borderColor = '';

        // Run validators
        for (const validator of field.validators) {
            if (!validator.test(value)) {
                field.errorElement.textContent = validator.message;
                field.element.style.borderColor = 'var(--danger-color)';
                isValid = false;
                break;
            }
        }

        if (isValid) {
            field.element.style.borderColor = 'var(--success-color)';
        }

        return isValid;
    }

    function validateForm() {
        let isValid = true;
        for (const fieldName in fields) {
            if (!validateField(fieldName)) {
                isValid = false;
            }
        }
        return isValid;
    }

    // Real-time validation
    Object.keys(fields).forEach(fieldName => {
        fields[fieldName].element.addEventListener('blur', () => validateField(fieldName));
        fields[fieldName].element.addEventListener('input', () => {
            if (fields[fieldName].errorElement.textContent) {
                validateField(fieldName);
            }
        });
    });

    // Form submission
    demoForm.addEventListener('submit', function(e) {
        e.preventDefault();

        if (validateForm()) {
            // Show loading state
            const submitBtn = demoForm.querySelector('button[type="submit"]');
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            submitBtn.setAttribute('aria-busy', 'true');

            // Add loading overlay to form
            demoForm.style.position = 'relative';
            demoForm.classList.add('form-loading');

            // Simulate API call with proper error handling
            const submitPromise = new Promise((resolve, reject) => {
                setTimeout(() => {
                    // Simulate random success/failure for demo
                    Math.random() > 0.1 ? resolve() : reject(new Error('Network error'));
                }, 1500);
            });

            submitPromise
                .then(() => {
                    // Success state
                    submitBtn.classList.remove('loading');
                    submitBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Demo Booked!';
                    submitBtn.style.backgroundColor = 'var(--success-color)';
                    submitBtn.setAttribute('aria-busy', 'false');

                    // Show success message
                    showNotification('Demo booked successfully! Check your email for details.', 'success');

                    // Track successful form submission
                    trackEvent('demo_form_success', {
                        form_type: 'demo_request',
                        client_count: document.getElementById('clients').value
                    });

                    // Reset form after delay
                    setTimeout(() => {
                        demoForm.reset();
                        submitBtn.innerHTML = '<i class="fas fa-calendar" aria-hidden="true"></i><span class="btn-text">Book My Free Demo</span><span class="btn-loading" aria-hidden="true">Booking Demo...</span>';
                        submitBtn.disabled = false;
                        submitBtn.style.backgroundColor = '';
                        demoForm.classList.remove('form-loading');

                        // Clear field styles
                        Object.keys(fields).forEach(fieldName => {
                            fields[fieldName].element.style.borderColor = '';
                        });
                    }, 2000);
                })
                .catch((error) => {
                    // Error state
                    console.error('Form submission error:', error);
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                    submitBtn.setAttribute('aria-busy', 'false');
                    demoForm.classList.remove('form-loading');

                    showNotification('Sorry, there was an error booking your demo. Please try again.', 'error');

                    // Track form error
                    trackEvent('demo_form_error', {
                        error_message: error.message
                    });
                });
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        backgroundColor: type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--danger-color)' : 'var(--primary-color)',
        color: 'white',
        padding: 'var(--spacing-md) var(--spacing-lg)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-lg)',
        zIndex: '10000',
        transform: 'translateX(400px)',
        transition: 'transform 0.3s ease-in-out',
        maxWidth: '400px'
    });

    // Notification content styles
    const content = notification.querySelector('.notification-content');
    Object.assign(content.style, {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-md)'
    });

    // Close button styles
    const closeBtn = notification.querySelector('.notification-close');
    Object.assign(closeBtn.style, {
        background: 'none',
        border: 'none',
        color: 'white',
        fontSize: '1.2rem',
        cursor: 'pointer',
        marginLeft: 'auto'
    });

    // Add to DOM
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove after 5 seconds
    const autoRemove = setTimeout(() => {
        removeNotification(notification);
    }, 5000);

    // Close button functionality
    closeBtn.addEventListener('click', () => {
        clearTimeout(autoRemove);
        removeNotification(notification);
    });

    function removeNotification(element) {
        element.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
            }
        }, 300);
    }
}

// CTA button handlers
function initializeCTAHandlers() {
    const ctaButtons = document.querySelectorAll('#hero-cta, #final-cta, .pricing-card .btn');
    const demoButtons = document.querySelectorAll('#final-demo');

    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Scroll to demo form
            const demoSection = document.getElementById('demo');
            if (demoSection) {
                const offsetTop = demoSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Focus on first form field after scroll
                setTimeout(() => {
                    const nameField = document.getElementById('name');
                    if (nameField) {
                        nameField.focus();
                    }
                }, 800);
            }
        });
    });

    demoButtons.forEach(button => {
        button.addEventListener('click', function() {
            // This would typically open a video modal or redirect to a demo video
            showNotification('Demo video would open here. This is a placeholder.', 'info');
        });
    });
}

// Mobile Sticky CTA
function initializeMobileStickyCtA() {
    // Create mobile sticky CTA
    const stickyCtA = document.createElement('div');
    stickyCtA.className = 'mobile-sticky-cta';
    stickyCtA.innerHTML = `
        <button class="btn">
            <i class="fas fa-rocket" aria-hidden="true"></i>
            Get Free Demo
        </button>
    `;

    document.body.appendChild(stickyCtA);

    // Show/hide based on scroll position
    let isVisible = false;
    const toggleStickyCtA = throttle(() => {
        const heroSection = document.getElementById('hero');
        const demoSection = document.getElementById('demo');

        if (heroSection && demoSection) {
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
            const demoTop = demoSection.offsetTop;
            const scrollY = window.scrollY;

            const shouldShow = scrollY > heroBottom && scrollY < demoTop - 100;

            if (shouldShow && !isVisible) {
                stickyCtA.classList.add('visible');
                isVisible = true;
            } else if (!shouldShow && isVisible) {
                stickyCtA.classList.remove('visible');
                isVisible = false;
            }
        }
    }, 100);

    window.addEventListener('scroll', toggleStickyCtA, { passive: true });

    // Add click handler
    stickyCtA.querySelector('.btn').addEventListener('click', () => {
        const demoSection = document.getElementById('demo');
        if (demoSection) {
            demoSection.scrollIntoView({ behavior: 'smooth' });
            trackEvent('mobile_sticky_cta_click');
        }
    });
}

// Screen reader announcements
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;

    document.body.appendChild(announcement);

    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Performance optimization: Lazy load images with error handling
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;

                    // Add loading placeholder
                    img.style.background = 'var(--bg-secondary)';

                    // Handle image load success and errors
                    img.onload = () => {
                        img.classList.remove('lazy');
                        img.style.background = '';
                    };

                    img.onerror = () => {
                        console.warn('Failed to load image:', img.dataset.src);
                        img.alt = 'Image failed to load';
                        img.style.background = 'var(--bg-secondary)';
                    };

                    img.src = img.dataset.src;
                    observer.unobserve(img);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px'
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        document.querySelectorAll('img[data-src]').forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', () => {
    safeExecute(() => initializeLazyLoading(), 'Lazy Loading');
});

// Enhanced keyboard navigation support
function initializeKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Escape key closes mobile menu
        if (e.key === 'Escape') {
            const navMenu = document.getElementById('nav-menu');
            const hamburger = document.getElementById('hamburger');
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = 'auto';
                hamburger.focus();
            }
        }

        // Arrow keys for testimonial navigation
        if (document.activeElement.closest('.testimonials')) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                const prevBtn = document.getElementById('prev-testimonial');
                if (prevBtn) prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                const nextBtn = document.getElementById('next-testimonial');
                if (nextBtn) nextBtn.click();
            }
        }

        // Tab trapping in mobile menu
        if (e.key === 'Tab') {
            const navMenu = document.getElementById('nav-menu');
            if (navMenu && navMenu.classList.contains('active')) {
                const focusableElements = navMenu.querySelectorAll('a, button');
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];

                if (e.shiftKey && document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    });
}

// Analytics and tracking (placeholder)
function trackEvent(eventName, properties = {}) {
    // This would integrate with your analytics platform
    console.log('Track Event:', eventName, properties);

    // Example: Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }

    // Example: Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, properties);
    }
}

// Track important user interactions
document.addEventListener('DOMContentLoaded', function() {
    // Track CTA clicks
    document.querySelectorAll('.btn-primary').forEach(button => {
        button.addEventListener('click', function() {
            trackEvent('cta_click', {
                button_text: this.textContent.trim(),
                page_section: this.closest('section')?.id || 'unknown'
            });
        });
    });

    // Track form submissions
    const demoForm = document.getElementById('demo-form');
    if (demoForm) {
        demoForm.addEventListener('submit', function() {
            trackEvent('form_submit', {
                form_type: 'demo_request'
            });
        });
    }

    // Track scroll depth with throttling
    let maxScrollDepth = 0;
    const trackScrollDepth = throttle(() => {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollPercent > maxScrollDepth && scrollPercent <= 100) {
            maxScrollDepth = scrollPercent;
            if (maxScrollDepth % 25 === 0) { // Track at 25%, 50%, 75%, 100%
                trackEvent('scroll_depth', {
                    depth_percent: maxScrollDepth
                });
            }
        }
    }, 1000); // Throttle to once per second

    window.addEventListener('scroll', trackScrollDepth, { passive: true });
});

// Enhanced error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);

    // Track error for analytics
    trackEvent('javascript_error', {
        error_message: e.message,
        filename: e.filename,
        line_number: e.lineno,
        user_agent: navigator.userAgent
    });

    // Show user-friendly error message for critical failures
    if (e.error && e.error.toString().includes('network')) {
        showNotification('Connection issue detected. Please check your internet connection.', 'error');
    }
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled Promise Rejection:', e.reason);

    trackEvent('promise_rejection', {
        reason: e.reason?.toString() || 'Unknown',
        user_agent: navigator.userAgent
    });
});

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment if you want to add PWA capabilities
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}