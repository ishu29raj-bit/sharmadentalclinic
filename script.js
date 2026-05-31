document.addEventListener('DOMContentLoaded', () => {
    // ==================== SCROLL ANIMATIONS ====================
    const animateElements = document.querySelectorAll('.animate-on-scroll, .animate-fade-up, .animate-fade-left, .animate-fade-right, .animate-scale');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => scrollObserver.observe(el));

    // ==================== BOOKING BUTTON SCROLL ====================
    const bookButtons = document.querySelectorAll('.book-appointment-btn');
    const appointmentSection = document.getElementById('appointment');
    
    bookButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (appointmentSection) {
                appointmentSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Add focus effect to the first input after scroll
                setTimeout(() => {
                    const firstInput = appointmentSection.querySelector('input, select');
                    if (firstInput) firstInput.focus();
                }, 800);
            }
        });
    });

    // ==================== DARK MODE TOGGLE ====================
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Create overlay element
    const modeOverlay = document.createElement('div');
    modeOverlay.className = 'mode-switch-overlay';
    body.appendChild(modeOverlay);
    
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            // Add transition class
            body.classList.add('mode-switching');
            modeOverlay.classList.remove('active');
            void modeOverlay.offsetWidth;
            modeOverlay.classList.add('active');
            
            // Toggle dark mode
            body.classList.toggle('dark-mode');
            const isDark = body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            
            // Remove transition class after animation
            setTimeout(() => {
                body.classList.remove('mode-switching');
            }, 500);
        });
    }

    // ==================== MOBILE NAVIGATION ====================
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavOverlay = document.getElementById('mobileNavOverlay');
    const mobileNavClose = document.getElementById('mobileNavClose');
    
    const openMobileNav = () => {
        if (mobileNav) mobileNav.classList.add('active');
        if (mobileToggle) mobileToggle.classList.add('active');
        if (mobileNavOverlay) {
            mobileNavOverlay.style.display = 'block';
            setTimeout(() => mobileNavOverlay.classList.add('active'), 10);
        }
        document.body.style.overflow = 'hidden';
    };
    
    const closeMobileNav = () => {
        if (mobileNav) mobileNav.classList.remove('active');
        if (mobileToggle) mobileToggle.classList.remove('active');
        if (mobileNavOverlay) {
            mobileNavOverlay.classList.remove('active');
            setTimeout(() => mobileNavOverlay.style.display = 'none', 300);
        }
        document.body.style.overflow = '';
    };
    
    if (mobileToggle) mobileToggle.addEventListener('click', () => {
        if (mobileNav && mobileNav.classList.contains('active')) {
            closeMobileNav();
        } else {
            openMobileNav();
        }
    });
    if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);
    if (mobileNavOverlay) mobileNavOverlay.addEventListener('click', closeMobileNav);

    // ==================== APPOINTMENT FORM ====================
    const appointmentForm = document.getElementById('appointment-form');
    const successMessage = document.getElementById('success-message');

    if (appointmentForm) {
        // Set minimum date to today
        const dateInput = document.getElementById('date');
        const appointmentDate = document.getElementById('appointment-date');
        
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }
        
        if (appointmentDate) {
            const today = new Date().toISOString().split('T')[0];
            appointmentDate.setAttribute('min', today);
        }

        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(appointmentForm);
            console.log('Form Submitted Successfully:');
            for (let [key, value] of formData.entries()) {
                console.log(`${key}: ${value}`);
            }

            appointmentForm.style.display = 'none';
            successMessage.style.display = 'block';
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }

    // ==================== APPOINTMENT TABS ====================
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const serviceType = btn.dataset.service;
            console.log('Selected service:', serviceType);
        });
    });

    // ==================== SMOOTH SCROLL ====================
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

    // ==================== NAVBAR SCROLL EFFECT ====================
    const navbar = document.querySelector('.navbar-luxury');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 30) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ==================== SERVICE CARD HOVER ====================
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // ==================== FLOATING CARDS ANIMATION ====================
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.5}s`;
    });

    // ==================== STATS COUNTER ANIMATION ====================
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element) => {
        const text = element.textContent;
        const hasPlus = text.includes('+');
        const hasK = text.includes('K');
        const hasSlash = text.includes('/');
        
        if (hasSlash) return;
        
        let targetNum;
        if (hasK) {
            targetNum = parseInt(text.replace('K+', ''));
        } else {
            targetNum = parseInt(text.replace('+', ''));
        }
        
        let current = 0;
        const increment = targetNum / 50;
        const duration = 2000;
        const stepTime = duration / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= targetNum) {
                current = targetNum;
                clearInterval(timer);
            }
            
            if (hasK) {
                element.textContent = Math.floor(current) + 'K+';
            } else {
                element.textContent = Math.floor(current) + '+';
            }
        }, stepTime);
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(num => animateCounter(num));
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ==================== FORM INPUT FOCUS EFFECTS ====================
    const formInputs = document.querySelectorAll('.form-input, .form-group-full input, .form-group-full select, .form-group-full textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
        });
    });
});
