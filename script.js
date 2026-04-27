document.addEventListener("DOMContentLoaded", () => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Remove preloader
    setTimeout(() => {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 800);
        }
    }, 1500);

    // Custom Cursor
    const cursor = document.querySelector('.cursor-glow');
    if (cursor && window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        document.querySelectorAll('a, button, .glass-card, .exercise-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursor.style.background = 'radial-gradient(circle, rgba(0,180,216,0.2) 0%, rgba(0,0,0,0) 70%)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.background = 'radial-gradient(circle, rgba(157,78,221,0.15) 0%, rgba(0,0,0,0) 70%)';
            });
        });
    }

    // Progress Bar & Nav Scroll
    const nav = document.querySelector('.glass-nav');
    const progressBar = document.getElementById('progressBar');
    
    window.addEventListener('scroll', () => {
        // Nav background
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Progress bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if(progressBar) {
            progressBar.style.width = scrolled + "%";
        }
    });

    // Reveal animations for sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        ScrollTrigger.create({
            trigger: section,
            start: "top 80%",
            onEnter: () => section.classList.add('in-view'),
            once: true
        });
    });

    // Animate memory boxes in visualizers
    gsap.utils.toArray('.memory-box').forEach(box => {
        gsap.from(box, {
            scrollTrigger: {
                trigger: box,
                start: "top 85%"
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.7)"
        });
    });

    // Scroll spy for chapters
    const chapters = document.querySelectorAll('.content-section[id], .hero-section[id]');
    const navLinks = document.querySelectorAll('.nav-chapters a, .chapter-rail a');

    window.addEventListener('scroll', () => {
        let current = '';
        chapters.forEach(chapter => {
            const chapterTop = chapter.offsetTop;
            const chapterHeight = chapter.clientHeight;
            if (scrollY >= (chapterTop - 300)) {
                current = chapter.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
