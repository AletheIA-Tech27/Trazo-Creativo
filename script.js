document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-in-out',
    });

    // Mobile menu
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // Loader
    const loader = document.getElementById('loader');
    const loaderText = document.getElementById('loader-text');
    const word = 'TRAZO CREATIVO';
    loaderText.innerHTML = word.split('').map((char, i) =>
        `<span style="animation-delay: ${i * 0.1}s">${char}</span>`
    ).join('');

    const hideLoader = () => {
        setTimeout(() => {
            if (loader) loader.classList.add('hidden');
        }, 2000);
    };

    // Intentar con window.load, con respaldo por timeout
    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader);
        // Respaldo: si después de 3 segundos no se oculta, forzar
        setTimeout(() => {
            if (loader && !loader.classList.contains('hidden')) {
                loader.classList.add('hidden');
            }
        }, 3000);
    }

    // Custom cursor
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursor-dot');
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX - 3 + 'px';
        cursorDot.style.top = mouseY - 3 + 'px';
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    document.querySelectorAll('a, button, .magnetic').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Magnetic buttons
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });

    // Dark mode toggle
    const darkToggle = document.getElementById('dark-toggle');
    const darkIcon = darkToggle.querySelector('i');
    darkToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            darkIcon.classList.remove('fa-moon');
            darkIcon.classList.add('fa-sun');
        } else {
            darkIcon.classList.remove('fa-sun');
            darkIcon.classList.add('fa-moon');
        }
    });

    // FAQ accordion
    document.querySelectorAll('.faq-toggle').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const item = toggle.parentElement;
            const content = item.querySelector('.faq-content');
            item.classList.toggle('open');
            content.classList.toggle('open');
        });
    });

    // Product filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const products = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-indigo-deep', 'text-white', 'active');
                b.classList.add('bg-white', 'text-stone-700', 'border', 'border-stone-200');
            });
            btn.classList.add('bg-indigo-deep', 'text-white', 'active');
            btn.classList.remove('bg-white', 'text-stone-700', 'border', 'border-stone-200');

            const filter = btn.dataset.filter;
            products.forEach(product => {
                if (filter === 'all' || product.dataset.category === filter) {
                    product.classList.remove('hidden-card');
                } else {
                    product.classList.add('hidden-card');
                }
            });
        });
    });

    // Parallax on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        document.querySelectorAll('.parallax-slow').forEach(el => {
            el.style.transform = `translateY(${scrolled * 0.1}px)`;
        });
    });

    // Lightbox functionality
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    if (lightbox && lightboxImg) {
        document.querySelectorAll('.project-card img, .product-card img').forEach(img => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', () => {
                lightboxImg.src = img.src;
                lightbox.classList.add('active');
            });
        });

        lightboxClose?.addEventListener('click', () => lightbox.classList.remove('active'));
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.classList.remove('active');
        });
    }

    // Animated Stats Counter
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const animateStats = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.dataset.target, 10);
            let current = 0;
            const increment = Math.ceil(target / 40);
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + (stat.dataset.target === '98' ? '%' : '+');
                    clearInterval(timer);
                } else {
                    stat.textContent = current;
                }
            }, 30);
        });
    };

    window.addEventListener('scroll', () => {
        if (!statsAnimated && statNumbers.length > 0) {
            const rect = statNumbers[0].getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                animateStats();
                statsAnimated = true;
            }
        }
    });
});
