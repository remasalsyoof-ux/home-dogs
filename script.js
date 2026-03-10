// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// FAQ Toggle
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Contact Form Validation
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();
    
    // Basic validation
    let isValid = true;
    let errorMessage = '';
    
    if (name.length < 3) {
        errorMessage = 'الرجاء إدخال اسم صحيح (3 أحرف على الأقل)';
        isValid = false;
    } else if (!validateEmail(email)) {
        errorMessage = 'الرجاء إدخال بريد إلكتروني صحيح';
        isValid = false;
    } else if (!validatePhone(phone)) {
        errorMessage = 'الرجاء إدخال رقم هاتف صحيح';
        isValid = false;
    } else if (subject === '') {
        errorMessage = 'الرجاء اختيار الموضوع';
        isValid = false;
    } else if (message.length < 10) {
        errorMessage = 'الرجاء كتابة رسالة (10 أحرف على الأقل)';
        isValid = false;
    }
    
    if (!isValid) {
        showNotification(errorMessage, 'error');
        return;
    }
    
    // Show success message
    showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
    
    // Reset form
    this.reset();
});

// Email validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation (Saudi numbers)
function validatePhone(phone) {
    const phoneRegex = /^(05|00966|966|5)[0-9]{8}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
}

// Show notification
function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        left: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #4caf50, #45a049)' : 'linear-gradient(135deg, #f44336, #da190b)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: 500;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Smooth scrolling for anchor links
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

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.about-card, .feature-item, .testimonial-card, .service-card, .food-card, .activity-card, .pricing-card, .social-card, .benefit-item, .safety-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// CTA Button functionality
document.querySelector('.cta-button')?.addEventListener('click', () => {
    // Scroll to contact section
    window.location.href = 'contact.html';
});

// Add hover effect to cards
document.querySelectorAll('.about-card, .service-card, .food-card, .activity-card, .pricing-card, .social-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Phone number formatting
document.getElementById('phone')?.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    // Format for Saudi numbers
    if (value.startsWith('966')) {
        if (value.length <= 3) {
            value = value;
        } else if (value.length <= 5) {
            value = value.slice(0, 3) + '-' + value.slice(3);
        } else if (value.length <= 8) {
            value = value.slice(0, 3) + '-' + value.slice(3, 5) + '-' + value.slice(5);
        } else {
            value = value.slice(0, 3) + '-' + value.slice(3, 5) + '-' + value.slice(5, 8) + '-' + value.slice(8, 12);
        }
    } else if (value.startsWith('05')) {
        if (value.length <= 2) {
            value = value;
        } else if (value.length <= 5) {
            value = value.slice(0, 2) + '-' + value.slice(2);
        } else if (value.length <= 8) {
            value = value.slice(0, 2) + '-' + value.slice(2, 5) + '-' + value.slice(5);
        } else {
            value = value.slice(0, 2) + '-' + value.slice(2, 5) + '-' + value.slice(5, 8) + '-' + value.slice(8, 10);
        }
    }
    
    e.target.value = value;
});

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Active navigation highlighting
function updateActiveNav() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPath.split('/').pop()) {
            link.classList.add('active');
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateActiveNav();
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }, 250);
});

// Add to calendar functionality (for booking)
function addToCalendar(date, time, service) {
    const eventTitle = `حجز في فندق الكلاب الملكي - ${service}`;
    const eventDate = new Date(date + 'T' + time);
    const eventEnd = new Date(eventDate.getTime() + 2 * 60 * 60 * 1000); // 2 hours later
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${eventDate.toISOString().replace(/-|:|\.\d\d\d/g, '')}/${eventEnd.toISOString().replace(/-|:|\.\d\d\d/g, '')}&details=${encodeURIComponent('حجز في فندق الكلاب الملكي')}&location=${encodeURIComponent('الرياض، المملكة العربية السعودية')}`;
    
    window.open(googleCalendarUrl, '_blank');
}

// Print functionality
function printPage() {
    window.print();
}

// Share functionality
function sharePage() {
    if (navigator.share) {
        navigator.share({
            title: 'فندق الكلاب الملكي',
            text: 'أفضل فندق لكلابك في الرياض',
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback for browsers that don't support Web Share API
        const dummy = document.createElement('input');
        document.body.appendChild(dummy);
        dummy.value = window.location.href;
        dummy.select();
        document.execCommand('copy');
        document.body.removeChild(dummy);
        showNotification('تم نسخ الرابط إلى الحافظة', 'success');
    }
}

// Add these functions to global scope
window.addToCalendar = addToCalendar;
window.printPage = printPage;
window.sharePage = sharePage;
