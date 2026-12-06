// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMobile = document.querySelector('.nav-mobile');
    const body = document.body;

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMobile.classList.toggle('active');
            body.style.overflow = navMobile.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile menu when clicking on a link
    const mobileLinks = document.querySelectorAll('.nav-menu-mobile a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMobile.classList.remove('active');
            body.style.overflow = '';
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'transparent';
            header.style.backdropFilter = 'none';
        }

        lastScroll = currentScroll;
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Portfolio filter functionality (for portfolio page)
    const filterButtons = document.querySelectorAll('.portfolio-filter button');
    const portfolioItems = document.querySelectorAll('.portfolio-masonry .portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Form submission handling
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            let isValid = true;
            const inputs = this.querySelectorAll('input, textarea');
            
            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ff4444';
                } else {
                    input.style.borderColor = '';
                }
            });

            if (isValid) {
                // Show success message (you would typically send this to a server)
                alert('Thank you for your message! We will get back to you soon.');
                this.reset();
            }
        });
    }

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.portfolio-item, .service-card, .testimonial-content');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add animation class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});

// Hero image carousel: pushes to the next hero image every 6 seconds
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.hero-carousel .hero-image');
    const dots = document.querySelectorAll('.hero-dot');
    if (slides.length < 2) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const interval = 6000;
    let current = 0;
    let timer = null;

    function show(index, forward) {
        const next = (index + slides.length) % slides.length;
        if (next === current) return;
        const outgoing = slides[current];
        const incoming = slides[next];

        // Place the incoming slide on the side it enters from, without animating
        incoming.classList.add('no-transition');
        incoming.classList.toggle('is-left', !forward);
        void incoming.offsetWidth; // apply the starting position before animating
        incoming.classList.remove('no-transition');

        // Push: outgoing leaves on the opposite side, incoming slides into view
        outgoing.classList.remove('is-active');
        outgoing.classList.toggle('is-left', forward);
        incoming.classList.remove('is-left');
        incoming.classList.add('is-active');

        dots[current] && dots[current].classList.remove('is-active');
        dots[current] && dots[current].removeAttribute('aria-current');
        current = next;
        dots[current] && dots[current].classList.add('is-active');
        dots[current] && dots[current].setAttribute('aria-current', 'true');
    }

    function start() {
        if (reduceMotion || timer) return;
        timer = setInterval(function() { show(current + 1, true); }, interval);
    }

    function stop() {
        clearInterval(timer);
        timer = null;
    }

    dots.forEach(function(dot, i) {
        dot.addEventListener('click', function() {
            show(i, i > current);
            stop();
            start();
        });
    });

    document.addEventListener('visibilitychange', function() {
        document.hidden ? stop() : start();
    });

    start();
});
