document.addEventListener('DOMContentLoaded', () => {

    // ===== ТАБЫ ПОЗИЦИЙ =====
    const positionTabs = document.querySelectorAll('.position-tab');
    const positionInfos = document.querySelectorAll('.position-info');

    positionTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            positionTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const position = tab.dataset.position;

            positionInfos.forEach(info => {
                if (info.dataset.position === position) {
                    info.classList.remove('hidden');
                } else {
                    info.classList.add('hidden');
                }
            });
        });
    });

    // ===== АККОРДЕОН =====
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Закрыть все
            accordionItems.forEach(i => i.classList.remove('active'));

            // Открыть текущий, если он был закрыт
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ===== ПЛАВНАЯ ПРОКРУТКА К РАЗДЕЛАМ =====
    const navLinks = document.querySelectorAll('.rules-nav__link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const offset = 140; // Высота шапки + навигации
                const targetPosition = targetSection.offsetTop - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== ПОДСВЕТКА АКТИВНОГО РАЗДЕЛА В НАВИГАЦИИ =====
    const sections = document.querySelectorAll('.rules-section');
    const navLinksAll = document.querySelectorAll('.rules-nav__link');

    const updateActiveNav = () => {
        const scrollPos = window.scrollY + 200;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinksAll.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.style.background = 'var(--accent)';
                        link.style.color = '#fff';
                    } else {
                        link.style.background = '';
                        link.style.color = '';
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', updateActiveNav);

    // ===== АНИМАЦИЯ ПОЯВЛЕНИЯ СЕКЦИЙ =====
    const ruleSections = document.querySelectorAll('.rules-section');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    ruleSections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        sectionObserver.observe(section);
    });

});