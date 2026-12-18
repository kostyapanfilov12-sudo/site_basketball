document.addEventListener('DOMContentLoaded', () => {

    // ===== ФИЛЬТРАЦИЯ СОСТАВА =====
    const rosterTabs = document.querySelectorAll('.roster-tab');
    const rosterCards = document.querySelectorAll('.roster-card');

    rosterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            rosterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const position = tab.dataset.position;

            rosterCards.forEach(card => {
                if (position === 'all' || card.dataset.position === position) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeIn 0.4s ease';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ===== АНИМАЦИЯ ПОЯВЛЕНИЯ МАТЧЕЙ =====
    const matchItems = document.querySelectorAll('.match-item');

    const matchObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 100);
                matchObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    matchItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.5s ease';
        matchObserver.observe(item);
    });

    // ===== АНИМАЦИЯ ДОСТИЖЕНИЙ =====
    const achievementCards = document.querySelectorAll('.achievement-card');

    const achievementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.3 });

    achievementCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        achievementObserver.observe(card);
    });

});