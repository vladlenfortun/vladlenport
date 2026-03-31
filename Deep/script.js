(function() {
    // ========== ПЛАВНАЯ ПРОКРУТКА ДЛЯ ЯКОРНЫХ ССЫЛОК ==========
    // Перехватываем все ссылки с классом anchor-link или якорные ссылки в шапке
    const anchorLinks = document.querySelectorAll('.anchor-link, .nav-links a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Учитываем высоту фиксированной шапки для более точного позиционирования
                const headerHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========== ГАЛЕРЕИ С РАЗНЫМИ СООТНОШЕНИЯМИ ==========
    const designImages = [
        "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/669996/pexels-photo-669996.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/1586950/pexels-photo-1586950.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/1738986/pexels-photo-1738986.jpeg?auto=compress&cs=tinysrgb&w=600"
    ];
    
    const photoImages = [
        "https://images.pexels.com/photos/1457075/pexels-photo-1457075.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/1022937/pexels-photo-1022937.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/221433/pexels-photo-221433.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/2726111/pexels-photo-2726111.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/2263436/pexels-photo-2263436.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/38136/pexels-photo-38136.jpeg?auto=compress&cs=tinysrgb&w=600"
    ];
    
    const videoImages = [
        "https://images.pexels.com/photos/66134/pexels-photo-66134.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/2263439/pexels-photo-2263439.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/1024983/pexels-photo-1024983.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/3082341/pexels-photo-3082341.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/172857/pexels-photo-172857.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/3041847/pexels-photo-3041847.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/2907721/pexels-photo-2907721.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/711009/pexels-photo-711009.jpeg?auto=compress&cs=tinysrgb&w=600"
    ];
    
    function renderGallery(containerId, imagesArray) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = '';
        imagesArray.forEach((src, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            
            const img = document.createElement('img');
            img.src = src;
            img.loading = 'lazy';
            img.alt = 'Портфолио';
            item.appendChild(img);
            
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                openModal(src);
            });
            
            container.appendChild(item);
        });
    }
    
    renderGallery('galleryDesign', designImages);
    renderGallery('galleryPhoto', photoImages);
    renderGallery('galleryVideo', videoImages);
    
    // ========== МОДАЛЬНОЕ ОКНО ==========
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const closeModalBtn = document.querySelector('.close-modal');
    
    function openModal(src) {
        modal.style.display = 'flex';
        modalImg.src = src;
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal() {
        modal.style.display = 'none';
        modalImg.src = '';
        document.body.style.overflow = '';
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.style.display === 'flex') closeModal();
    });
    
    // ========== ЯКОРНЫЕ ССЫЛКИ ДЛЯ БЛОКОВ УСЛУГ ==========
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            const targetId = card.getAttribute('data-gallery');
            if (targetId) {
                const targetElem = document.getElementById(targetId);
                if (targetElem) {
                    const headerHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElem.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ========== КНОПКА НАВЕРХ ==========
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ========== ПАСХАЛКА: ЛОПАЮЩИЙСЯ СМАЙЛИК ==========
    const egg = document.getElementById('emojiEgg');
    let isPopping = false;
    
    if (egg) {
        egg.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isPopping) return;
            isPopping = true;
            
            egg.classList.add('pop-effect');
            egg.innerText = '💥';
            
            setTimeout(() => {
                egg.classList.remove('pop-effect');
                const smiles = ['😎', '✨', '🎨', '📸', '🎬', '🔥', '❤️', '😍', '⭐', '🎉', '🚀', '💎'];
                const newSmile = smiles[Math.floor(Math.random() * smiles.length)];
                egg.innerText = newSmile;
                isPopping = false;
                egg.style.visibility = 'visible';
                egg.style.opacity = '1';
                egg.style.transform = 'scale(1)';
            }, 280);
        });
    }
    
    // ========== ПЛАВНОЕ ПОЯВЛЕНИЕ ЭЛЕМЕНТОВ ==========
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.service-card, .gallery-category, .quote-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(el);
    });
    
    setTimeout(() => {
        document.querySelectorAll('.service-card, .gallery-category, .quote-card').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                fadeObserver.unobserve(el);
            }
        });
    }, 100);
    
    console.log('Сайт загружен — все блоки по центру, плавная прокрутка работает!');
})();