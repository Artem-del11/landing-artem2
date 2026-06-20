document.addEventListener('DOMContentLoaded', () => {

    // ===================== HEADER SCROLL =====================
    const header = document.getElementById('header');
    const scrollTop = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Header shrink
        if (scrollY > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }

        // Scroll to top button
        if (scrollY > 500) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    });

    scrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===================== BURGER MENU =====================
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (nav.classList.contains('active') &&
            !nav.contains(e.target) &&
            !burger.contains(e.target)) {
            burger.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ===================== SERVICES TABS =====================
    const tabs = document.querySelectorAll('.services__tab');
    const tabContents = {
        individual: document.getElementById('tab-individual'),
        business: document.getElementById('tab-business'),
        web: document.getElementById('tab-web'),
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Hide all content
            Object.values(tabContents).forEach(content => {
                content.classList.add('hidden');
            });

            // Show selected
            const targetTab = tab.dataset.tab;
            if (tabContents[targetTab]) {
                tabContents[targetTab].classList.remove('hidden');
            }
        });
    });

    // ===================== COUNTER ANIMATION =====================
    const counters = document.querySelectorAll('[data-count]');
    let countersAnimated = false;

    const animateCounters = () => {
        if (countersAnimated) return;

        counters.forEach(counter => {
            const target = parseInt(counter.dataset.count);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        });

        countersAnimated = true;
    };

    // Trigger counters when hero stats are visible
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero__stats');
    if (heroStats) {
        statsObserver.observe(heroStats);
    }

    // ===================== SCROLL ANIMATIONS =====================
    const fadeElements = document.querySelectorAll(
        '.service-card, .advantage-card, .pricing-card, .review-card, .portfolio-card, .contacts__info-card'
    );

    fadeElements.forEach(el => el.classList.add('fade-in'));

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    fadeElements.forEach(el => fadeObserver.observe(el));

    // ===================== FORM VALIDATION =====================
    const form = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Reset errors
            form.querySelectorAll('.form__group').forEach(group => {
                group.classList.remove('form__group--error');
            });

            // Validate name
            const nameInput = document.getElementById('name');
            if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
                nameInput.closest('.form__group').classList.add('form__group--error');
                isValid = false;
            }

            // Validate phone
            const phoneInput = document.getElementById('phone');
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim())) {
                phoneInput.closest('.form__group').classList.add('form__group--error');
                isValid = false;
            }

            // Validate privacy checkbox
            const privacyCheckbox = document.getElementById('privacy');
            if (!privacyCheckbox.checked) {
                privacyCheckbox.closest('.form__group').classList.add('form__group--error');
                isValid = false;
            }

            if (isValid) {
                // Simulate form submission
                const submitBtn = form.querySelector('button[type="submit"]');
                submitBtn.textContent = 'Отправка...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    form.classList.add('hidden');
                    formSuccess.classList.remove('hidden');
                }, 1500);
            }
        });

        // Remove error on input
        form.querySelectorAll('.form__input').forEach(input => {
            input.addEventListener('input', () => {
                input.closest('.form__group').classList.remove('form__group--error');
            });
        });

        const privacyCheckbox = document.getElementById('privacy');
        if (privacyCheckbox) {
            privacyCheckbox.addEventListener('change', () => {
                privacyCheckbox.closest('.form__group').classList.remove('form__group--error');
            });
        }
    }

    // ===================== PHONE MASK =====================
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');

            if (value.length > 0) {
                if (value[0] === '7' || value[0] === '8') {
                    value = value.substring(0, 11);
                    let formatted = '+7';
                    if (value.length > 1) formatted += ' (' + value.substring(1, 4);
                    if (value.length > 4) formatted += ') ' + value.substring(4, 7);
                    if (value.length > 7) formatted += '-' + value.substring(7, 9);
                    if (value.length > 9) formatted += '-' + value.substring(9, 11);
                    e.target.value = formatted;
                }
            }
        });
    }

    // ===================== SMOOTH ANCHOR SCROLL =====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});