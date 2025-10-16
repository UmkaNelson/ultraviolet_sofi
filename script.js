/**
 * Главный файл JavaScript для сайта Софии Бескровной
 * Обновленная версия с формой обратной связи
 */

// Данные услуг
const SERVICES_DATA = {
    smm: {
        title: "SMM под ключ",
        price: "от 60 000 ₽",
        content: `
            <h4>Что входит:</h4>
            <ul>
                <li>Разработка контент-стратегии под цели бренда</li>
                <li>Формирование визуального стиля и tone of voice</li>
                <li>Сценарии и идеи для Reels, Stories, постов</li>
                <li>Настройка контент-плана и воронки публикаций</li>
                <li>Аналитика, работа с вовлечением и ростом аудитории</li>
            </ul>
            <div class="service-price-large">от 60 000 ₽</div>
            <p><strong>Результат:</strong> системный и узнаваемый бренд в соцсетях, выстроенная коммуникация и рост доверия к продукту.</p>
        `
    },
    production: {
        title: "Контент-продакшн и продюсирование",
        price: "от 15 000 ₽",
        content: `
            <h4>Для брендов и мероприятий.</h4>
            <p>Я беру на себя весь цикл создания контента — от идеи до готового результата.</p>
            
            <h4>Что входит:</h4>
            <ul>
                <li>Подбор моделей, локаций, команды</li>
                <li>Разработка сценария и мудборда</li>
                <li>Съёмочный менеджмент, контроль на площадке</li>
                <li>Формирование сметы</li>
                <li>Мобильная и профессиональная съёмка и монтаж Reels</li>
            </ul>
            
            <h4>Отдельное направление:</h4>
            <p>📸 <strong>Съёмка мероприятий и путешествий</strong> — формат "контент-мейкер в туре" или свадебный мобилограф.</p>
            <p>Я сопровождаю вас и создаю стильные Reels и сториз, чтобы гости отдыхали, а контент создавался сам.</p>
            
            <div class="service-price-large">от 15 000 ₽</div>
        `
    },
    design: {
        title: "Бренд-дизайн и упаковка",
        price: "от 50 000 ₽",
        content: `
            <p>Профессиональная визуальная система бренда.<br>Я создаю айдентику, которая работает на эмоции, эстетику и продажи.</p>
            
            <h4>Что входит:</h4>
            <ul>
                <li>Логотип и фирменный стиль</li>
                <li>Цветовая палитра, типографика</li>
                <li>Упаковка продуктов, коробок, визиток, полиграфии</li>
                <li>Стилизация для соцсетей и сайта</li>
                <li>Гайдлайн для команды и подрядчиков</li>
            </ul>
            
            <div class="service-price-large">от 50 000 ₽</div>
            <p><strong>Результат:</strong> целостный визуальный образ, который отражает ценности бренда и повышает доверие аудитории.</p>
        `
    },
    web: {
        title: "Разработка сайтов",
        price: "от 80 000 ₽",
        content: `
            <p>Создаю сайты под ключ — от структуры до запуска.<br>Главное — смысл, визуал и эмоция.</p>
            
            <h4>Что входит:</h4>
            <ul>
                <li>Анализ бренда и позиционирование</li>
                <li>UX/UI-дизайн и проработка логики страниц</li>
                <li>Адаптивная верстка под мобильные устройства</li>
                <li>Интеграция форм, аналитики, заявок</li>
                <li>SEO-основы и консультация по наполнению</li>
            </ul>
            
            <div class="service-price-large">от 80 000 ₽</div>
            <p><strong>Результат:</strong> современный, продающий и визуально сильный сайт, отражающий суть бренда.</p>
        `
    },
    consulting: {
        title: "Консалтинг и наставничество",
        price: "от 25 000 ₽",
        content: `
            <p>Для специалистов, которые хотят выйти на новый уровень.<br>Я помогаю создать личный бренд и научиться работать с крупными проектами.</p>
            
            <h4>Темы:</h4>
            <ul>
                <li>Как находить и удерживать сильных клиентов</li>
                <li>Как создавать концепции, которые продают</li>
                <li>Как вести переговоры и формировать стоимость</li>
                <li>Как выстраивать креативные процессы и команду</li>
                <li>Наставничество по SMM, дизайну, брендингу</li>
            </ul>
            
            <p><strong>Формат:</strong> индивидуальные консультации и менторство с практическими шагами и обратной связью.</p>
            
            <div class="service-price-large">от 25 000 ₽</div>
        `
    }
};

// Consultation Form Handler
const CONSULTATION_FORM = {
    init: function() {
        this.form = document.getElementById('consultation-form');
        this.modal = document.getElementById('consultation-modal');
        this.successMessage = this.modal.querySelector('.form-success');
        this.setupEventListeners();
    },
    
    setupEventListeners: function() {
        if (this.form) {
            this.form.addEventListener('submit', this.handleSubmit.bind(this));
        }
        
        // Открытие модального окна консультации для всех соответствующих кнопок
        document.querySelectorAll('a[href="#consultation-form"], .btn-nav, .btn-primary, a[href="#consultation"]').forEach(btn => {
            if (btn.textContent.includes('консультац') || btn.getAttribute('href') === '#consultation-form' || btn.getAttribute('href') === '#consultation') {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.openModal();
                });
            }
        });
    },
    
    handleSubmit: function(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        const data = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            message: formData.get('message')
        };
        
        // Валидация
        if (!data.name || !data.phone) {
            this.showMessage('Пожалуйста, заполните обязательные поля', 'error');
            return;
        }
        
        this.setLoadingState(true);
        
        // Имитация отправки (замените на реальный AJAX запрос)
        setTimeout(() => {
            this.setLoadingState(false);
            this.showSuccessMessage();
            this.form.reset();
            
            // Закрытие модального окна через 2 секунды
            setTimeout(() => {
                this.closeModal();
            }, 2000);
        }, 1500);
    },
    
    setLoadingState: function(isLoading) {
        const submitBtn = this.form.querySelector('.btn-submit');
        if (isLoading) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Отправка...';
        } else {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить заявку';
        }
    },
    
    showSuccessMessage: function() {
        this.form.style.display = 'none';
        this.successMessage.style.display = 'block';
    },
    
    openModal: function() {
        // Сбрасываем форму при открытии
        this.form.reset();
        this.form.style.display = 'block';
        this.successMessage.style.display = 'none';
        
        openModal('consultation-modal');
        
        // Автофокус на первое поле
        setTimeout(() => {
            const firstInput = this.modal.querySelector('input');
            if (firstInput) firstInput.focus();
        }, 300);
    },
    
    closeModal: function() {
        closeModal(this.modal);
    },
    
    showMessage: function(message, type = 'info') {
        alert(message); // Можно заменить на красивый toast
    }
};

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
    initializeModals();
    initializeServiceModals();
    initializeSmoothScroll();
    CONSULTATION_FORM.init();
    
    console.log('🚀 Сайт Софии Бескровной успешно загружен!');
});

// Мобильное меню
function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!hamburger || !navMenu) return;
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Модальные окна
function initializeModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close');
    
    // Закрытие модальных окон
    closeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Закрытие по клику вне модального окна
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modals.forEach(modal => closeModal(modal));
        }
    });
}

// Сервис-модалы
function initializeServiceModals() {
    const serviceButtons = document.querySelectorAll('.btn-service-details');
    
    serviceButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const serviceType = e.target.getAttribute('data-service');
            openServiceModal(serviceType);
        });
    });
}

function openServiceModal(serviceType) {
    const serviceData = SERVICES_DATA[serviceType];
    if (!serviceData) return;
    
    const modal = document.getElementById('service-modal');
    const title = document.getElementById('modal-service-title');
    const content = document.getElementById('modal-service-content');
    
    title.textContent = serviceData.title;
    content.innerHTML = serviceData.content;
    
    openModal('service-modal');
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

function closeModal(modal) {
    if (!modal) return;
    
    modal.classList.remove('show');
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Плавная прокрутка
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Пропускаем модальные окна и форму
            if (href === '#consultation-modal' || href === '#service-modal' || href === '#consultation-form') return;
            
            e.preventDefault();
            
            const targetId = href;
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                // Закрываем мобильное меню если открыто
                const hamburger = document.querySelector('.hamburger');
                const navMenu = document.querySelector('.nav-menu');
                if (hamburger && navMenu) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
                
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Анимации при скролле
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.service-card, .case-card, .ps-item');
    
    if (!('IntersectionObserver' in window)) {
        animatedElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
        return;
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Эффекты для хедера
function initializeHeaderEffects() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
    });
}

// Инициализация анимаций
setTimeout(() => {
    initializeScrollAnimations();
    initializeHeaderEffects();
}, 100);

// Глобальные методы для внешнего использования
window.SophiaApp = {
    openConsultation: () => CONSULTATION_FORM.openModal(),
    openService: (serviceType) => openServiceModal(serviceType)
};