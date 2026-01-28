/* ===================================
   KRAYBIN ACADEMY - JAVASCRIPT
   =================================== */

// ===== SMOOTH PAGE TRANSITIONS =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.animation = 'fadeIn 0.6s ease-out';
});

const handlePageTransition = () => {
    document.querySelectorAll('a:not([target="_blank"])').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.endsWith('.html')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
                
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            });
        }
    });
};

// ===== NAVIGATION MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===== SMOOTH SCROLL FOR NAVIGATION =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
const updateActiveNavLink = () => {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (currentPath.includes(href) || (currentPath.endsWith('/') && href === 'index.html')) {
            link.classList.add('active');
        }
    });
};

updateActiveNavLink();

// ===== STATS COUNTER ANIMATION =====
const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 50;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
};

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    const observerOptions = {
        threshold: 0.3
    };
    
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const statCards = entry.target.querySelectorAll('.stat-card');
                statCards.forEach(card => {
                    const target = parseInt(card.dataset.target);
                    const numberElement = card.querySelector('.stat-number');
                    animateCounter(numberElement, target);
                });
                entry.target.classList.add('animated');
                statObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    statObserver.observe(statsSection);
}

// ===== COURSE REGISTRATION MODAL =====
const registrationModal = document.getElementById('registrationModal');
const registerButtons = document.querySelectorAll('.register-btn');
const closeModal = document.getElementById('closeModal');
const registrationForm = document.getElementById('registrationForm');
const courseNameModal = document.getElementById('courseNameModal');
const durationInput = document.getElementById('duration');
const successMessage = document.getElementById('successMessage');

// Course duration mapping
const courseDurations = {
    'AI Agents': '12 Weeks',
    'Full Stack Web Development': '10 Weeks',
    'Git & GitHub': '4 Weeks',
    'Java Programming': '14 Weeks'
};

// Register button click handler
if (registerButtons.length > 0) {
    registerButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            console.log('Register button clicked'); // Debug log
            const courseName = e.target.dataset.course;
            
            if (courseNameModal) {
                courseNameModal.textContent = courseName;
            }
            
            // Set duration based on selected course
            if (durationInput && courseDurations[courseName]) {
                durationInput.value = courseDurations[courseName];
            }
            
            if (registrationModal) {
                registrationModal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        });
    });
}

// Close modal handler
if (closeModal) {
    closeModal.addEventListener('click', () => {
        if (registrationModal) {
            registrationModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
}

// Click outside modal to close
if (registrationModal) {
    registrationModal.addEventListener('click', (e) => {
        if (e.target === registrationModal) {
            registrationModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
}

// ===== FORM VALIDATION =====
const validateForm = (form) => {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        const formGroup = input.closest('.form-group');
        const errorMessage = formGroup.querySelector('.error-message');
        
        if (!input.value.trim()) {
            formGroup.classList.add('error');
            errorMessage.textContent = `${input.previousElementSibling.textContent} is required`;
            isValid = false;
        } else if (input.type === 'email' && !isValidEmail(input.value)) {
            formGroup.classList.add('error');
            errorMessage.textContent = 'Please enter a valid email address';
            isValid = false;
        } else if (input.type === 'tel' && input.value && !isValidPhone(input.value)) {
            formGroup.classList.add('error');
            errorMessage.textContent = 'Please enter a valid phone number';
            isValid = false;
        } else {
            formGroup.classList.remove('error');
        }
    });
    
    return isValid;
};

const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const isValidPhone = (phone) => {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
};

// ===== REGISTRATION FORM HANDLER =====
if (registrationForm) {
    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors
        registrationForm.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });
        
            if (validateForm(registrationForm)) {
            // Simulate form submission
            const submitted = {
                name: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                duration: document.getElementById('duration') ? document.getElementById('duration').value : '',
                course: document.getElementById('course') ? document.getElementById('course').value : (document.querySelector('h1') ? document.querySelector('h1').textContent : '')
            };
            console.log('Registration submitted:', submitted);

            const dialog = document.getElementById('registrationDialog');
            if (dialog) {
                // Show full-screen colorful dialog specific to register.html
                const dialogCourse = document.getElementById('dialogCourse');
                const dialogMessage = document.getElementById('dialogMessage');
                const dialogTitle = document.getElementById('dialogTitle');
                if (dialogCourse) dialogCourse.textContent = submitted.course ? `Course: ${submitted.course}` : '';
                if (dialogMessage) dialogMessage.textContent = `Thanks ${submitted.name || ''}! Your registration is complete.`;
                if (dialogTitle) dialogTitle.textContent = 'Registration Complete';
                dialog.setAttribute('aria-hidden', 'false');
                dialog.classList.add('show');

                // redirect back to courses after a delay
                setTimeout(() => {
                    window.location.href = 'courses.html';
                }, 2800);
            } else {
                // Fallback behavior for in-page modals
                registrationForm.style.display = 'none';
                if (successMessage) successMessage.classList.add('show');

                setTimeout(() => {
                    const courseEl = document.getElementById('course');
                    const courseVal = courseEl ? courseEl.value : null;
                    registrationForm.reset();
                    if (courseEl && courseVal) courseEl.value = courseVal;
                    registrationForm.style.display = 'flex';
                    if (successMessage) successMessage.classList.remove('show');
                    if (registrationModal) registrationModal.classList.remove('show');
                    document.body.style.overflow = 'auto';
                }, 3000);
            }
        }
    });
    
    // Real-time validation
    const inputs = registrationForm.querySelectorAll('input[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            const formGroup = input.closest('.form-group');
            const errorMessage = formGroup.querySelector('.error-message');
            
            if (!input.value.trim()) {
                formGroup.classList.add('error');
                errorMessage.textContent = `${input.previousElementSibling.textContent} is required`;
            } else if (input.type === 'email' && !isValidEmail(input.value)) {
                formGroup.classList.add('error');
                errorMessage.textContent = 'Please enter a valid email address';
            } else if (input.type === 'tel' && input.value && !isValidPhone(input.value)) {
                formGroup.classList.add('error');
                errorMessage.textContent = 'Please enter a valid phone number';
            } else {
                formGroup.classList.remove('error');
            }
        });
        
        input.addEventListener('input', () => {
            const formGroup = input.closest('.form-group');
            if (formGroup.classList.contains('error') && input.value.trim()) {
                formGroup.classList.remove('error');
            }
        });
    });
}

// ===== CONTACT FORM HANDLER =====
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors
        contactForm.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });
        
        if (validateForm(contactForm)) {
            // Show success message
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                contactForm.style.display = 'none';
                contactSuccess.classList.add('show');
                
                console.log('Contact submitted:', {
                    name: document.getElementById('contactName').value,
                    email: document.getElementById('contactEmail').value,
                    phone: document.getElementById('contactPhone').value,
                    subject: document.getElementById('contactSubject').value,
                    message: document.getElementById('contactMessage').value
                });
                
                setTimeout(() => {
                    contactForm.reset();
                    contactForm.style.display = 'flex';
                    contactSuccess.classList.remove('show');
                }, 3000);
            }, 1500);
        }
    });
}

// ===== QUERY FORM HANDLER =====
const queryForm = document.getElementById('queryForm');
const querySuccess = document.getElementById('querySuccess');

if (queryForm) {
    queryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors
        queryForm.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });
        
        if (validateForm(queryForm)) {
            // Show success message
            const submitBtn = queryForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitting...';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                queryForm.style.display = 'none';
                querySuccess.classList.add('show');
                
                console.log('Query submitted:', {
                    name: document.getElementById('queryName').value,
                    email: document.getElementById('queryEmail').value,
                    type: document.getElementById('queryType').value,
                    message: document.getElementById('queryMessage').value
                });
                
                setTimeout(() => {
                    queryForm.reset();
                    queryForm.style.display = 'flex';
                    querySuccess.classList.remove('show');
                }, 3000);
            }, 1500);
        }
    });
}

// ===== REAL-TIME FORM VALIDATION =====
const setupRealTimeValidation = (form) => {
    if (!form) return;
    
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            const formGroup = input.closest('.form-group');
            const errorMessage = formGroup.querySelector('.error-message');
            
            if (!input.value.trim()) {
                formGroup.classList.add('error');
                errorMessage.textContent = `${input.previousElementSibling.textContent} is required`;
            } else if (input.type === 'email' && !isValidEmail(input.value)) {
                formGroup.classList.add('error');
                errorMessage.textContent = 'Please enter a valid email address';
            } else if (input.type === 'tel' && input.value && !isValidPhone(input.value)) {
                formGroup.classList.add('error');
                errorMessage.textContent = 'Please enter a valid phone number';
            } else {
                formGroup.classList.remove('error');
            }
        });
    });
};

setupRealTimeValidation(registrationForm);
setupRealTimeValidation(contactForm);
setupRealTimeValidation(queryForm);

// ===== FAQ ACCORDION =====
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.closest('.faq-item');
        const answer = faqItem.querySelector('.faq-answer');
        const isActive = faqItem.classList.contains('active');
        
        // Close all other FAQs
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.display = 'none';
            }
        });
        
        // Toggle current FAQ
        if (isActive) {
            faqItem.classList.remove('active');
            answer.style.display = 'none';
        } else {
            faqItem.classList.add('active');
            answer.style.display = 'block';
        }
    });
});

// ===== SCROLL ANIMATIONS =====
const scrollElements = document.querySelectorAll('[class*="card"], [class*="section"], [class*="container"]');

const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
        elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
};

const displayScrollElements = () => {
    scrollElements.forEach((element) => {
        if (elementInView(element, 1.25)) {
            element.classList.add('scrolled');
        }
    });
};

window.addEventListener('scroll', displayScrollElements);
displayScrollElements();

// ===== HOVER EFFECTS FOR INTERACTIVE ELEMENTS =====
const setupHoverEffects = () => {
    const hoverElements = document.querySelectorAll('.course-card, .stat-card, .contact-card, .support-card, .course-card-preview');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
};

setupHoverEffects();

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && registrationModal && registrationModal.classList.contains('show')) {
        registrationModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// ===== INPUT FOCUS EFFECTS =====
const inputs = document.querySelectorAll('input, textarea, select');

inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `fadeInUp 0.8s ease-out forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.course-card, .contact-card, .support-card').forEach(el => {
    observer.observe(el);
});

// ===== DEBOUNCE FUNCTION FOR PERFORMANCE =====
const debounce = (func, delay) => {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

// ===== RESPONSIVE MENU CLOSE ON RESIZE =====
window.addEventListener('resize', debounce(() => {
    if (window.innerWidth > 768) {
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
}, 250));

// ===== LAZY LOAD IMAGES (If any) =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== SMOOTH PAGE TRANSITIONS =====
const handlePageTransition = () => {
    document.querySelectorAll('a:not([target="_blank"])').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.endsWith('.html')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
                
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            });
        }
    });
};

handlePageTransition();

// ===== ACCESSIBILITY IMPROVEMENTS =====
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            button.click();
        }
    });
});

// ===== PERFORMANCE MONITORING =====
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time: ' + pageLoadTime + 'ms');
    });
}

// ===== CONSOLE MESSAGE =====
console.log('%cKraybin Academy', 'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;');
console.log('%cWelcome to the future of learning!', 'font-size: 14px; color: #ec4899;');
