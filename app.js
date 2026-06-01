gsap.registerPlugin(ScrollTrigger);

window.addEventListener('DOMContentLoaded', () => {
    navbarScrollEffect();
    initHeroAnimations();
    initScrollReveal();
    initProductStagger();
    initCountUp();
    initCtaGlowEffect();
    initMobileMenu();
});

function navbarScrollEffect() {
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.remove('py-6', 'bg-transparent');
            header.classList.add('py-3.5', 'bg-primary/95', 'backdrop-blur-md', 'border-b', 'border-secondary/60', 'shadow-xl');
        } else {
            header.classList.remove('py-3.5', 'bg-primary/95', 'backdrop-blur-md', 'border-b', 'border-secondary/60', 'shadow-xl');
            header.classList.add('py-6', 'bg-transparent');
        }
    });
}

function initHeroAnimations() {
    gsap.to('#hero-bg', {
        scale: 1,
        duration: 3,
        ease: 'power2.out'
    });
    const textReveals = document.querySelectorAll('.text-reveal');
    gsap.fromTo(textReveals, 
        { y: '100%' },
        { y: '0%', duration: 1.2, ease: 'power4.out', stagger: 0.15 }
    );
    const heroFades = document.querySelectorAll('.hero-fade');
    gsap.fromTo(heroFades,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.2, delay: 0.5 }
    );
    gsap.fromTo('.hero-stat-card',
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 1.2, ease: 'power3.out', delay: 0.8 }
    );
    gsap.fromTo('.hero-stat-card',
        { y: 0 },
        { y: -15, duration: 3, ease: 'power1.inOut', repeat: -1, yoyo: true }
    );
}

function initScrollReveal() {
    const sections = document.querySelectorAll('.section-reveal');
    sections.forEach(section => {
        gsap.fromTo(section,
            { opacity: 0, y: 50, scale: 0.98 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });
    gsap.fromTo('#project-img',
        { scale: 1.15 },
        {
            scale: 1,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '#project-image-wrap',
                start: 'top 80%'
            }
        }
    );
}

function initProductStagger() {
    gsap.fromTo('.product-card',
        { opacity: 0, y: 60 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
                trigger: '#products',
                start: 'top 75%'
            }
        }
    );
    gsap.fromTo('.feature-item',
        { opacity: 0, y: 40 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: {
                trigger: '#why-choose-us',
                start: 'top 75%'
            }
        }
    );
    gsap.fromTo('.testimonial-card',
        { opacity: 0, y: 40 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
                trigger: '#testimonials',
                start: 'top 75%'
            }
        }
    );
}

function initCountUp() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const obj = { val: 0 };
        gsap.to(obj, {
            val: target,
            duration: 2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: counter,
                start: 'top 90%'
            },
            onUpdate: () => {
                counter.innerText = Math.floor(obj.val).toLocaleString('id-ID');
            }
        });
    });
}

function initCtaGlowEffect() {
    window.addEventListener('mousemove', (e) => {
        const cta = document.getElementById('cta-section');
        const glow = document.getElementById('cta-glow');
        if (!cta || !glow) return;
        const rect = cta.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(glow, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
}

function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');
    const openIcon = document.getElementById('menu-icon-open');
    const closeIcon = document.getElementById('menu-icon-close');
    if (!toggle || !menu) return;
    toggle.addEventListener('click', () => {
        const isHidden = menu.classList.contains('hidden');
        if (isHidden) {
            menu.classList.remove('hidden');
            openIcon.classList.add('hidden');
            closeIcon.classList.remove('hidden');
            gsap.fromTo(menu, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
        } else {
            gsap.to(menu, {
                opacity: 0,
                y: -20,
                duration: 0.2,
                ease: 'power2.in',
                onComplete: () => {
                    menu.classList.add('hidden');
                    openIcon.classList.remove('hidden');
                    closeIcon.classList.add('hidden');
                }
            });
        }
    });
    const links = menu.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
            openIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        });
    });
}