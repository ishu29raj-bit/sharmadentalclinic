document.addEventListener('DOMContentLoaded', () => {
    // Appointment Form Handling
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

            // Get form data
            const formData = new FormData(appointmentForm);
            console.log('Form Submitted Successfully:');
            for (let [key, value] of formData.entries()) {
                console.log(`${key}: ${value}`);
            }

            // Hide the form
            appointmentForm.style.display = 'none';

            // Show the success message
            successMessage.style.display = 'block';

            // Scroll to the message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }

    // Appointment Tabs Functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Get service type
            const serviceType = btn.dataset.service;
            console.log('Selected service:', serviceType);
        });
    });

    // Smooth Scroll for Navigation Links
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

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            } else {
                navbar.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)';
            }
        });
    }

    // Service Card Hover Animation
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

    // Floating Cards Animation
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.5}s`;
    });

    // Stats Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element) => {
        const text = element.textContent;
        const hasPlus = text.includes('+');
        const hasK = text.includes('K');
        const hasSlash = text.includes('/');
        
        if (hasSlash) return; // Skip "24/7"
        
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

    // Intersection Observer for Stats Animation
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(num => animateCounter(num));
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // Form Input Focus Effects
    const formInputs = document.querySelectorAll('.form-input, .form-group-full input, .form-group-full select, .form-group-full textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
        });
    });

    // Mobile Navigation Toggle (if needed)
    const createMobileNav = () => {
        const navContainer = document.querySelector('.nav-container');
        const navLinks = document.querySelector('.nav-links');
        
        if (window.innerWidth <= 768 && navLinks) {
            if (!document.querySelector('.mobile-toggle')) {
                const toggle = document.createElement('button');
                toggle.className = 'mobile-toggle';
                toggle.innerHTML = '<i class="fas fa-bars"></i>';
                toggle.style.cssText = `
                    display: none;
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    color: var(--text-dark);
                    cursor: pointer;
                `;
                
                if (window.innerWidth <= 768) {
                    toggle.style.display = 'block';
                }
                
                navContainer.appendChild(toggle);
                
                toggle.addEventListener('click', () => {
                    navLinks.classList.toggle('mobile-open');
                });
            }
        }
    };

    createMobileNav();
    window.addEventListener('resize', createMobileNav);
});
