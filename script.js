// ── Mobile menu ──
var mobileToggle = document.getElementById('mobileToggle');
var navMenu = document.getElementById('navMenu');
if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function() {
        navMenu.classList.toggle('open');
    });
}

// ── Scroll navbar ──
window.addEventListener('scroll', function() {
    var nb = document.getElementById('navbar');
    if (nb) nb.classList.toggle('scrolled', window.scrollY > 20);
});

// ── Smooth scroll for anchor links ──
document.addEventListener('click', function(e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    var target = document.getElementById(id);
    if (target) { e.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
});

// ── Theme Toggle ──
(function() {
    var THEME_KEY = 'astraeus_theme';

    function applyTheme(theme) {
        if (theme === 'light') {
            document.body.classList.add('light-mode');
        } else {
            document.body.classList.remove('light-mode');
        }
        // Update all toggle buttons on page
        document.querySelectorAll('.theme-toggle').forEach(function(btn) {
            btn.textContent = theme === 'light' ? '🌙' : '☀️';
            btn.title = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
        });
    }

    function initTheme() {
        var saved = localStorage.getItem(THEME_KEY) || 'dark';
        applyTheme(saved);
    }

    document.addEventListener('click', function(e) {
        var btn = e.target.closest('.theme-toggle');
        if (!btn) return;
        var current = document.body.classList.contains('light-mode') ? 'light' : 'dark';
        var next = current === 'light' ? 'dark' : 'light';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
    });

    initTheme();
})();

// ── Star particles ──
(function() {
    var canvas = document.getElementById('stars-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W, H, stars = [];

    function resize() {
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (var i = 0; i < 120; i++) {
        stars.push({
            x: Math.random() * 1920, y: Math.random() * 1080,
            r: Math.random() * 1.4 + 0.3,
            a: Math.random() * Math.PI * 2,
            speed: Math.random() * 0.3 + 0.05
        });
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        var isLight = document.body.classList.contains('light-mode');
        stars.forEach(function(s) {
            s.a += s.speed * 0.012;
            var alpha = (Math.sin(s.a) + 1) / 2 * 0.5 + 0.08;
            ctx.beginPath();
            ctx.arc(s.x % W, s.y % H, s.r, 0, Math.PI * 2);
            ctx.fillStyle = isLight
                ? 'rgba(88,101,242,' + (alpha * 0.5) + ')'
                : 'rgba(88,101,242,' + alpha + ')';
            ctx.fill();
        });
        requestAnimationFrame(draw);
    }
    draw();
})();

// ── Stat counter animation ──
(function() {
    var observed = false;
    var counters = document.querySelectorAll('.stat-number[data-target]');
    if (!counters.length) return;

    function animateCounters() {
        if (observed) return;
        observed = true;
        counters.forEach(function(el) {
            var target = parseInt(el.getAttribute('data-target'));
            var startTime = null;
            var duration = 1400;
            function step(ts) {
                if (!startTime) startTime = ts;
                var progress = Math.min((ts - startTime) / duration, 1);
                var ease = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(ease * target);
                if (progress < 1) requestAnimationFrame(step);
                else el.textContent = target;
            }
            requestAnimationFrame(step);
        });
    }

    var statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(e) { if (e.isIntersecting) animateCounters(); });
    }, { threshold: 0.3 });
    observer.observe(statsSection);
})();