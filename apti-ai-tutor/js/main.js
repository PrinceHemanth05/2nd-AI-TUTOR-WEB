/* ============================================
   APTI AI Tutor - Main JavaScript
   Canvas Particles, Tilt, Navigation, Scroll
   ============================================ */

// ===== CANVAS: PARTICLES + NEURAL NETWORK + LIGHT ORBS =====
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W, H;

function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.hue = Math.random() > 0.5 ? 260 : 190;
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.pulsePhase = Math.random() * Math.PI * 2;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.pulsePhase += this.pulseSpeed;
        this.currentOpacity = this.opacity * (Math.sin(this.pulsePhase) * 0.3 + 0.7);
        if (this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) this.reset();
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 70%, 60%, ${this.currentOpacity})`;
        ctx.fill();
    }
}

class LightOrb {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.radius = Math.random() * 80 + 40;
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.speedY = (Math.random() - 0.5) * 0.15;
        this.hue = [260, 190, 30][Math.floor(Math.random() * 3)];
        this.opacity = Math.random() * 0.03 + 0.01;
        this.breathSpeed = Math.random() * 0.008 + 0.003;
        this.breathPhase = Math.random() * Math.PI * 2;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.breathPhase += this.breathSpeed;
        if (this.x < -this.radius * 2) this.x = W + this.radius;
        if (this.x > W + this.radius * 2) this.x = -this.radius;
        if (this.y < -this.radius * 2) this.y = H + this.radius;
        if (this.y > H + this.radius * 2) this.y = -this.radius;
    }
    draw() {
        const breathe = Math.sin(this.breathPhase) * 0.5 + 0.5;
        const r = this.radius * (0.8 + breathe * 0.4);
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, r);
        gradient.addColorStop(0, `hsla(${this.hue}, 80%, 50%, ${this.opacity * (0.7 + breathe * 0.3)})`);
        gradient.addColorStop(1, `hsla(${this.hue}, 80%, 50%, 0)`);
        ctx.beginPath();
        ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
    }
}

const particles = Array.from({ length: 90 }, () => new Particle());
const orbs = Array.from({ length: 6 }, () => new LightOrb());

function animateBg() {
    ctx.clearRect(0, 0, W, H);
    orbs.forEach(o => { o.update(); o.draw(); });
    particles.forEach(p => { p.update(); p.draw(); });

    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 130) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(108, 59, 245, ${0.06 * (1 - dist / 130)})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateBg);
}
animateBg();

// ===== FLOATING GEOMETRIC SHAPES =====
function createGeoShapes() {
    const container = document.getElementById('geoShapes');
    if (!container) return;
    const shapes = ['hexagon', 'circle', 'diamond', 'ring', 'hexagon', 'circle', 'ring', 'diamond'];
    shapes.forEach((type) => {
        const el = document.createElement('div');
        el.className = `geo-shape ${type}`;
        el.style.left = Math.random() * 100 + '%';
        el.style.animationDuration = (20 + Math.random() * 30) + 's';
        el.style.animationDelay = -(Math.random() * 30) + 's';
        const size = 30 + Math.random() * 60;
        if (type !== 'triangle') {
            el.style.width = size + 'px';
            el.style.height = size + 'px';
        }
        container.appendChild(el);
    });
}
createGeoShapes();

// ===== LIGHT TRAILS =====
function createLightTrails() {
    const container = document.getElementById('lightTrails');
    if (!container) return;
    for (let i = 0; i < 12; i++) {
        const trail = document.createElement('div');
        trail.className = 'light-trail';
        trail.style.left = Math.random() * 100 + '%';
        trail.style.height = (80 + Math.random() * 150) + 'px';
        trail.style.animationDuration = (6 + Math.random() * 10) + 's';
        trail.style.animationDelay = -(Math.random() * 15) + 's';
        const hue = Math.random() > 0.5 ? '260' : '190';
        trail.style.background = `linear-gradient(to bottom, transparent, hsla(${hue}, 70%, 60%, 0.5), transparent)`;
        container.appendChild(trail);
    }
}
createLightTrails();

// ===== 3D TILT EFFECT =====
function initTiltCards() {
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / centerY * -8;
            const rotateY = (x - centerX) / centerX * 8;
            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
}
initTiltCards();

// ===== PAGE NAVIGATION WITH TRANSITIONS =====
function showPage(pageName) {
    const currentPage = document.querySelector('.page.active');
    const nextPage = document.getElementById('page-' + pageName);
    if (!nextPage || currentPage === nextPage) return;

    if (currentPage) {
        currentPage.classList.add('exiting');
        setTimeout(() => {
            currentPage.classList.remove('active', 'exiting');
            currentPage.style.display = 'none';
            nextPage.style.display = 'block';
            nextPage.classList.add('active');
            setTimeout(() => {
                observeElements();
                initTiltCards();
            }, 150);
        }, 500);
    } else {
        nextPage.style.display = 'block';
        nextPage.classList.add('active');
    }

    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    const activeLink = document.querySelector(`.nav-links a[data-page="${pageName}"]`);
    if (activeLink) activeLink.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Nav link click handlers
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        showPage(link.dataset.page);
    });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ===== SCROLL REVEAL (IntersectionObserver) =====
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate').forEach(el => {
        observer.observe(el);
    });
}
observeElements();

// ===== COUNTER ANIMATION =====
function animateCounters() {
    document.querySelectorAll('.counter').forEach(counter => {
        const target = parseInt(counter.dataset.target);
        if (!target) return;
        const duration = 2500;
        const start = performance.now();
        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(eased * target);
            counter.textContent = target >= 1000
                ? (current / 1000).toFixed(current >= target ? 0 : 1) + 'K+'
                : current + '+';
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

const heroObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        animateCounters();
        heroObserver.disconnect();
    }
});
const heroEl = document.querySelector('.hero');
if (heroEl) heroObserver.observe(heroEl);

// ===== MOBILE NAV TOGGLE =====
function toggleMobileNav() {
    const links = document.querySelector('.nav-links');
    if (!links) return;
    if (links.style.display === 'flex') {
        links.style.display = 'none';
    } else {
        links.style.display = 'flex';
        links.style.position = 'absolute';
        links.style.top = '72px';
        links.style.left = '0';
        links.style.right = '0';
        links.style.background = 'rgba(8,6,19,0.98)';
        links.style.flexDirection = 'column';
        links.style.padding = '1rem 2rem';
        links.style.borderBottom = '1px solid rgba(108,59,245,0.15)';
    }
}
