// 1. Smooth Scrolling (Lenis)
const lenis = new Lenis();
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. GSAP Reveal Animations
gsap.registerPlugin(ScrollTrigger);

const reveals = document.querySelectorAll('.reveal');
reveals.forEach((el) => {
    gsap.to(el, {
        scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none reverse"
        },
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power4.out"
    });
});

// 3. Custom Cursor
const cursor = document.getElementById('cursor');
window.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15
    });
});

// 4. Navbar Background Logic
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 100) {
        nav.style.background = "rgba(26, 38, 31, 0.95)";
        nav.style.padding = "15px 40px";
    } else {
        nav.style.background = "transparent";
        nav.style.padding = "30px 40px";
    }
});

// 5. Menu Overlay Toggle
function toggleMenu() {
    const menu = document.getElementById('menuOverlay');
    if (menu.classList.contains('translate-y-full')) {
        menu.classList.remove('translate-y-full');
        document.body.style.overflow = 'hidden'; // Stop scrolling behind menu
    } else {
        menu.classList.add('translate-y-full');
        document.body.style.overflow = 'auto';
    }
}