/* ============================================
   เว็บไซต์เรียนรู้ปัญญาประดิษฐ์แบบรู้สร้าง
   JavaScript - Interactive Elements
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all modules
    initMobileNav();
    initHeaderScroll();
    initSmoothScroll();
    initProgressTracking();
    initAnimations();
});

/* ============================================
   Mobile Navigation Toggle
   ============================================ */
function initMobileNav() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener('click', function () {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');

        // Prevent body scroll when menu is open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close menu when clicking on a link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function () {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* ============================================
   Header Scroll Effect
   ============================================ */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        // Add shadow on scroll
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

/* ============================================
   Smooth Scrolling
   ============================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();

                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   Progress Tracking
   ============================================ */
function initProgressTracking() {
    // Check if we're on a lesson page
    const lessonMain = document.querySelector('.lesson-main');
    if (!lessonMain) return;

    // Get current lesson from URL
    const currentLesson = getCurrentLesson();
    if (!currentLesson) return;

    // Mark lesson as visited in localStorage
    markLessonVisited(currentLesson);

    // Update progress display
    updateProgressDisplay();
}

function getCurrentLesson() {
    const path = window.location.pathname;
    const match = path.match(/lesson(\d+)\.html/);
    return match ? parseInt(match[1]) : null;
}

function markLessonVisited(lessonNum) {
    const visited = getVisitedLessons();
    if (!visited.includes(lessonNum)) {
        visited.push(lessonNum);
        localStorage.setItem('visitedLessons', JSON.stringify(visited));
    }
}

function getVisitedLessons() {
    try {
        return JSON.parse(localStorage.getItem('visitedLessons')) || [];
    } catch {
        return [];
    }
}

function updateProgressDisplay() {
    const visited = getVisitedLessons();
    const totalLessons = 8;
    const progress = (visited.length / totalLessons) * 100;

    // Update progress indicators if they exist
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    const progressText = document.querySelector('.progress-text');
    if (progressText) {
        progressText.textContent = `${visited.length}/${totalLessons} บทเรียน`;
    }

    // Highlight visited lessons in navigation
    const navLinks = document.querySelectorAll('.nav-lesson-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        const match = href?.match(/lesson(\d+)\.html/);
        if (match && visited.includes(parseInt(match[1]))) {
            link.classList.add('visited');
        }
    });
}

/* ============================================
   Scroll Animations
   ============================================ */
function initAnimations() {
    // Intersection Observer for fade-in animations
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

    // Observe all animatable elements
    document.querySelectorAll('.lesson-card, .sidebar-card, .info-box').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add animate-in class styles
const animationStyles = document.createElement('style');
animationStyles.textContent = `
  .animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(animationStyles);

/* ============================================
   Utility Functions
   ============================================ */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
