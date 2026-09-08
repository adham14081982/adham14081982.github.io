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
        { name: "Анна С.", text: "Прошла курс LPG массажа у Адама. Результат превзошел все ожидания! Ушли объемы, кожа стала более подтянутой. Очень рекомендую." },
        { name: "Мария К.", text: "Адам - настоящий профессионал своего дела. У него золотые руки. После сеанса классического массажа чувствую себя заново родившейся." },
        { name: "Елена В.", text: "Делала антицеллюлитный массаж. Болезненно, но эффект того стоит. Адам всегда интересовался моим самочувствием во время процедуры." },
        { name: "Дарья М.", text: "Отличный кабинет! Очень чисто, уютно, расслабляющая атмосфера. Лимфодренажный массаж помог избавиться от постоянных отеков ног." },
        { name: "Екатерина Л.", text: "Брала абонемент на LPG по акции. Это просто спасение перед отпуском! Минус 4 см в талии за 10 сеансов. Спасибо Адаму!" },
        { name: "Ольга Н.", text: "Обратилась с сильными болями в спине. Уже после первого сеанса массажа спины стало значительно легче. Замечательный специалист." },
        { name: "Татьяна П.", text: "Ходила на криолиполиз. Процедура комфортная, Адам всё подробно объяснил. Жду окончательного результата, но уже вижу изменения!" },
        { name: "Наталья Р.", text: "Замечательный мастер с огромным опытом! Делали курс антицеллюлитного. Кожа стала ровной и упругой. Обязательно вернусь." },
        { name: "Анастасия И.", text: "Очень удобное расположение рядом с метро Беляево. Массаж просто космос, расслабление на 100%." },
        { name: "Виктория Т.", text: "Адам всегда подбирает интенсивность под клиента. Я не люблю сильную боль, и он сделал всё максимально комфортно." },
        { name: "Юлия Д.", text: "Спортивный массаж после интенсивных тренировок - то, что нужно. Мышцы восстанавливаются намного быстрее." },
        { name: "Ирина Ф.", text: "Прошла комплекс из ручного и аппаратного массажа. Архитектура тела действительно меняется на глазах. Спасибо за ваш труд!" },
        { name: "Светлана Б.", text: "Первый раз пробовала LPG. Боялась, что будет больно, но напрасно. Очень приятная процедура, а результат виден в зеркале." },
        { name: "Ксения А.", text: "Массаж спины у Адама спас меня от офисного остеохондроза. Теперь спина не болит, осанка выровнялась." },
        { name: "Марина Г.", text: "Очень тактичный и внимательный мастер. Чувствуется 10-летний опыт работы. Доверяю свое тело только ему." },
        { name: "Надежда Е.", text: "Замечательный эффект от лимфодренажа. Ушла тяжесть в ногах, появилось чувство легкости во всем теле." },
        { name: "Полина Ж.", text: "Брала курс общего массажа. Отлично снимает стресс и нервное напряжение после тяжелых рабочих будней." },
        { name: "Алиса З.", text: "Криолиполиз у Адама — это находка! Убрали упрямый жирок на животе, который не уходил от диет." },
        { name: "Маргарита К.", text: "Отличный сервис, записаться онлайн очень удобно через Дикиди. Массаж на высшем уровне." },
        { name: "Алина Л.", text: "Уютная обстановка, приятная музыка и волшебные руки мастера. Что еще нужно для счастья?" },
        { name: "Вера М.", text: "После курса антицеллюлитного массажа смело надеваю короткие шорты! Кожа ровная и красивая. Спасибо, Адам!" },
        { name: "Евгения Н.", text: "Адам прорабатывает каждую мышцу. После спортивного массажа летаю, а не хожу." },
        { name: "Галина О.", text: "Хочу отметить чистоту и стерильность в кабинете. Для меня это очень важно. Ну и сам массаж бесподобен." },
        { name: "Людмила П.", text: "Сделала подарок маме — курс массажа спины. Она в полном восторге, боли в пояснице перестали ее беспокоить." },
        { name: "Любовь Р.", text: "Абонемент на LPG за 14 тысяч — это супер выгодно! Качество услуги от этого ничуть не страдает." },
        { name: "Олеся С.", text: "Очень понравилось, что мастер не навязывает лишних услуг, а рекомендует только то, что действительно нужно." },
        { name: "Яна Т.", text: "Лимфодренажный массаж — мое спасение! Адам делает его очень мягко, но при этом эффективно." },
        { name: "Валерия У.", text: "Мастер с большой буквы! Сразу видно, что человек любит свою работу. Рекомендую всем подругам." },
        { name: "Кристина Ф.", text: "Пришла по рекомендации и не пожалела. Теперь я ваш постоянный клиент!" },
        { name: "Лидия Х.", text: "Прекрасный результат после комплекса процедур. Фигура стала более подтянутой, ушли лишние сантиметры." }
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