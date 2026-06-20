document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // MOBILE NAVIGATION
    // ==========================================================================
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Toggle hamburger icon animation
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars-staggered';
            }
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.className = 'fa-solid fa-bars-staggered';
            }
        });
    });

    // ==========================================================================
    // STICKY HEADER ON SCROLL
    // ==========================================================================
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // ACTIVE NAV LINKS ON SCROLL
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Highlight when section takes up the middle of the screen
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === currentSection) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // PROJECT FILTERING SYSTEM
    // ==========================================================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(button => button.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                // Get card category
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all') {
                    card.classList.remove('hide');
                    // Add animate back
                    card.style.animation = 'fadeInUp 0.5s ease forwards';
                } else if (cardCategory === filterValue) {
                    card.classList.remove('hide');
                    card.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // ==========================================================================
    // CONTACT FORM SIMULATION & TOAST NOTIFICATION
    // ==========================================================================
    const contactForm = document.getElementById('portfolio-contact-form');
    const submitBtn = document.getElementById('form-submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Set loading state on button
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span>Sending...</span>
                <i class="fa-solid fa-circle-notch fa-spin"></i>
            `;

            const formData = new FormData(contactForm);
            const formAction = contactForm.getAttribute('action') || 'https://formspree.io/sabalthapa2071@gmail.com';

            fetch(formAction, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    showToast('Message sent successfully! Sabal will reach back soon.');
                    contactForm.reset();
                } else {
                    response.json().then(data => {
                        if (data && data.errors) {
                            showToast(data.errors.map(error => error.message).join(", "));
                        } else {
                            showToast("Oops! There was a problem submitting your form.");
                        }
                    });
                }
            })
            .catch(error => {
                showToast("Connection error. Please try again later.");
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
            });
        });
    }

    // Toast Notification helper
    function showToast(message) {
        // Create elements
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerHTML = `
            <div class="toast-content">
                <i class="fa-solid fa-circle-check toast-icon"></i>
                <span class="toast-message">${message}</span>
            </div>
        `;

        // Inject custom toast styles dynamically if not in CSS
        if (!document.getElementById('toast-styles')) {
            const styles = document.createElement('style');
            styles.id = 'toast-styles';
            styles.innerHTML = `
                .toast-notification {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    background: rgba(15, 23, 42, 0.95);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(16, 185, 129, 0.3);
                    border-left: 5px solid #10b981;
                    padding: 1rem 1.5rem;
                    border-radius: 12px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                    z-index: 9999;
                    animation: slideInRight 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                    max-width: 380px;
                }
                .toast-content {
                    display: flex;
                    align-items: center;
                    gap: 0.8rem;
                }
                .toast-icon {
                    color: #10b981;
                    font-size: 1.3rem;
                }
                .toast-message {
                    font-size: 0.9rem;
                    font-weight: 500;
                    color: #f8fafc;
                }
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes fadeOutToast {
                    to {
                        opacity: 0;
                        transform: translateY(20px) scale(0.9);
                    }
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(toast);

        // Remove after 4 seconds
        setTimeout(() => {
            toast.style.animation = 'fadeOutToast 0.5s ease forwards';
            setTimeout(() => {
                toast.remove();
            }, 500);
        }, 4000);
    }

    // ==========================================================================
    // SCROLL REVEAL ANIMATION OBSERVER
    // ==========================================================================
    // Add scroll animation reveal keyframes dynamically
    const revealStyle = document.createElement('style');
    revealStyle.innerHTML = `
        .reveal-element {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s cubic-bezier(0.1, 0.8, 0.2, 1), 
                        transform 0.8s cubic-bezier(0.1, 0.8, 0.2, 1);
        }
        .reveal-element.reveal-visible {
            opacity: 1;
            transform: translateY(0);
        }
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(revealStyle);

    // Apply classes to items we want to animate
    const animateSelectors = [
        '.section-header', 
        '.about-details', 
        '.about-info-box', 
        '.skills-card',
        '.timeline-item',
        '.project-card',
        '.education-card',
        '.c-info-card',
        '.contact-form-wrapper'
    ];

    animateSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('reveal-element');
        });
    });

    const revealElements = document.querySelectorAll('.reveal-element');

    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            // Check if element is visible in the viewport
            if (rect.top <= windowHeight * 0.88) {
                el.classList.add('reveal-visible');
            }
        });
    };

    // Run on init and scroll
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger initial check
});
