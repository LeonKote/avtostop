document.addEventListener("DOMContentLoaded", () => {
    // Lenis Smooth Scroll
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0, 0);

    gsap.registerPlugin(ScrollTrigger);

    // Hero Reveal Animation
    const tl = gsap.timeline();

    tl.fromTo('.nav-bar',
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    )
    .fromTo('.fade-up',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out" },
        "-=0.5"
    );

    // Scroll-triggered animations for all sync-fade-up elements
    gsap.utils.toArray('.sync-fade-up').forEach(el => {
        gsap.fromTo(el,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Service cards scan line
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const scanline = card.querySelector('.scan-line');
            if (scanline) {
                gsap.fromTo(scanline,
                    { y: -30, opacity: 1 },
                    { y: card.offsetHeight + 30, opacity: 0, duration: 1.2, ease: "power1.inOut" }
                );
            }
        });
    });

    // Burger Menu
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (burgerBtn && mobileMenu) {
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                burgerBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Brief Form Submit
    const briefForm = document.getElementById('briefForm');
    if (briefForm) {
        briefForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(briefForm);
            const data = Object.fromEntries(formData);
            
            const submitBtn = briefForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="btn-text">ЗАЯВКА ОТПРАВЛЕНА ✓</span>';
            submitBtn.style.background = '#00c853';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                briefForm.reset();
            }, 3000);
        });
    }

    // 2GIS Map
    const load2GisMap = () => {
        const script = document.createElement('script');
        script.src = 'https://maps.api.2gis.ru/2.0/loader.js?pkg=full';
        script.onload = () => {
            DG.then(() => {
                const map = DG.map('map-root', {
                    center: [45.100087, 38.96139],
                    zoom: 16,
                    dragging: true,
                    touchZoom: false,
                    scrollWheelZoom: false,
                    doubleClickZoom: true,
                    boxZoom: true,
                    geoclicker: false,
                    zoomControl: false,
                    fullscreenControl: false
                });
                DG.marker([45.100087, 38.96139]).addTo(map).bindPopup('Автостоп23');

                setTimeout(() => {
                    const dgMapEl = document.querySelector('.dg-map');
                    if (dgMapEl) {
                        dgMapEl.style.filter = "invert(100%) hue-rotate(180deg) contrast(1.2) grayscale(0.8)";
                    }
                }, 500);
            });
        };
        document.head.appendChild(script);
    };

    if (document.getElementById('map-root')) {
        load2GisMap();
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                lenis.scrollTo(target, { offset: -80 });
            }
        });
    });
});