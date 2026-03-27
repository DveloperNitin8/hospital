document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const closeMenu = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileToggle && closeMenu && mobileMenu) {
        const mobileLinks = mobileMenu.querySelectorAll('a');
        
        const toggleMenu = (show) => {
            mobileMenu.classList.toggle('active', show);
            document.body.style.overflow = show ? 'hidden' : '';
        };

        mobileToggle.addEventListener('click', () => toggleMenu(true));
        closeMenu.addEventListener('click', () => toggleMenu(false));
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => toggleMenu(false));
        });
    }

    // 2. Sticky Navbar Transition
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 3. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Form Submission Handling (Home Page)
    const appointmentForm = document.getElementById('appointment-form');
    const successModal = document.getElementById('success-modal');
    const closeModal = document.getElementById('close-modal');

    // 5. WhatsApp Booking Logic (Booking Page)
    const whatsappBookingForm = document.getElementById('whatsapp-booking-form');
    if (whatsappBookingForm) {
        whatsappBookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(whatsappBookingForm);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const department = formData.get('department');
            const date = formData.get('date') || 'Not specified';
            const time = formData.get('time') || 'Not specified';
            const message = formData.get('message') || 'No additional message';

            const clinicPhone = '9108270250981'; // From business info
            
            const whatsappMessage = `*New Appointment Request - Sai Krupa Polyclinic*%0A%0A` +
                `*Name:* ${encodeURIComponent(name)}%0A` +
                `*Phone:* ${encodeURIComponent(phone)}%0A` +
                `*Department:* ${encodeURIComponent(department)}%0A` +
                `*Preferred Date:* ${encodeURIComponent(date)}%0A` +
                `*Preferred Time:* ${encodeURIComponent(time)}%0A` +
                `*Note:* ${encodeURIComponent(message)}`;

            const whatsappUrl = `https://wa.me/${clinicPhone}?text=${whatsappMessage}`;
            
            // UI Feedback
            const submitBtn = whatsappBookingForm.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i data-lucide="loader-2" class="animate-spin"></i> Redirecting to WhatsApp...';
            submitBtn.disabled = true;
            lucide.createIcons();

            // Small delay for better UX
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                submitBtn.innerHTML = '<i data-lucide="check-circle"></i> Request Sent!';
                // Optional: redirect back to home after some time
                // setTimeout(() => { window.location.href = 'index.html'; }, 3000);
            }, 1000);
        });
    }

    if (appointmentForm && closeModal && successModal) {
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic UI Feedback
            const submitBtn = appointmentForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            
            submitBtn.innerText = 'Sending Request...';
            submitBtn.disabled = true;

            // Simulate API Call
            setTimeout(() => {
                successModal.classList.add('active');
                appointmentForm.reset();
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });

        closeModal.addEventListener('click', () => {
            successModal.classList.remove('active');
        });

        // Close modal if clicking outside content
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }

    // 5. Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation classes to sections
    const animateElements = document.querySelectorAll('section, .service-card, .why-item, .review-card');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Add CSS for fade-in dynamic animations to head
    const style = document.createElement('style');
    style.innerHTML = `
        .fade-in {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .fade-in-visible {
            opacity: 1;
            transform: translateY(0);
        }
        .service-card.fade-in:nth-child(2n) { transition-delay: 0.1s; }
        .service-card.fade-in:nth-child(3n) { transition-delay: 0.2s; }
    `;
    document.head.appendChild(style);

    // 6. Dynamic Hero Illustration / Image Pulse (Optional Enhancement)
    const heroImg = document.querySelector('.main-img');
    if (heroImg) {
        window.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
            const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
            heroImg.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.02)`;
        });
    }

    // Utility classes via CSS
    const utilsStyle = document.createElement('style');
    utilsStyle.innerHTML = `
        @media (max-width: 768px) {
            .desktop-only { display: none !important; }
        }
    `;
    document.head.appendChild(utilsStyle);
});
