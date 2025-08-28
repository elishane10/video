// Initialize Tilt Effect
VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2,
    scale: 1.02,
});

// Background Parallax Effect
function initParallaxBackground() {
    const background = document.querySelector('.background-gradient');
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 20 - 10;
        const y = (e.clientY / window.innerHeight) * 20 - 10;
        background.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
}

// Video click effects
function initVideoClickEffects() {
    const cards = document.querySelectorAll('.gallery-card');
    cards.forEach((card, index) => {
        const video = card.querySelector('.card-video');
        if (!video) return;
        video.volume = 0.8;
        video.preload = 'metadata';
        video.addEventListener('click', (e) => {
            e.stopPropagation();
            if (video.paused) {
                document.querySelectorAll('.card-video').forEach(v => { if (v !== video) v.pause(); });
                video.play().catch(err => console.error(`Video ${index+1} play error:`, err));
            } else {
                video.pause();
            }
        });
        card.addEventListener('click', (e) => {
            if (e.target === video) return;
            createRippleEffect(card, e);
        });
    });
}

// Ripple
function createRippleEffect(element, event) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size/2;
    const y = event.clientY - rect.top - size/2;
    ripple.style.width = ripple.style.height = size+'px';
    ripple.style.left = x+'px';
    ripple.style.top = y+'px';
    element.appendChild(ripple);
    setTimeout(()=>{ripple.remove();},600);
}

// Init
document.addEventListener('DOMContentLoaded', function() {
    initParallaxBackground();
    initVideoClickEffects();
});
