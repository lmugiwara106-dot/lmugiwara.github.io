// ===== HAMBURGER MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const closeMenu = document.getElementById('closeMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.add('active');
});

closeMenu.addEventListener('click', () => {
    navMenu.classList.remove('active');
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

// ===== SMOOTH SCROLLING =====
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

// ===== ACTIVE MENU ON SCROLL =====
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== HEADER SHADOW ON SCROLL =====
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    }
});

// ===== STATS COUNTER ANIMATION =====
const counters = document.querySelectorAll('.stat-number');
let countingStarted = false;

const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            counter.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target + (counter.parentElement.querySelector('.stat-label').textContent.includes('Kepuasan') ? '%' : '+');
        }
    };
    
    updateCounter();
};

const statsSection = document.querySelector('.stats-section');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countingStarted) {
            countingStarted = true;
            counters.forEach(counter => {
                animateCounter(counter);
            });
        }
    });
}, { threshold: 0.5 });

if (statsSection) {
    statsObserver.observe(statsSection);
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Add animation class to elements
const animateElements = document.querySelectorAll('.card, .feature-item, .about-text, .about-image');
animateElements.forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
});

// ===== MODAL FUNCTIONALITY =====
const modal = document.getElementById('detailModal');
const modalBody = document.getElementById('modalBody');

function showDetail(pertemuanId) {
    const pertemuanData = {
        pertemuan1: {
            title: '📚 Pertemuan 1 - Pengenalan Dasar',
            content: `
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Materi Pembelajaran</h3>
                <ul style="list-style: none; padding: 0;">
                    <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee;">
                        <strong>🎯 Tujuan:</strong> Memahami konsep fundamental dan dasar teori
                    </li>
                    <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee;">
                        <strong>⏰ Durasi:</strong> 2 jam
                    </li>
                    <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee;">
                        <strong>📝 Topik:</strong>
                        <ul style="margin-top: 0.5rem; margin-left: 1.5rem;">
                            <li>Pengenalan materi pembelajaran</li>
                            <li>Konsep dasar dan terminologi</li>
                            <li>Studi kasus sederhana</li>
                            <li>Diskusi dan tanya jawab</li>
                        </ul>
                    </li>
                    <li style="padding: 0.5rem 0;">
                        <strong>📚 Referensi:</strong> Modul 1, Bab 1-3
                    </li>
                </ul>
                <div style="margin-top: 1.5rem; padding: 1rem; background: #f7fafc; border-radius: 10px;">
                    <strong>💡 Tips:</strong> Siapkan catatan dan jangan ragu untuk bertanya!
                </div>
            `
        },
        pertemuan2: {
            title: '🚀 Pertemuan 2 - Pengembangan Lanjutan',
            content: `
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Materi Pembelajaran</h3>
                <ul style="list-style: none; padding: 0;">
                    <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee;">
                        <strong>🎯 Tujuan:</strong> Menerapkan konsep dalam praktik nyata
                    </li>
                    <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee;">
                        <strong>⏰ Durasi:</strong> 3 jam
                    </li>
                    <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee;">
                        <strong>📝 Topik:</strong>
                        <ul style="margin-top: 0.5rem; margin-left: 1.5rem;">
                            <li>Review materi pertemuan 1</li>
                            <li>Konsep dan teknik lanjutan</li>
                            <li>Studi kasus kompleks</li>
                            <li>Praktik proyek mini</li>
                            <li>Evaluasi dan feedback</li>
                        </ul>
                    </li>
                    <li style="padding: 0.5rem 0;">
                        <strong>📚 Referensi:</strong> Modul 2, Bab 4-7
                    </li>
                </ul>
                <div style="margin-top: 1.5rem; padding: 1rem; background: #f7fafc; border-radius: 10px;">
                    <strong>💡 Tips:</strong> Bawa laptop untuk sesi praktik!
                </div>
            `
        }
    };
    
    const data = pertemuanData[pertemuanId];
    modalBody.innerHTML = `
        <h2 style="margin-bottom: 1rem;">${data.title}</h2>
        ${data.content}
    `;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ===== CARD HOVER EFFECT =====
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===== PARALLAX EFFECT ON HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const circles = document.querySelectorAll('.circle');
    
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / 500);
    }
    
    circles.forEach((circle, index) => {
        circle.style.transform = `translate(${scrolled * (0.1 * (index + 1))}px, ${scrolled * (0.1 * (index + 1))}px)`;
    });
});

// ===== LOADING ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== ADD RIPPLE EFFECT TO BUTTONS =====
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ===== CURSOR TRAIL EFFECT (Optional) =====
let cursorTrail = [];
const maxTrail = 20;

document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 768) { // Only on desktop
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        document.body.appendChild(trail);
        
        cursorTrail.push(trail);
        
        if (cursorTrail.length > maxTrail) {
            cursorTrail[0].remove();
            cursorTrail.shift();
        }
        
        setTimeout(() => {
            trail.remove();
            cursorTrail = cursorTrail.filter(t => t !== trail);
        }, 500);
    }
});

// Add cursor trail styles dynamically
const style = document.createElement('style');
style.textContent = `
    .cursor-trail {
        position: fixed;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--primary-color);
        pointer-events: none;
        z-index: 9999;
        animation: trailFade 0.5s ease-out forwards;
    }
    
    @keyframes trailFade {
        to {
            opacity: 0;
            transform: scale(0);
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('🎉 Website loaded successfully!');
console.log('✨ Interactive features activated!');