/* ========================================
   Naomi Bessa - Estética & Beleza
   Portfolio Site JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ========================================
    // Variáveis
    // ========================================
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');
    const portfolioFilters = document.querySelectorAll('.portfolio__filter');
    const portfolioItems = document.querySelectorAll('.portfolio__item');
    const depoimentoDots = document.querySelectorAll('.depoimentos__dot');
    const depoimentoCards = document.querySelectorAll('.depoimento__card');
    const whatsappBtn = document.getElementById('whatsapp-btn');
    const whatsappFloat = document.getElementById('whatsapp-float');

    // ========================================
    // Menu Mobile
    // ========================================
    function showMenu() {
        navMenu.classList.add('show-menu');
        document.body.style.overflow = 'hidden';
    }

    function hideMenu() {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = '';
    }

    if (navToggle) {
        navToggle.addEventListener('click', showMenu);
    }

    if (navClose) {
        navClose.addEventListener('click', hideMenu);
    }

    // Fechar menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', hideMenu);
    });

    // ========================================
    // Header Scroll
    // ========================================
    function scrollHeader() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', scrollHeader);

    // ========================================
    // Scroll Suave
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // Link Ativo no Scroll
    // ========================================
    function setActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav__link[href*="${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', setActiveLink);

    // ========================================
    // Filtros do Portfolio
    // ========================================
    portfolioFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Remover classe active de todos os filtros
            portfolioFilters.forEach(f => f.classList.remove('active'));
            // Adicionar classe active ao filtro clicado
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ========================================
    // Slider de Depoimentos
    // ========================================
    let currentSlide = 0;

    function showSlide(index) {
        const totalSlides = depoimentoCards.length;

        if (index >= totalSlides) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = totalSlides - 1;
        } else {
            currentSlide = index;
        }

        // Atualizar cards (versão mobile)
        if (window.innerWidth <= 768) {
            depoimentoCards.forEach((card, i) => {
                if (i === currentSlide) {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                }
            });
        }

        // Atualizar dots
        depoimentoDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    // Navegação por dots
    depoimentoDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });

    // Auto-play do slider (apenas em mobile)
    function autoPlaySlider() {
        if (window.innerWidth <= 768) {
            showSlide(currentSlide + 1);
        }
    }

    let sliderInterval = setInterval(autoPlaySlider, 5000);

    // ========================================
    // WhatsApp Links
    // ========================================
    const whatsappNumber = '5500000000000'; // Substituir pelo número real
    const whatsappMessage = 'Olá! Gostaria de agendar um horário.';

    function getWhatsAppUrl(message = '') {
        const encodedMessage = encodeURIComponent(message || whatsappMessage);
        return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    }

    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.open(getWhatsAppUrl(), '_blank');
        });
    }

    if (whatsappFloat) {
        whatsappFloat.addEventListener('click', function(e) {
            e.preventDefault();
            window.open(getWhatsAppUrl(), '_blank');
        });
    }

    // ========================================
    // Animação de Revelação (Intersection Observer)
    // ========================================
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.servico__card, .portfolio__item, .sobre__detail');

        const observerOptions = {
            root: null,
            threshold: 0.1,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        reveals.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = `all 0.6s ease ${index * 0.1}s`;
            observer.observe(element);
        });
    }

    // Adicionar CSS para elementos revelados
    const style = document.createElement('style');
    style.textContent = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    revealOnScroll();

    // ========================================
    // Placeholder Images
    // ========================================
    function createPlaceholderImages() {
        const placeholderImages = [
            { selector: '.hero__img', text: 'Foto Naomi Bessa', bgColor: '#C9A86C' },
            { selector: '.sobre__img', text: 'Sobre Naomi', bgColor: '#8B7355' },
            { selector: '.portfolio__img', text: 'Portfolio', bgColor: '#D4A5A5' },
            { selector: '.depoimento__img', text: 'Cliente', bgColor: '#C9A86C' }
        ];

        placeholderImages.forEach(placeholder => {
            const elements = document.querySelectorAll(placeholder.selector);
            elements.forEach(img => {
                if (!img.src || img.src.includes('placeholder')) {
                    // Criar canvas para placeholder
                    const canvas = document.createElement('canvas');
                    canvas.width = 400;
                    canvas.height = 500;
                    const ctx = canvas.getContext('2d');

                    // Background
                    ctx.fillStyle = placeholder.bgColor;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);

                    // Text
                    ctx.fillStyle = '#FFFFFF';
                    ctx.font = '24px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText(placeholder.text, canvas.width / 2, canvas.height / 2);

                    img.src = canvas.toDataURL();
                }
            });
        });
    }

    // Executar quando as imagens carregarem
    window.addEventListener('load', createPlaceholderImages);

    // ========================================
    // Responsividade do Slider
    // ========================================
    function handleResize() {
        if (window.innerWidth > 768) {
            // Mostrar todos os cards em desktop
            depoimentoCards.forEach(card => {
                card.style.display = 'block';
                card.style.opacity = '1';
            });
        } else {
            // Mostrar apenas o slide atual em mobile
            showSlide(currentSlide);
        }
    }

    window.addEventListener('resize', handleResize);
    handleResize(); // Executar na inicialização

    // ========================================
    // Preloader (opcional)
    // ========================================
    window.addEventListener('load', function() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    });

    // ========================================
    // Utilitários
    // ========================================

    // Debounce para otimização
    function debounce(func, wait = 20) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Throttle para scroll
    function throttle(func, limit = 100) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Otimizar eventos de scroll
    window.addEventListener('scroll', throttle(scrollHeader, 100));
    window.addEventListener('scroll', throttle(setActiveLink, 100));

    // ========================================
    // Console Info
    // ========================================
    console.log('%c Naomi Bessa - Estética & Beleza ', 'background: #C9A86C; color: white; font-size: 16px; padding: 10px;');
    console.log('%c Site desenvolvido com ❤️ ', 'color: #8B7355; font-size: 12px;');
});