// ===== Lucide Icons =====
lucide.createIcons();

// ===== #16 Preloader =====
window.addEventListener('load', () => {
    setTimeout(() => {
        document.body.classList.add('loaded');
        setTimeout(() => {
            const preloader = document.getElementById('preloader');
            if (preloader) preloader.remove();
        }, 600);
    }, 800);
});

// ===== Particle Stars Background =====
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.init();
    }

    init() {
        this.particles = [];
        const count = Math.floor((this.canvas.width * this.canvas.height) / 15000);
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                speedY: Math.random() * 0.3 + 0.1,
                speedX: (Math.random() - 0.5) * 0.2,
                opacity: Math.random() * 0.6 + 0.1,
                pulse: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.02 + 0.005,
            });
        }
    }

    update() {
        this.particles.forEach(p => {
            p.y -= p.speedY;
            p.x += p.speedX;
            p.pulse += p.pulseSpeed;

            if (p.y < -10) {
                p.y = this.canvas.height + 10;
                p.x = Math.random() * this.canvas.width;
            }
            if (p.x < -10) p.x = this.canvas.width + 10;
            if (p.x > this.canvas.width + 10) p.x = -10;
        });
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.particles.forEach(p => {
            const opacity = p.opacity * (0.5 + 0.5 * Math.sin(p.pulse));
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(250, 204, 21, ${opacity})`;
            this.ctx.fill();

            // Glow
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(139, 92, 246, ${opacity * 0.15})`;
            this.ctx.fill();
        });
    }

    animate() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

const canvas = document.getElementById('particles');
if (canvas) {
    const ps = new ParticleSystem(canvas);
    ps.animate();
}

// ===== Header Scroll Effect =====
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
});

// ===== Mobile Menu =====
const burger = document.querySelector('.header__burger');
const mobileMenu = document.querySelector('.mobile-menu');

if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ===== Scroll Animations (Intersection Observer) =====
const animatedElements = document.querySelectorAll('[data-animate]');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, parseInt(delay));
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

animatedElements.forEach(el => observer.observe(el));

// ===== Counter Animation =====
function animateCounter(element, target) {
    const duration = 2000;
    const start = performance.now();
    const isFloat = target < 10;

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        if (target >= 1000) {
            element.textContent = current.toLocaleString('ru-RU') + '+';
        } else if (isFloat) {
            element.textContent = (eased * target).toFixed(0) + ' мин';
        } else {
            element.textContent = current.toLocaleString('ru-RU') + '+';
        }

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

const counterElements = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.dataset.count);
            animateCounter(entry.target, target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counterElements.forEach(el => counterObserver.observe(el));

// ===== FAQ Accordion =====
const faqItems = document.querySelectorAll('.faq__item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all
        faqItems.forEach(other => {
            other.classList.remove('active');
            other.querySelector('.faq__answer').style.maxHeight = null;
        });

        // Open clicked (if it was closed)
        if (!isActive) {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});

// ===== Phone Screenshot Slideshow =====
const phoneImages = document.querySelectorAll('.phone-mockup__img');
const phoneDots = document.querySelectorAll('.phone-mockup__dot');

if (phoneImages.length > 1) {
    let currentSlide = 0;

    function switchSlide(index) {
        phoneImages.forEach(img => img.classList.remove('active'));
        phoneDots.forEach(dot => dot.classList.remove('active'));
        phoneImages[index].classList.add('active');
        phoneDots[index].classList.add('active');
        currentSlide = index;
    }

    // Auto-rotate every 3.5 seconds
    setInterval(() => {
        const next = (currentSlide + 1) % phoneImages.length;
        switchSlide(next);
    }, 3500);

    // Click on dots
    phoneDots.forEach((dot, i) => {
        dot.addEventListener('click', () => switchSlide(i));
    });
}

// ===== Smooth Scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ===== #20 Promo Banner Timer =====
(function () {
    const timerEl = document.getElementById('promoTimer');
    const closeBtn = document.getElementById('promoClose');
    const banner = document.getElementById('promoBanner');
    if (!timerEl || !banner) return;

    // 24h countdown that resets daily
    function getTimeLeft() {
        const now = new Date();
        const endOfDay = new Date(now);
        endOfDay.setHours(23, 59, 59, 999);
        return Math.max(0, endOfDay - now);
    }

    function formatTime(ms) {
        const totalSec = Math.floor(ms / 1000);
        const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
        const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
        const s = String(totalSec % 60).padStart(2, '0');
        return `${h}:${m}:${s}`;
    }

    function tick() {
        timerEl.textContent = formatTime(getTimeLeft());
    }

    tick();
    setInterval(tick, 1000);

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            banner.classList.add('hidden');
        });
    }
})();

// ===== #6 Calculator =====
(function () {
    const input = document.getElementById('calcInput');
    const ourEl = document.getElementById('calcOur');
    const officialEl = document.getElementById('calcOfficial');
    const savingEl = document.getElementById('calcSaving');
    const percentEl = document.getElementById('calcPercent');
    const chips = document.querySelectorAll('.calc-chip');

    if (!input || !ourEl) return;

    const OUR_RATE = 1.42;
    const OFFICIAL_RATE = 1.99;

    function formatPrice(num) {
        return Math.round(num).toLocaleString('ru-RU') + ' ₽';
    }

    function calculate() {
        const qty = Math.max(1, parseInt(input.value) || 0);
        const our = qty * OUR_RATE;
        const official = qty * OFFICIAL_RATE;
        const saving = official - our;
        const percent = Math.round((saving / official) * 100);

        ourEl.textContent = formatPrice(our);
        officialEl.textContent = formatPrice(official);
        savingEl.textContent = formatPrice(saving);
        percentEl.textContent = `(${percent}%)`;
    }

    input.addEventListener('input', () => {
        chips.forEach(c => c.classList.remove('active'));
        const val = parseInt(input.value);
        chips.forEach(c => {
            if (parseInt(c.dataset.value) === val) c.classList.add('active');
        });
        calculate();
    });

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            input.value = chip.dataset.value;
            calculate();
        });
    });

    calculate();
})();

// ===== #18 3D Tilt Effect =====
(function () {
    if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch

    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
})();

// ===== #4 Sticky CTA on Mobile =====
(function () {
    const stickyCta = document.getElementById('stickyCta');
    if (!stickyCta) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            stickyCta.classList.add('visible');
        } else {
            stickyCta.classList.remove('visible');
        }
    });
})();

// ===== Live Counter (Fake) =====
(function () {
    const liveCount = document.getElementById('liveCount');
    if (!liveCount) return;

    let count = 800 + Math.floor(Math.random() * 600);
    liveCount.textContent = count.toLocaleString('ru-RU');

    setInterval(() => {
        count += Math.floor(Math.random() * 15) + 3;
        liveCount.textContent = count.toLocaleString('ru-RU');
    }, 4000);
})();

// ===== Purchase Ticker (Fake) =====
(function () {
    const track = document.getElementById('tickerTrack');
    if (!track) return;

    const names = [
        '@an***', '@mr***', '@da***', '@ki***', '@sv***',
        '@ol***', '@ma***', '@di***', '@pa***', '@vi***',
        '@al***', '@ni***', '@se***', '@mi***', '@ar***',
        '@ev***', '@il***', '@ro***', '@de***', '@yu***',
    ];

    const products = [
        { text: 'купил(а) {n} звёзд', amounts: [50, 100, 250, 500, 1000, 2500, 5000] },
        { text: 'купил(а) Premium 3 мес', amounts: null },
        { text: 'купил(а) Premium 6 мес', amounts: null },
        { text: 'купил(а) Premium 1 год', amounts: null },
        { text: 'продал(а) {n} звёзд', amounts: [100, 250, 500, 1000, 3000] },
    ];

    const times = ['только что', '1 мин назад', '2 мин назад', '3 мин назад', '5 мин назад', '8 мин назад', '12 мин назад'];

    function randomItem(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function generatePurchase() {
        const name = randomItem(names);
        const product = randomItem(products);
        let text = product.text;
        if (product.amounts) {
            text = text.replace('{n}', randomItem(product.amounts).toLocaleString('ru-RU'));
        }
        const time = randomItem(times);
        return { name, text, time };
    }

    // Generate items (double for seamless loop)
    const items = [];
    for (let i = 0; i < 12; i++) {
        items.push(generatePurchase());
    }

    function renderItems(list) {
        return list.map(p =>
            `<span class="purchase-ticker__item"><span class="purchase-ticker__dot"></span> <strong>${p.name}</strong> ${p.text} <span class="ticker-time">• ${p.time}</span></span>`
        ).join('');
    }

    // Duplicate for seamless scrolling
    track.innerHTML = renderItems(items) + renderItems(items);
})();
