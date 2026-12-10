document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-list a');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // 2. Header Scroll Effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active Nav Link Update
        updateActiveNavLink();
    });

    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-list a[href*=${sectionId}]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    document.querySelectorAll('.nav-list a').forEach(a => a.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    }

    // 3. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    
    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // 4. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Generate and Load Reviews
    const reviewsData = [
        {"name": "Елизавета", "text": "Прошла курс из 10 процедур у мастера Адама (5 сеансов общего массажа и 5 LPG). Результатом более чем довольна. Чувствуется опыт и знание анатомии, отлично прорабатывает все зоны, особенно проблемные. Очень вежливый, тактичный и всегда интересуется самочувствием во время сеанса. Объёмы ушли, кожа стала более упругой, а главное — прошла боль в спине, которая мучила меня довольно долго."},
        {"name": "Светлана", "text": "Пока прошла только 5 сеансов по 2 часа (LPG и общий массаж). Кожа стала подтягиваться, энергии больше, на весах минус 4 кг. Мастер сильный, знает, что делает, спасал мою спину и зажатую шею и плечи. Деликатен, рекомендую."},
        {"name": "Алёна", "text": "Делала курс: 5 LPG и 5 ручной лимфодренажный. Результат потрясающий — с 46–48 внизу до 44. Результаты были видны уже после третьего сеанса. Уже разочаровалась в предыдущих мастерах и списывала всё на возраст и метаболизм, но в руках профессионала произошло настоящее чудо. Искренне рекомендую."},
        {"name": "Ахмед", "text": "Всё отлично, сходил на процедуру криолиполиз на живот — ощущение, что стало меньше."},
        {"name": "Катерина", "text": "Отличный мастер, профессионал своего дела. Очень удобное месторасположение, уютный кабинет. Всё понравилось, рекомендую, цена и качество соответствуют. Вежливый и очень приятный мастер."},
        {"name": "Настя", "text": "Хочу оставить отзыв о замечательном массажисте. Прошла уже 5 сеансов: 2 раза LPG и 3 раза ручной массаж. Специалист работает на совесть: очень тщательно прорабатывает все зоны, не халтурит и уделяет внимание деталям. Очень приветливый и доброжелательный, с ним комфортно находиться в кабинете. Обязательно буду ходить ещё."},
        {"name": "Виктория", "text": "Периодически хожу к мастеру то на LPG, то на массаж спины. Мне всё нравится. Доступная цена и качественный сильный массаж. Рекомендую."},
        {"name": "Ася", "text": "Всё супер! Прошла всего 5 процедур до отпуска, но заметно согнаны отёки с ног, дряблости заметно меньше стало. Массаж супер качественный."}
    ];

    const track = document.getElementById('reviews-track');
    const dotsContainer = document.getElementById('slider-dots');
    
    // Inject Reviews into DOM
    if (track && dotsContainer) {
        reviewsData.forEach((review, index) => {
            const slide = document.createElement('div');
            slide.className = 'review-card';
            
            const initial = review.name.charAt(0);
            
            slide.innerHTML = `
                <div class="review-stars">
                    <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                </div>
                <p class="review-text">"${review.text}"</p>
                <div class="review-author">
                    <div class="author-avatar">${initial}</div>
                    <div class="author-name">${review.name}</div>
                </div>
            `;
            track.appendChild(slide);

            const dot = document.createElement('div');
            dot.className = index === 0 ? 'dot active' : 'dot';
            dot.setAttribute('data-index', index);
            dotsContainer.appendChild(dot);
        });

        // 6. Slider Logic
        let currentIndex = 0;
        const totalSlides = reviewsData.length;
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        const dots = document.querySelectorAll('.dot');
        let autoPlayInterval;

        function updateSlider() {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            dots.forEach(dot => dot.classList.remove('active'));
            dots[currentIndex].classList.add('active');
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateSlider();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateSlider();
        }

        if (nextBtn) nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });
        
        if (prevBtn) prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoPlay();
        });

        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                currentIndex = parseInt(e.target.getAttribute('data-index'));
                updateSlider();
                resetAutoPlay();
            });
        });

        let startX = 0;
        let isDragging = false;

        track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
            pauseAutoPlay();
        }, { passive: true });

        track.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
        }, { passive: true });

        track.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            const endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;

            if (Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
            isDragging = false;
            resetAutoPlay();
        });

        function startAutoPlay() {
            autoPlayInterval = setInterval(nextSlide, 5000);
        }

        function pauseAutoPlay() {
            clearInterval(autoPlayInterval);
        }

        function resetAutoPlay() {
            pauseAutoPlay();
            startAutoPlay();
        }

        const sliderWrapper = document.querySelector('.reviews-slider-wrapper');
        if (sliderWrapper) {
            sliderWrapper.addEventListener('mouseenter', pauseAutoPlay);
            sliderWrapper.addEventListener('mouseleave', startAutoPlay);
        }

        startAutoPlay();
    }

    // 7. About Section Image Slider
    const aboutSlider = document.getElementById('about-slider');
    if (aboutSlider) {
        const slides = aboutSlider.querySelectorAll('.about-slide');
        let currentSlide = 0;
        let slideInterval;

        function showNextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }

        function startAutoSlide() {
            slideInterval = setInterval(showNextSlide, 3500);
        }

        function resetAutoSlide() {
            clearInterval(slideInterval);
            startAutoSlide();
        }

        // Click to switch photo
        aboutSlider.addEventListener('click', () => {
            showNextSlide();
            resetAutoSlide();
        });

        // Pause on mouse hover
        aboutSlider.addEventListener('mouseenter', () => clearInterval(slideInterval));
        aboutSlider.addEventListener('mouseleave', startAutoSlide);

        startAutoSlide();
    }
});