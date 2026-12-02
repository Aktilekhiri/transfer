document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Эффект навигации при скролле
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 2. Мобильное меню
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    
    mobileBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        // Меняем иконку
        const icon = mobileBtn.querySelector("i");
        if (navLinks.classList.contains("active")) {
            icon.classList.replace("fa-bars", "fa-xmark");
        } else {
            icon.classList.replace("fa-xmark", "fa-bars");
        }
    });

    // 3. Живой поиск по карточкам
    const searchInput = document.getElementById("search-input");
    const cards = document.querySelectorAll(".card");

    searchInput.addEventListener("input", (e) => {
        const searchText = e.target.value.toLowerCase();

        cards.forEach(card => {
            const title = card.querySelector("h3").textContent.toLowerCase();
            const category = card.querySelector(".category").textContent.toLowerCase();
            
            if (title.includes(searchText) || category.includes(searchText)) {
                card.style.display = "block"; // Показываем
            } else {
                card.style.display = "none"; // Скрываем
            }
        });
    });

    // 4. Плавный скролл для внутренних ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Закрываем мобильное меню после клика
                navLinks.classList.remove('active');
                mobileBtn.querySelector("i").classList.replace("fa-xmark", "fa-bars");
            }
        });
    });
});