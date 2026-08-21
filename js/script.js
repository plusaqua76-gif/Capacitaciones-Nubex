import { jsPDF } from 'jspdf';
import { pdfProgramsData } from './pdfData.js';

// Configuración global de integraciones y webhooks
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyDjPIk2DnwH9f-nnDGSpCq_CWDPRLKU5lz_TOrH-Tb-ELPdlpQp02y-HyneQpkOr6B/exec";
const NUMERO_ASESOR_WA = "573125964567";

/**
 * =========================================
 * NUBEX - SCRIPTS INTERACTIVOS (VANILLA JS)
 * Microinteracciones, Animaciones de Scroll y Lógica de Negocio
 * =========================================
 */

function startApp() {
  initNavbar();
  initMobileMenu();
  initHeroParticlesCanvas();
  initHero3DTilt();
  initHeroIdeShowcase();
  initRevealOnScroll();
  initMetricCounters();
  initFaqAccordion();
  initContactForm();
  initSmoothScroll();
  initScrollSpy();
  initPdfViewer();
  initWhatsAppFloatTracker();
  initTrafficTracker();
}

/**
 * 0. Canvas de Partículas Interactivas del Hero
 * Crea una constelación de partículas cuánticas tecnológicas que reaccionan con el cursor
 */
function initHeroParticlesCanvas() {
  const canvas = document.getElementById('heroParticlesCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = canvas.parentElement.offsetWidth);
  let height = (canvas.height = canvas.parentElement.offsetHeight);
  let animationFrameId;

  const handleResize = () => {
    if (!canvas.parentElement) return;
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  };

  window.addEventListener('resize', handleResize);

  // Cantidad adaptativa según el ancho de pantalla
  const particleCount = width < 768 ? 24 : 45;
  const particles = [];

  const mouse = {
    x: width / 2,
    y: height / 2,
    radius: 120,
    isActive: false
  };

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.radius = Math.random() * 2 + 1;
      this.baseAlpha = Math.random() * 0.45 + 0.15;
      this.alpha = this.baseAlpha;
      // Colores: celeste cian o azul índigo
      this.color = Math.random() > 0.4 ? '56, 189, 248' : '99, 102, 241';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Rebotar en bordes
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Interacción con mouse
      if (mouse.isActive) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 1.5;
          this.y -= (dy / dist) * force * 1.5;
          this.alpha = Math.min(0.9, this.baseAlpha + 0.3);
        } else {
          this.alpha = this.baseAlpha;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `rgba(${this.color}, 0.5)`;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  const heroSection = document.getElementById('inicio');
  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.isActive = true;
    });

    heroSection.addEventListener('mouseleave', () => {
      mouse.isActive = false;
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Dibujar conexiones entre partículas cercanas
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = width < 768 ? 90 : 130;

        if (dist < maxDist) {
          const lineAlpha = (1 - dist / maxDist) * 0.18;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Actualizar y dibujar partículas
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    animationFrameId = requestAnimationFrame(render);
  }

  render();
}

/**
 * 0.1. Efecto 3D Tilt Interactivo en el IDE del Hero
 * Mueve suavemente la ventana del editor con perspectiva espacial y paralaje
 */
function initHero3DTilt() {
  const heroSection = document.getElementById('inicio');
  const ideWindow = document.querySelector('.hero-ide-window');
  const floatingBadges = document.querySelectorAll('.floating-badge');

  if (!heroSection || !ideWindow || window.innerWidth < 1024) return;

  let currentRotateX = 0;
  let currentRotateY = 0;
  let targetRotateX = 0;
  let targetRotateY = 0;
  let rafId;

  const updateTilt = () => {
    // Interpolación suave
    currentRotateX += (targetRotateX - currentRotateX) * 0.1;
    currentRotateY += (targetRotateY - currentRotateY) * 0.1;

    ideWindow.style.transform = `perspective(1000px) rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg) translateY(-4px)`;

    // Efecto paralaje en badges flotantes
    floatingBadges.forEach((badge, idx) => {
      const depth = (idx + 1) * 3;
      const offsetX = -currentRotateY * depth * 0.3;
      const offsetY = currentRotateX * depth * 0.3;
      badge.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });

    if (Math.abs(targetRotateX - currentRotateX) > 0.01 || Math.abs(targetRotateY - currentRotateY) > 0.01) {
      rafId = requestAnimationFrame(updateTilt);
    }
  };

  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalizar de -1 a 1
    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;

    targetRotateX = -normY * 7; // Grados X
    targetRotateY = normX * 8;  // Grados Y

    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(updateTilt);
  });

  heroSection.addEventListener('mouseleave', () => {
    targetRotateX = 0;
    targetRotateY = 0;
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(updateTilt);
  });
}

/**
 * 0.2. Showcase Interactivo del IDE en el Hero
 * Permite cambiar de lenguajes y simular la ejecución de código con logs en tiempo real y cursor activo
 */
function initHeroIdeShowcase() {
  const tabs = document.querySelectorAll('#heroIdeTabs .ide-tab');
  const codeContainer = document.getElementById('heroCodeContent');
  const terminalLogs = document.getElementById('heroTerminalLogs');
  const runBtn = document.getElementById('btnRunHeroCode');

  if (!tabs.length || !codeContainer || !terminalLogs) return;

  const snippets = {
    python: {
      code: `
        <p class="code-line-anim" style="animation-delay: 0.05s;"><span class="code-comment"># 🚀 Capacitaciones Nubex: Creando mi primer videojuego</span></p>
        <p class="code-line-anim" style="animation-delay: 0.1s;"><span class="code-keyword">import</span> <span class="code-var">nubex_academy</span> <span class="code-keyword">as</span> <span class="code-var">nubex</span></p>
        <p class="code-line-anim" style="animation-delay: 0.15s;">&nbsp;</p>
        <p class="code-line-anim" style="animation-delay: 0.2s;"><span class="code-var">estudiante</span> = <span class="code-func">nubex.crear_programador</span>(nombre=<span class="code-str">"Santiago"</span>, edad=<span class="code-num">10</span>)</p>
        <p class="code-line-anim" style="animation-delay: 0.25s;"><span class="code-var">juego</span> = <span class="code-var">estudiante</span>.<span class="code-func">crear_juego</span>(titulo=<span class="code-str">"Misión Marte 2026"</span>, tipo=<span class="code-str">"Aventura 2D"</span>)</p>
        <p class="code-line-anim" style="animation-delay: 0.3s;">&nbsp;</p>
        <p class="code-line-anim" style="animation-delay: 0.35s;"><span class="code-var">juego</span>.<span class="code-func">programar_fisicas</span>(gravedad=<span class="code-num">9.8</span>, velocidad=<span class="code-str">"Alta"</span>)</p>
        <p class="code-line-anim" style="animation-delay: 0.4s;"><span class="code-var">juego</span>.<span class="code-func">integrar_ia</span>(asistente=<span class="code-str">"Bot Inteligente"</span>)</p>
        <p class="code-line-anim" style="animation-delay: 0.45s;"><span class="code-func">print</span>(<span class="code-str">"🎮 ¡Juego compilado y listo para jugar en la nube!"</span>)<span class="cursor-blink">|</span></p>
      `,
      logs: [
        { type: 'log-success', text: '<span class="log-arrow">➜</span> [Python 3.12 Engine] Inicializando entorno...' },
        { type: 'log-info', text: '<span class="log-arrow">➜</span> 🎮 Servidor local iniciado: 60 FPS estables • Física activada' },
        { type: 'log-highlight', text: '<span class="log-star">★</span> ¡Felicitaciones! Habilidad desbloqueada: <strong>Pensamiento Lógico & Algoritmos</strong>' }
      ]
    },
    javascript: {
      code: `
        <p class="code-line-anim" style="animation-delay: 0.05s;"><span class="code-comment">// ⚡ Capacitaciones Nubex: Aplicación Web Interactiva</span></p>
        <p class="code-line-anim" style="animation-delay: 0.1s;"><span class="code-keyword">import</span> { <span class="code-var">CrearApp</span>, <span class="code-var">ConectarIA</span> } <span class="code-keyword">from</span> <span class="code-str">'@nubex/web'</span>;</p>
        <p class="code-line-anim" style="animation-delay: 0.15s;">&nbsp;</p>
        <p class="code-line-anim" style="animation-delay: 0.2s;"><span class="code-keyword">const</span> <span class="code-var">miApp</span> = <span class="code-keyword">new</span> <span class="code-func">CrearApp</span>({ nombre: <span class="code-str">"SmartPortal"</span>, version: <span class="code-str">"1.0"</span> });</p>
        <p class="code-line-anim" style="animation-delay: 0.25s;"><span class="code-keyword">const</span> <span class="code-var">iaAssistant</span> = <span class="code-func">ConectarIA</span>({ modelo: <span class="code-str">"NubexBot"</span> });</p>
        <p class="code-line-anim" style="animation-delay: 0.3s;">&nbsp;</p>
        <p class="code-line-anim" style="animation-delay: 0.35s;"><span class="code-var">miApp</span>.<span class="code-func">desplegar</span>({ hosting: <span class="code-str">"Cloud Seguro"</span>, ssl: <span class="code-keyword">true</span> });</p>
        <p class="code-line-anim" style="animation-delay: 0.4s;"><span class="code-func">console.log</span>(<span class="code-str">"🚀 ¡App publicada en vivo para todo el mundo!"</span>);<span class="cursor-blink">|</span></p>
      `,
      logs: [
        { type: 'log-success', text: '<span class="log-arrow">➜</span> [Vite / React Engine] Build optimizado en 18ms' },
        { type: 'log-info', text: '<span class="log-arrow">➜</span> 🌐 Despliegue en la nube completado: https://mi-app.nubex.dev' },
        { type: 'log-highlight', text: '<span class="log-star">★</span> ¡Logro alcanzado! Proyecto Web desplegado exitosamente' }
      ]
    },
    scratch: {
      code: `
        <p class="code-line-anim" style="animation-delay: 0.05s;"><span class="code-comment">/* 🧩 Lógica Visual & Bloques de Programación */</span></p>
        <p class="code-line-anim" style="animation-delay: 0.1s;"><span class="code-keyword">[Al presionar Bandera Verde]</span> 🚩</p>
        <p class="code-line-anim" style="animation-delay: 0.15s;">&nbsp;&nbsp;<span class="code-func">fijar tamaño</span> a <span class="code-num">100%</span></p>
        <p class="code-line-anim" style="animation-delay: 0.2s;">&nbsp;&nbsp;<span class="code-func">ir a posición x:</span> <span class="code-num">0</span> <span class="code-func">y:</span> <span class="code-num">0</span></p>
        <p class="code-line-anim" style="animation-delay: 0.25s;">&nbsp;&nbsp;<span class="code-keyword">por siempre:</span></p>
        <p class="code-line-anim" style="animation-delay: 0.3s;">&nbsp;&nbsp;&nbsp;&nbsp;<span class="code-func">si tocando &lt;Obstáculo&gt; entonces:</span></p>
        <p class="code-line-anim" style="animation-delay: 0.35s;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="code-var">reproducir sonido</span> (<span class="code-str">"Victoria"</span>)</p>
        <p class="code-line-anim" style="animation-delay: 0.4s;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="code-func">sumar puntos:</span> <span class="code-num">+10</span><span class="cursor-blink">|</span></p>
      `,
      logs: [
        { type: 'log-success', text: '<span class="log-arrow">➜</span> [Block Engine] Ejecutando bucle de colisiones...' },
        { type: 'log-info', text: '<span class="log-arrow">➜</span> 🎯 Puntuación acumulada: 120 pts • Animación de sprite fluida' },
        { type: 'log-highlight', text: '<span class="log-star">★</span> Pensamiento secuencial y resolución de retos superada' }
      ]
    }
  };

  const renderSnippet = (langKey) => {
    const data = snippets[langKey];
    if (!data) return;

    codeContainer.innerHTML = data.code;
    terminalLogs.innerHTML = data.logs
      .map(log => `<div class="log-line ${log.type}">${log.text}</div>`)
      .join('');
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const lang = tab.dataset.lang;
      renderSnippet(lang);
    });
  });

  if (runBtn) {
    runBtn.addEventListener('click', () => {
      const activeTab = document.querySelector('#heroIdeTabs .ide-tab.active');
      const lang = activeTab ? activeTab.dataset.lang : 'python';
      
      runBtn.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="animation: spin 1s linear infinite;"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
        Compilando...
      `;
      runBtn.style.opacity = '0.8';

      setTimeout(() => {
        renderSnippet(lang);
        const timeStr = new Date().toLocaleTimeString();
        terminalLogs.insertAdjacentHTML('afterbegin', `
          <div class="log-line log-info" style="color: #38bdf8; font-weight: 600;">
            <span class="log-arrow">⚡</span> [${timeStr}] ¡Código ejecutado con éxito sin errores! (0.04s)
          </div>
        `);
        runBtn.innerHTML = `
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          Ejecutar Código
        `;
        runBtn.style.opacity = '1';
      }, 400);
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startApp);
} else {
  startApp();
}

/**
 * 1. Control del Navbar
 * Cambia de estilo (opacidad y blur) al hacer scroll
 */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Ejecutar al inicio por si ya hay scroll
  handleScroll();
}

/**
 * 2. Menú Móvil Hamburguesa
 * Abre y cierra el menú lateral responsivo bloqueando el scroll del fondo
 * y aislando el desplazamiento táctil para evitar que se mueva la página principal
 */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navBackdrop = document.getElementById('navBackdrop');
  const navLinks = document.querySelectorAll('.nav-link, .nav-actions-mobile a');

  if (!toggleBtn || !navMenu) return;

  const openMenu = () => {
    navMenu.classList.add('open');
    toggleBtn.classList.add('open');
    toggleBtn.setAttribute('aria-expanded', 'true');
    if (navBackdrop) navBackdrop.classList.add('active');
    document.body.classList.add('menu-open');
    document.documentElement.classList.add('menu-open');
  };

  const closeMenu = () => {
    navMenu.classList.remove('open');
    toggleBtn.classList.remove('open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    if (navBackdrop) navBackdrop.classList.remove('active');
    document.body.classList.remove('menu-open');
    document.documentElement.classList.remove('menu-open');
  };

  const toggleMenu = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const isOpen = navMenu.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  // Asignar evento click al botón de menú
  toggleBtn.addEventListener('click', toggleMenu);

  // Cerrar al hacer clic en el backdrop oscurecido
  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMenu);
    
    // Evitar que arrastrar en el fondo oscurecido mueva la página
    navBackdrop.addEventListener('touchmove', (e) => {
      if (e.cancelable) {
        e.preventDefault();
      }
    }, { passive: false });
  }

  // Prevenir que el scroll táctil al llegar a los topes del menú se propague a la página
  let touchStartY = 0;
  navMenu.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches.length > 0) {
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  navMenu.addEventListener('touchmove', (e) => {
    if (!e.touches || e.touches.length === 0) return;
    const currentY = e.touches[0].clientY;
    const isAtTop = navMenu.scrollTop <= 0;
    const isAtBottom = navMenu.scrollHeight - navMenu.scrollTop <= navMenu.clientHeight + 1;

    // Si el usuario desliza hacia abajo en el tope o hacia arriba en el fondo del menú
    if ((isAtTop && currentY > touchStartY) || (isAtBottom && currentY < touchStartY)) {
      if (e.cancelable) {
        e.preventDefault();
      }
    }
  }, { passive: false });

  // Cerrar menú y navegar suavemente al hacer clic en cualquier enlace
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (navMenu.classList.contains('open')) {
        closeMenu();
      }
      if (href && href.startsWith('#') && href.length > 1) {
        const targetEl = document.querySelector(href);
        if (targetEl) {
          e.preventDefault();
          setTimeout(() => {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        }
      }
    });
  });

  // Cerrar con tecla Escape para accesibilidad
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  // Cerrar automáticamente si la pantalla se redimensiona a escritorio
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });
}

/**
 * 3. Animaciones de Entrada al Scroll (Scroll Reveal)
 * Utiliza IntersectionObserver para activar clases CSS de animación
 */
function initRevealOnScroll() {
  const reveals = document.querySelectorAll('.reveal, .stagger-reveal');
  if (reveals.length === 0) return;

  const observerOptions = {
    root: null,
    threshold: 0.15, // Se activa cuando el 15% del elemento es visible
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Opcional: dejar de observar si solo queremos la animación una vez
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  reveals.forEach((el, index) => {
    // Si tiene un retraso stagger, lo configuramos
    if (el.classList.contains('stagger-reveal')) {
      const parent = el.parentElement;
      const siblings = Array.from(parent.querySelectorAll('.stagger-reveal'));
      const siblingIndex = siblings.indexOf(el);
      el.style.transitionDelay = `${siblingIndex * 0.1}s`;
    }
    revealObserver.observe(el);
  });
}

/**
 * 4. Contadores Métricos Animados
 * Incrementa dinámicamente los números de la sección de estadísticas
 */
function initMetricCounters() {
  const metricSection = document.querySelector('.metrics');
  const counters = document.querySelectorAll('.metric-number-val');
  
  if (!metricSection || counters.length === 0) return;

  let hasAnimated = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      if (isNaN(target)) return;

      const duration = 2000; // Duración total en milisegundos
      const stepTime = Math.max(Math.floor(duration / target), 15);
      let current = 0;

      const timer = setInterval(() => {
        current += Math.ceil(target / (duration / stepTime));
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = current;
        }
      }, stepTime);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        animateCounters();
        hasAnimated = true;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(metricSection);
}

/**
 * 5. Acordeón de Preguntas Frecuentes (FAQ)
 * Abre y cierra de forma interactiva las respuestas con transiciones fluidas
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length === 0) return;

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    if (!trigger || !content) return;

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Cerrar todos los demás acordeones para un efecto más limpio
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-content').style.maxHeight = null;
        }
      });

      // Alternar el actual
      if (isActive) {
        item.classList.remove('active');
        content.style.maxHeight = null;
      } else {
        item.classList.add('active');
        //scrollHeight calcula la altura total del contenido oculto
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

/**
 * 6. Formulario de Contacto Inteligente
 * Maneja el submit, valida campos y muestra confirmaciones modernas sin alertas invasivas
 */
function initContactForm() {
  const form = document.getElementById('nubexForm');
  if (!form) return;

  const progInput = form.querySelector('#programa-select');
  const acudienteInput = form.querySelector('#acudiente');
  const acudienteLabel = form.querySelector('#label-acudiente');
  const acudienteHelp = form.querySelector('#help-acudiente');

  // Ajuste dinámico del campo Acudiente según el programa seleccionado
  const updateAcudienteField = () => {
    if (!progInput || !acudienteInput) return;
    const isAdultProgram = progInput.value === 'prog4';
    if (isAdultProgram) {
      if (acudienteLabel) acudienteLabel.textContent = 'Nombre del Acudiente / Tutor (Opcional)';
      acudienteInput.placeholder = 'Opcional para adultos / No aplica';
      acudienteInput.required = false;
      if (acudienteHelp) acudienteHelp.textContent = 'Opcional para estudiantes mayores de edad.';
    } else {
      if (acudienteLabel) acudienteLabel.textContent = 'Nombre del Acudiente / Tutor *';
      acudienteInput.placeholder = 'Ej: María Pérez';
      acudienteInput.required = true;
      if (acudienteHelp) acudienteHelp.textContent = 'Requerido para programas de niños y jóvenes.';
    }
  };

  if (progInput) {
    progInput.addEventListener('change', updateAcudienteField);
    updateAcudienteField();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    const nameInput = form.querySelector('#nombre');
    const emailInput = form.querySelector('#email');
    const phoneInput = form.querySelector('#celular');
    const ciudadInput = form.querySelector('#ciudad');
    const messageInput = form.querySelector('#mensaje');

    const name = nameInput ? nameInput.value.trim() : '';
    const acudiente = acudienteInput ? acudienteInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const ciudad = ciudadInput ? ciudadInput.value.trim() : '';
    const selectedProgVal = progInput ? progInput.value : '';
    const selectedProgText = progInput ? progInput.options[progInput.selectedIndex].text : '';
    const userMessage = messageInput ? messageInput.value.trim() : '';

    // 1. Validación de obligatorios
    if (!name || !email || !phone || !ciudad || (selectedProgVal !== 'prog4' && !acudiente)) {
      showFormFeedback('Por favor, completa todos los campos obligatorios antes de enviar.', 'error');
      return;
    }

    // 2. Estado de carga en el botón - Guardando en Google Sheets
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="animation: rotateClockwise 1s linear infinite; margin-right: 8px; display: inline;">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" style="opacity: 0.25;"></circle>
        <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg> Guardando en planilla...
    `;

    // 3. Estructura de datos requerida para Google Sheets
    const fechaActual = new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' });
    const acudienteValor = acudiente || (selectedProgVal === 'prog4' ? 'N/A (Mayor de edad)' : 'No registrado');
    const observacionesValor = userMessage || '';

    const datosSheet = {
      fecha: fechaActual,
      fechaHora: fechaActual,
      programa: selectedProgText,
      nombreEstudiante: name,
      estudiante: name,
      nombreAcudiente: acudienteValor,
      acudiente: acudienteValor,
      email: email,
      telefono: phone,
      celular: phone,
      ciudad: ciudad,
      observaciones: observacionesValor,
      mensaje: observacionesValor
    };

    // 4. Envío de datos al Webhook de Google Apps Script
    const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbwuE1FhvFgmtPI3kGa8YmjgYsvjZzxl-49Yr71HIPkKAHfYU6dnYvagPTdb8nvpMjcG/exec";
    let guardadoExitoso = false;

    try {
      // Intento primario
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(datosSheet)
      });
      guardadoExitoso = true;
    } catch (err) {
      console.warn("Intento de envío estándar retornó restricción CORS de Google Script, ejecutando con mode no-cors...", err);
      try {
        await fetch(WEBHOOK_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain;charset=utf-8"
          },
          body: JSON.stringify(datosSheet)
        });
        guardadoExitoso = true;
      } catch (fallbackErr) {
        console.error("Error al enviar registro al Webhook de Google Sheets:", fallbackErr);
        guardadoExitoso = false;
      }
    }

    if (!guardadoExitoso) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      showFormFeedback('Hubo un inconveniente al registrar la información en Google Sheets. Por favor verifica tu conexión e intenta nuevamente.', 'error');
      return;
    }

    // 5. Cambio de estado del botón a WhatsApp
    submitBtn.innerHTML = `
      <svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="animation: rotateClockwise 1s linear infinite; margin-right: 8px; display: inline;">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" style="opacity: 0.25;"></circle>
        <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg> Abriendo WhatsApp...
    `;

    // 6. Construcción del mensaje formateado para WhatsApp
    let text = `Hola Capacitaciones Nubex! Me gustaría solicitar información de admisión. Aquí están mis datos:\n\n` +
               `*Programa de Interés:* ${selectedProgText}\n` +
               `*Nombre del Estudiante:* ${name}\n`;

    if (selectedProgVal !== 'prog4' || acudiente) {
      text += `*Acudiente / Tutor:* ${acudienteValor}\n`;
    }

    text += `*Email de Contacto:* ${email}\n` +
            `*Teléfono / WhatsApp:* ${phone}\n` +
            `*Ciudad / Ubicación:* ${ciudad}\n` +
            (userMessage ? `*Mensaje / Observaciones:* ${userMessage}` : '');

    const whatsappNumber = "573125964567";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    setTimeout(() => {
      // Reestablecer botón
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      // Intentar abrir en pestaña nueva; si se bloquea, redirigir en la misma pestaña
      const win = window.open(whatsappUrl, '_blank');
      if (!win) {
        window.location.href = whatsappUrl;
      }

      // Crear banner de éxito
      showFormFeedback(`¡Excelente decisión, ${name}! Tu registro ha sido guardado en Google Sheets y tu solicitud fue enviada a WhatsApp.`, 'success');

      // Limpiar formulario y restaurar dinámicos
      form.reset();
      updateAcudienteField();
    }, 600);
  });

  function showFormFeedback(message, type) {
    // Remover feedback previo si existe
    const existingFeedback = document.querySelector('.form-feedback');
    if (existingFeedback) existingFeedback.remove();

    const feedbackEl = document.createElement('div');
    feedbackEl.className = `form-feedback ${type}`;
    feedbackEl.style.marginTop = '20px';
    feedbackEl.style.padding = '16px';
    feedbackEl.style.borderRadius = '8px';
    feedbackEl.style.fontSize = '0.92rem';
    feedbackEl.style.fontWeight = '500';

    if (type === 'success') {
      feedbackEl.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
      feedbackEl.style.border = '1px solid var(--success)';
      feedbackEl.style.color = 'var(--success)';
    } else {
      feedbackEl.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
      feedbackEl.style.border = '1px solid #ef4444';
      feedbackEl.style.color = '#ef4444';
    }

    feedbackEl.textContent = message;
    form.appendChild(feedbackEl);

    // Auto eliminar feedback de éxito después de 8 segundos
    if (type === 'success') {
      setTimeout(() => {
        feedbackEl.style.opacity = '0';
        feedbackEl.style.transition = 'opacity 0.5s ease';
        setTimeout(() => feedbackEl.remove(), 500);
      }, 8000);
    }
  }
}

/**
 * 7. Navegación con Scroll Suave (Smooth Scroll)
 * Mejora la transición al hacer clic en los enlaces del menú
 */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      e.preventDefault();

      // Preseleccionar programa en el formulario si el botón especifica un programa
      const programVal = this.getAttribute('data-program-value');
      if (programVal) {
        const progSelect = document.getElementById('programa-select');
        if (progSelect) {
          progSelect.value = programVal;
          progSelect.dispatchEvent(new Event('change'));
        }
      }
      
      const headerOffset = 90;
      const elementPosition = targetSection.getBoundingClientRect().top;
      const offsetPosition = targetId === '#inicio' 
        ? 0 
        : (elementPosition + window.pageYOffset - headerOffset);

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      if (targetId === '#contacto' || targetId === '#solicitar-admision') {
        setTimeout(() => {
          const firstInput = document.getElementById('nombre') || document.getElementById('programa-select');
          if (firstInput) {
            firstInput.focus({ preventScroll: true });
          }
        }, 600);
      }
    });
  });

  // Si se accede directamente a la URL con el hash #solicitar-admision
  if (window.location.hash === '#solicitar-admision' || window.location.hash === '#contacto') {
    setTimeout(() => {
      const target = document.querySelector(window.location.hash);
      if (target) {
        const headerOffset = 90;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        const firstInput = document.getElementById('nombre') || document.getElementById('programa-select');
        if (firstInput) firstInput.focus({ preventScroll: true });
      }
    }, 400);
  }
}

/**
 * 7b. Scroll Spy para Menú de Navegación Fijo
 * Detecta qué sección está actualmente en pantalla y activa el enlace correspondiente
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('#inicio, #programas, #metodologia, #roadmap, #proyectos, #faq, #contacto');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length === 0 || navLinks.length === 0) return;

  const handleScrollSpy = () => {
    let currentId = '';
    const scrollPosition = window.scrollY || document.documentElement.scrollTop;
    
    // Un margen (offset) de 120px para activar la sección un poco antes de que llegue al borde superior
    const offset = 140;

    sections.forEach(section => {
      // Usar getBoundingClientRect().top + pageYOffset para calcular la posición absoluta exacta con respecto al documento,
      // evitando errores producidos por elementos contenedores con posicionamiento offsetParent relativo.
      const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
      
      if (scrollPosition >= sectionTop - offset) {
        currentId = section.getAttribute('id');
      }
    });

    // Caso especial: si estamos muy arriba (menos de 50px de scroll), forzar 'inicio'
    if (scrollPosition < 50) {
      currentId = 'inicio';
    }

    // Caso especial: si estamos al final de todo el scroll, forzar 'contacto'
    if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 10) {
      currentId = 'contacto';
    }

    if (currentId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentId}`) {
          link.classList.add('active');
        }
      });
    }
  };

  window.addEventListener('scroll', handleScrollSpy);
  window.addEventListener('resize', handleScrollSpy);
  // Llamar al iniciar para establecer la sección correcta según la posición inicial
  handleScrollSpy();
}

/**
 * 8. Visor de Plan de Estudios (PDF) Interactivo
 * Muestra el contenido del plan de estudios en un modal responsivo con controles de navegación,
 * zoom, diseño de alta fidelidad, y descarga directa del PDF real generado por jsPDF.
 */
function initPdfViewer() {
  const buttons = document.querySelectorAll('.btn-plan-estudios');
  if (buttons.length === 0) return;

  // Creamos el contenedor del modal si no existe en el DOM
  let modalBackdrop = document.getElementById('pdfViewerModal');
  if (!modalBackdrop) {
    modalBackdrop = document.createElement('div');
    modalBackdrop.id = 'pdfViewerModal';
    modalBackdrop.className = 'pdf-modal-backdrop';
    modalBackdrop.innerHTML = `
      <div class="pdf-modal-container">
        <!-- Header -->
        <div class="pdf-modal-header">
          <div class="pdf-modal-title-group">
            <span class="pdf-modal-subtitle" id="modalSubtitle">PROGRAMA</span>
            <h3 class="pdf-modal-title" id="modalTitle">Plan de Estudios</h3>
          </div>
          
          <!-- Indicador de Documento Oficial -->
          <div class="pdf-official-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: #10b981; flex-shrink: 0;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span style="color: #e2e8f0; font-weight: 600; font-size: 0.85rem; letter-spacing: 0.03em;">Plan de Estudios Oficial</span>
          </div>

          <div class="pdf-modal-actions">
            <button class="pdf-modal-btn pdf-modal-btn-download" id="modalDownloadBtn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Descargar PDF
            </button>
            <button class="pdf-modal-btn-close" id="modalCloseBtn" aria-label="Cerrar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        </div>

        <!-- Toolbar -->
        <div class="pdf-modal-toolbar">
          <div class="pdf-toolbar-nav">
            <button class="pdf-nav-btn" id="modalPrevPageBtn" aria-label="Página anterior">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <span class="pdf-page-indicator" id="modalPageIndicator">Pág. 1 de 1</span>
            <button class="pdf-nav-btn" id="modalNextPageBtn" aria-label="Siguiente página">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
          <div class="pdf-zoom-controls">
            <button class="pdf-nav-btn" id="modalZoomOutBtn" aria-label="Reducir zoom">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
            <span class="pdf-zoom-val" id="modalZoomVal">100%</span>
            <button class="pdf-nav-btn" id="modalZoomInBtn" aria-label="Aumentar zoom">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
          </div>
        </div>

        <!-- Document Body -->
        <div class="pdf-modal-body" id="modalBody">
          <!-- El contenido de la página se renderiza aquí dinámicamente -->
        </div>
      </div>
    `;
    document.body.appendChild(modalBackdrop);
  }

  // Elementos del modal
  const subtitleEl = modalBackdrop.querySelector('#modalSubtitle');
  const titleEl = modalBackdrop.querySelector('#modalTitle');
  const bodyEl = modalBackdrop.querySelector('#modalBody');
  const prevBtn = modalBackdrop.querySelector('#modalPrevPageBtn');
  const nextBtn = modalBackdrop.querySelector('#modalNextPageBtn');
  const pageIndicator = modalBackdrop.querySelector('#modalPageIndicator');
  const zoomValEl = modalBackdrop.querySelector('#modalZoomVal');
  const zoomInBtn = modalBackdrop.querySelector('#modalZoomInBtn');
  const zoomOutBtn = modalBackdrop.querySelector('#modalZoomOutBtn');
  const closeBtn = modalBackdrop.querySelector('#modalCloseBtn');
  const downloadBtn = modalBackdrop.querySelector('#modalDownloadBtn');
  const tabBtns = modalBackdrop.querySelectorAll('.pdf-tab-btn');
  const toolbarEl = modalBackdrop.querySelector('.pdf-modal-toolbar');

  // Estado del visor
  let currentProgramKey = '';
  let currentProgramData = null;
  let currentPageIndex = 0;
  let zoomLevel = 100;
  let currentViewMode = 'drive'; // Siempre usar la vista de documento oficial (Drive)

  // Abrir modal
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const programKey = btn.getAttribute('data-program');
      if (!programKey || !pdfProgramsData[programKey]) return;

      currentProgramKey = programKey;
      currentProgramData = pdfProgramsData[programKey];
      currentPageIndex = 0;
      zoomLevel = 100;
      currentViewMode = 'drive'; // Siempre usar la vista de documento oficial (Drive)

      subtitleEl.textContent = currentProgramData.subtitle;
      titleEl.textContent = `Plan de Estudios: ${currentProgramData.title}`;
      zoomValEl.textContent = '100%';

      // Mostrar modal
      modalBackdrop.style.display = 'flex';
      setTimeout(() => {
        modalBackdrop.classList.add('active');
        renderCurrentPage();
      }, 10);

      document.body.style.overflow = 'hidden'; // Evitar scroll del fondo
    });
  });

  // Renderizar la página actual en el modal
  function renderCurrentPage() {
    if (!currentProgramData) return;

    if (currentViewMode === 'drive') {
      // Ocultar barra de navegación de páginas/zoom
      toolbarEl.style.display = 'none';

      // Convertir url normal de Drive a url de previsualización incrustable
      let embedUrl = '';
      if (currentProgramData.driveUrl) {
        embedUrl = currentProgramData.driveUrl
          .replace(/\/view\?usp=sharing$/, '/preview')
          .replace(/\/view$/, '/preview')
          .replace(/\/view\?.+$/, '/preview');
      }

      bodyEl.innerHTML = `
        <div class="pdf-iframe-container">
          <div class="pdf-iframe-loader">
            <svg class="animate-spin" width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="animation: rotateClockwise 1s linear infinite; color: #3b82f6; margin-bottom: 8px;">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" style="opacity: 0.25;"></circle>
              <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span style="font-size: 0.9rem; font-weight: 500; color: #94a3b8;">Cargando documento oficial desde Google Drive...</span>
          </div>
          <iframe class="pdf-iframe-view" src="${embedUrl}" allow="autoplay" referrerpolicy="no-referrer"></iframe>
        </div>
      `;
      return;
    }

    // Asegurarse de mostrar la barra de navegación en modo web
    toolbarEl.style.display = 'flex';

    const page = currentProgramData.pages[currentPageIndex];
    const totalPages = currentProgramData.pages.length;
    const accentColor = currentProgramData.color;
    const secondaryColor = currentProgramData.colorSecondary || '#f8fafc';

    // Actualizar indicador de páginas
    pageIndicator.textContent = `Pág. ${currentPageIndex + 1} de ${totalPages}`;
    prevBtn.disabled = currentPageIndex === 0;
    nextBtn.disabled = currentPageIndex === totalPages - 1;

    let pageHTML = '';

    if (page.type === 'cover') {
      // Vista de Portada
      pageHTML = `
        <div class="pdf-page-sheet" style="transform: scale(${zoomLevel / 100}); width: ${100 * (zoomLevel / 100)}%;">
          <div class="pdf-cover-layout">
            <div class="pdf-cover-accent-bar" style="background-color: ${accentColor};"></div>
            
            <div class="pdf-cover-brand">
              <div class="pdf-cover-logo-graphic">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="12" y1="2" x2="12" y2="22"/></svg>
              </div>
              <span style="font-weight: 800; font-size: 0.95rem; letter-spacing: 0.05em; color: #0f172a;">Capacitaciones Nubex</span>
            </div>

            <div>
              <span class="pdf-cover-meta-tag" style="color: ${accentColor};">${page.subtitle}</span>
              <h1 class="pdf-cover-title">${page.title}</h1>
              <p class="pdf-cover-tagline">${page.tagline}</p>
            </div>

            <div class="pdf-cover-illustration-placeholder">
              <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="${accentColor}" stroke-width="1.2" style="opacity: 0.85;">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
                <path d="M6 8l4 4-4 4M15 12h3" stroke-linecap="round"/>
              </svg>
            </div>

            <div>
              <div class="pdf-cover-stats-grid">
                ${page.badges.map(b => `
                  <div class="pdf-cover-stat-card">
                    <div class="pdf-cover-stat-card-title">${b.label}</div>
                    <div class="pdf-cover-stat-card-value">${b.value}</div>
                  </div>
                `).join('')}
              </div>

              <div class="pdf-page-footer">
                <span class="pdf-page-footer-text">${page.footer}</span>
                <span class="pdf-page-footer-num">1</span>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (page.type === 'vision') {
      // Vista de Visión General y Aprendizaje
      pageHTML = `
        <div class="pdf-page-sheet" style="transform: scale(${zoomLevel / 100}); width: ${100 * (zoomLevel / 100)}%;">
          <div class="pdf-page-standard">
            <div class="pdf-page-header">
              <span class="pdf-page-header-logo">Capacitaciones Nubex</span>
              <span class="pdf-page-header-docname">Estructura Curricular Institucional</span>
            </div>

            <div class="pdf-page-content-wrapper">
              <h2 class="pdf-section-title" style="border-left: 4px solid ${accentColor}; padding-left: 12px;">${page.title}</h2>
              <p class="pdf-page-text">${page.text}</p>

              <div class="pdf-objective-box" style="border-left-color: ${accentColor}; background-color: ${secondaryColor};">
                <div class="pdf-objective-title" style="color: ${accentColor};">${page.objectiveTitle}</div>
                <div class="pdf-objective-text">${page.objectiveText}</div>
              </div>

              <h3 class="pdf-roadmap-section-title">${page.roadmapTitle}</h3>
              <div class="pdf-roadmap-list">
                ${page.roadmap.map(step => `
                  <div class="pdf-roadmap-item">
                    <div class="pdf-roadmap-item-bullet-container">
                      <div class="pdf-roadmap-item-bullet" style="background-color: ${accentColor};"></div>
                      <div class="pdf-roadmap-item-line"></div>
                    </div>
                    <div class="pdf-roadmap-item-content">
                      <div class="pdf-roadmap-item-phase" style="color: ${accentColor};">${step.phase}</div>
                      <div class="pdf-roadmap-item-title">${step.title}</div>
                      <div class="pdf-roadmap-item-desc">${step.desc}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="pdf-page-footer">
              <span class="pdf-page-footer-text">${page.footer}</span>
              <span class="pdf-page-footer-num">${currentPageIndex + 1}</span>
            </div>
          </div>
        </div>
      `;
    } else if (page.type === 'modules') {
      // Vista de Módulos Académicos
      pageHTML = `
        <div class="pdf-page-sheet" style="transform: scale(${zoomLevel / 100}); width: ${100 * (zoomLevel / 100)}%;">
          <div class="pdf-page-standard">
            <div class="pdf-page-header">
              <span class="pdf-page-header-logo">Capacitaciones Nubex</span>
              <span class="pdf-page-header-docname">Bloques Formativos</span>
            </div>

            <div class="pdf-page-content-wrapper">
              <h2 class="pdf-section-title" style="border-left: 4px solid ${accentColor}; padding-left: 12px; margin-bottom: 20px;">${page.title}</h2>
              
              <div class="pdf-modules-layout">
                ${page.modules.map(mod => `
                  <div class="pdf-module-card">
                    <div class="pdf-module-meta">
                      <span class="pdf-module-num" style="color: ${accentColor};">${mod.num}</span>
                    </div>
                    <h3 class="pdf-module-title">${mod.title}</h3>
                    <p class="pdf-module-desc">${mod.desc}</p>

                    <div class="pdf-module-grid">
                      <div>
                        <div class="pdf-module-subheading">Aprenderán</div>
                        <div class="pdf-module-topics-list">
                          ${mod.topics.map(t => `<div class="pdf-module-topic-item">${t}</div>`).join('')}
                        </div>
                      </div>
                      <div>
                        <div class="pdf-module-subheading">Herramientas</div>
                        <div class="pdf-module-tools-list">
                          ${mod.tools.map(tool => `<span class="pdf-module-tool-tag">${tool}</span>`).join('')}
                        </div>
                      </div>
                    </div>

                    <div class="pdf-module-project-box" style="border-left-color: ${accentColor};">
                      <span class="pdf-module-project-icon">💡</span>
                      <div class="pdf-module-project-content">
                        <span class="pdf-module-project-title">Proyecto:</span> ${mod.project}
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="pdf-page-footer">
              <span class="pdf-page-footer-text">${page.footer}</span>
              <span class="pdf-page-footer-num">${currentPageIndex + 1}</span>
            </div>
          </div>
        </div>
      `;
    } else if (page.type === 'skills') {
      // Vista de Habilidades y Cobertura
      pageHTML = `
        <div class="pdf-page-sheet" style="transform: scale(${zoomLevel / 100}); width: ${100 * (zoomLevel / 100)}%;">
          <div class="pdf-page-standard">
            <div class="pdf-page-header">
              <span class="pdf-page-header-logo">Capacitaciones Nubex</span>
              <span class="pdf-page-header-docname">Perfil de Competencias & Cobertura</span>
            </div>

            <div class="pdf-page-content-wrapper">
              <h2 class="pdf-section-title" style="border-left: 4px solid ${accentColor}; padding-left: 12px; margin-bottom: 16px;">${page.title}</h2>
              
              <h3 class="pdf-roadmap-section-title" style="margin-bottom: 12px;">${page.skillsTitle}</h3>
              <div class="pdf-skills-grid">
                ${page.skills.map(sk => `<div class="pdf-skill-tag">${sk}</div>`).join('')}
              </div>

              <h3 class="pdf-roadmap-section-title" style="margin-top: 12px; margin-bottom: 12px;">${page.includesTitle}</h3>
              <div class="pdf-includes-list">
                ${page.includes.map(inc => `
                  <div class="pdf-include-card" style="border-left-color: ${accentColor};">
                    <h4 class="pdf-include-title">${inc.title}</h4>
                    <p class="pdf-include-text">${inc.text}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="pdf-page-footer">
              <span class="pdf-page-footer-text">${page.footer}</span>
              <span class="pdf-page-footer-num">${currentPageIndex + 1}</span>
            </div>
          </div>
        </div>
      `;
    } else if (page.type === 'closing') {
      // Vista de Cierre y Contacto
      pageHTML = `
        <div class="pdf-page-sheet" style="transform: scale(${zoomLevel / 100}); width: ${100 * (zoomLevel / 100)}%;">
          <div class="pdf-page-standard">
            <div class="pdf-page-header">
              <span class="pdf-page-header-logo">Capacitaciones Nubex</span>
              <span class="pdf-page-header-docname">Admisiones & Canales Informativos</span>
            </div>

            <div class="pdf-page-content-wrapper" style="justify-content: center;">
              <div class="pdf-closing-banner" style="background-color: #0f172a; border-top: 4px solid ${accentColor};">
                <h3 class="pdf-closing-banner-title">${page.title}</h3>
                <p class="pdf-closing-banner-text">${page.text}</p>
              </div>

              <h3 class="pdf-closing-channels-title">Canales de Atención Directa Capacitaciones Nubex</h3>
              <div class="pdf-closing-channels-grid">
                <div class="pdf-closing-channel-card">
                  <div class="pdf-closing-channel-icon" style="color: ${accentColor};">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                  </div>
                  <span class="pdf-closing-channel-label">Sitio Web</span>
                  <span class="pdf-closing-channel-value" style="font-size: 0.72rem; word-break: break-all;">capacitaciones-nubex.ai.studio</span>
                </div>

                <div class="pdf-closing-channel-card">
                  <div class="pdf-closing-channel-icon" style="color: ${accentColor};">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </div>
                  <span class="pdf-closing-channel-label">Email Corporativo</span>
                  <span class="pdf-closing-channel-value" style="font-size: 0.75rem;">jose@nubex.dev</span>
                </div>

                <div class="pdf-closing-channel-card">
                  <div class="pdf-closing-channel-icon" style="color: ${accentColor};">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                  </div>
                  <span class="pdf-closing-channel-label">WhatsApp</span>
                  <span class="pdf-closing-channel-value" style="font-size: 0.75rem;">+57 (312) 596-4567</span>
                </div>
              </div>
            </div>

            <div class="pdf-page-footer">
              <span class="pdf-page-footer-text">${page.footer}</span>
              <span class="pdf-page-footer-num">${currentPageIndex + 1}</span>
            </div>
          </div>
        </div>
      `;
    }

    bodyEl.innerHTML = pageHTML;
  }

  // Controles de página
  prevBtn.addEventListener('click', () => {
    if (currentPageIndex > 0) {
      currentPageIndex--;
      renderCurrentPage();
      bodyEl.scrollTop = 0;
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentPageIndex < currentProgramData.pages.length - 1) {
      currentPageIndex++;
      renderCurrentPage();
      bodyEl.scrollTop = 0;
    }
  });

  // Controles de Zoom
  zoomInBtn.addEventListener('click', () => {
    if (zoomLevel < 150) {
      zoomLevel += 10;
      zoomValEl.textContent = `${zoomLevel}%`;
      const sheet = bodyEl.querySelector('.pdf-page-sheet');
      if (sheet) {
        sheet.style.transform = `scale(${zoomLevel / 100})`;
        sheet.style.width = `${100 * (zoomLevel / 100)}%`;
      }
    }
  });

  zoomOutBtn.addEventListener('click', () => {
    if (zoomLevel > 80) {
      zoomLevel -= 10;
      zoomValEl.textContent = `${zoomLevel}%`;
      const sheet = bodyEl.querySelector('.pdf-page-sheet');
      if (sheet) {
        sheet.style.transform = `scale(${zoomLevel / 100})`;
        sheet.style.width = `${100 * (zoomLevel / 100)}%`;
      }
    }
  });

  // Cerrar modal
  const closeModal = () => {
    modalBackdrop.classList.remove('active');
    document.body.style.overflow = ''; // Restaurar scroll
    setTimeout(() => {
      modalBackdrop.style.display = 'none';
      bodyEl.innerHTML = '';
    }, 300);
  };

  closeBtn.addEventListener('click', closeModal);

  // Cerrar haciendo clic fuera del contenedor
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop || e.target === modalBackdrop.querySelector('.pdf-modal-body')) {
      closeModal();
    }
  });

  // Descargar PDF
  downloadBtn.addEventListener('click', () => {
    if (!currentProgramData || !currentProgramData.driveUrl) return;

    // Cambiar estado del botón temporalmente
    const origHTML = downloadBtn.innerHTML;
    downloadBtn.disabled = true;
    downloadBtn.innerHTML = `
      <svg class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="animation: rotateClockwise 1s linear infinite; margin-right: 4px; display: inline-block; vertical-align: middle;">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" style="opacity: 0.25;"></circle>
        <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg> Abriendo Drive...
    `;

    setTimeout(() => {
      window.open(currentProgramData.driveUrl, '_blank');
      downloadBtn.disabled = false;
      downloadBtn.innerHTML = origHTML;
    }, 400);
  });
}

/**
 * Genera y descarga un documento PDF real de alta calidad utilizando jsPDF
 * @param {string} programKey - Identificador del programa ('exploradores', 'creadores', 'developers', 'academia')
 */
function generatePdfDocument(programKey) {
  const data = pdfProgramsData[programKey];
  if (!data) return;

  // Crear documento A4 (210 x 297 mm)
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const primaryColor = data.color; // Hex
  // Convertir Hex a RGB para jsPDF
  const r = parseInt(primaryColor.slice(1, 3), 16);
  const g = parseInt(primaryColor.slice(3, 5), 16);
  const b = parseInt(primaryColor.slice(5, 7), 16);

  let pageNum = 1;

  // Helper para dibujar Cabecera estándar (a partir de la página 2)
  const drawStandardHeader = (docInstance, docTitle) => {
    docInstance.setFont('helvetica', 'bold');
    docInstance.setFontSize(8);
    docInstance.setTextColor(15, 23, 42); // slate-900
    docInstance.text("Capacitaciones Nubex", 20, 15);
    
    docInstance.setFont('helvetica', 'normal');
    docInstance.setTextColor(100, 116, 139); // slate-500
    docInstance.text(docTitle, 190, 15, { align: 'right' });

    docInstance.setDrawColor(226, 232, 240); // slate-200
    docInstance.setLineWidth(0.4);
    docInstance.line(20, 18, 190, 18);
  };

  // Helper para dibujar Pie de página estándar
  const drawStandardFooter = (docInstance, totalPages) => {
    docInstance.setDrawColor(226, 232, 240);
    docInstance.setLineWidth(0.4);
    docInstance.line(20, 280, 190, 280);

    docInstance.setFont('helvetica', 'normal');
    docInstance.setFontSize(7.5);
    docInstance.setTextColor(148, 163, 184); // slate-400
    docInstance.text("Exploradores Digitales · Catálogo Institucional", 20, 285);
    docInstance.text(`Pág. ${pageNum} de ${totalPages}`, 190, 285, { align: 'right' });
    pageNum++;
  };

  const totalPagesCount = data.pages.length;

  data.pages.forEach((page, index) => {
    if (index > 0) {
      doc.addPage();
    }

    if (page.type === 'cover') {
      // 1. Cabecera decorativa
      doc.setFillColor(r, g, b);
      doc.rect(0, 0, 210, 8, 'F');

      // 2. Marca e icono Nubex Oficial
      doc.setFillColor(15, 23, 42); // slate-900
      doc.roundedRect(20, 24, 14, 14, 2.5, 2.5, 'F');
      
      // Letra N cyan / azul en la caja
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(56, 189, 248); // cyan-400
      doc.text("N", 24.5, 34);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(15, 23, 42);
      doc.text("Capacitaciones NUBEX", 38, 30);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(2, 132, 199); // cyan-600
      doc.text("SOFTWARE & CLOUD", 38, 35);

      // 3. Subtítulo decorativo
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(r, g, b);
      doc.text(page.subtitle, 20, 70);

      // 4. Título Principal
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(26);
      doc.setTextColor(15, 23, 42);
      
      // Separar título si es muy largo
      const splitTitle = doc.splitTextToSize(page.title, 170);
      doc.text(splitTitle, 20, 82);
      const titleHeight = splitTitle.length * 10;

      // 5. Eslogan
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(13);
      doc.setTextColor(71, 85, 105); // slate-600
      doc.text(page.tagline, 20, 84 + titleHeight);

      // 6. Ilustración del código (Caja con sintaxis simulada)
      const illusY = 100 + titleHeight;
      doc.setFillColor(248, 250, 252); // slate-50
      doc.setDrawColor(226, 232, 240); // slate-200
      doc.setLineWidth(0.5);
      doc.roundedRect(20, illusY, 170, 70, 4, 4, 'FD');

      // Dibujar botones del IDE
      doc.setFillColor(239, 68, 68); // rojo
      doc.circle(28, illusY + 8, 2, 'F');
      doc.setFillColor(245, 158, 11); // amarillo
      doc.circle(34, illusY + 8, 2, 'F');
      doc.setFillColor(16, 185, 129); // verde
      doc.circle(40, illusY + 8, 2, 'F');

      // Líneas de código falsas
      doc.setFont('courier', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      doc.text("class Nubex {", 26, illusY + 22);
      doc.setTextColor(r, g, b);
      doc.text("  constructor() {", 26, illusY + 28);
      doc.setTextColor(100, 116, 139);
      doc.text(`    this.programa = "${data.title}";`, 26, illusY + 34);
      doc.text(`    this.grupo_edad = "${data.age}";`, 26, illusY + 40);
      doc.text(`    this.metodo = "${data.methodology}";`, 26, illusY + 46);
      doc.setTextColor(r, g, b);
      doc.text("  }", 26, illusY + 52);
      doc.setTextColor(15, 23, 42);
      doc.text("}", 26, illusY + 58);

      // Volver a helvetica
      doc.setFont('helvetica', 'normal');

      // 7. Tarjetas de Estadísticas en el pie
      const statY = illusY + 82;
      const cardWidth = 52;
      const cardHeight = 22;

      page.badges.forEach((b, idx) => {
        const cardX = 20 + idx * 59;
        // Fondo tarjeta
        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(226, 232, 240);
        doc.roundedRect(cardX, statY, cardWidth, cardHeight, 3, 3, 'FD');

        // Texto etiqueta
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(100, 116, 139);
        doc.text(b.label, cardX + 6, statY + 7);

        // Texto valor
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(15, 23, 42);
        doc.text(b.value, cardX + 6, statY + 15);
      });

      // 8. Footer
      drawStandardFooter(doc, totalPagesCount);

    } else if (page.type === 'vision') {
      drawStandardHeader(doc, "Estructura Curricular Institucional");

      // Título de Sección
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(15, 23, 42);
      doc.text(page.title, 20, 32);

      // Línea de acento
      doc.setFillColor(r, g, b);
      doc.rect(20, 36, 15, 1.5, 'F');

      // Texto Visión
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85); // slate-700
      const splitVision = doc.splitTextToSize(page.text, 170);
      doc.text(splitVision, 20, 44);
      const visionHeight = splitVision.length * 5.5;

      // Caja Objetivo
      const objY = 50 + visionHeight;
      doc.setFillColor(248, 250, 252); // fondo claro
      doc.roundedRect(20, objY, 170, 24, 3, 3, 'F');
      // Línea acento lateral
      doc.setFillColor(r, g, b);
      doc.rect(20, objY, 1.5, 24, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(r, g, b);
      doc.text(page.objectiveTitle.toUpperCase(), 25, objY + 7);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      const splitObjText = doc.splitTextToSize(page.objectiveText, 160);
      doc.text(splitObjText, 25, objY + 14);

      // Ruta de Aprendizaje (Timeline)
      const roadmapY = objY + 36;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text(page.roadmapTitle, 20, roadmapY);

      let stepY = roadmapY + 10;
      page.roadmap.forEach((step, idx) => {
        // Círculo decorativo
        doc.setFillColor(r, g, b);
        doc.circle(23, stepY + 2, 2, 'F');

        // Línea vertical que une círculos
        if (idx < page.roadmap.length - 1) {
          doc.setDrawColor(203, 213, 225); // slate-300
          doc.setLineWidth(0.8);
          doc.line(23, stepY + 4, 23, stepY + 20);
        }

        // Contenido del paso
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(r, g, b);
        doc.text(step.phase, 29, stepY + 1);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(15, 23, 42);
        doc.text(step.title, 29, stepY + 5.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(71, 85, 105);
        const splitDesc = doc.splitTextToSize(step.desc, 155);
        doc.text(splitDesc, 29, stepY + 10.5);

        stepY += 18;
      });

      drawStandardFooter(doc, totalPagesCount);

    } else if (page.type === 'modules') {
      drawStandardHeader(doc, "Bloques Formativos");

      // Título de Sección
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      doc.setTextColor(15, 23, 42);
      doc.text(page.title, 20, 32);

      doc.setFillColor(r, g, b);
      doc.rect(20, 36, 15, 1.5, 'F');

      let cardY = 44;
      page.modules.forEach(mod => {
        // Dibujar tarjeta del módulo
        doc.setFillColor(250, 250, 250);
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.4);
        doc.roundedRect(20, cardY, 170, 96, 3, 3, 'FD');

        // Número de módulo
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(r, g, b);
        doc.text(mod.num, 26, cardY + 8);

        // Título del módulo
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11.5);
        doc.setTextColor(15, 23, 42);
        doc.text(mod.title, 26, cardY + 14);

        // Descripción
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(71, 85, 105);
        const splitModDesc = doc.splitTextToSize(mod.desc, 158);
        doc.text(splitModDesc, 26, cardY + 20);

        // Grilla (Temas y Herramientas)
        const gridY = cardY + 34;

        // Subtítulos de Grilla
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(100, 116, 139);
        doc.text("APRENDERÁN", 26, gridY);
        doc.text("HERRAMIENTAS", 110, gridY);

        // Contenido Temas (Bullets)
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(51, 65, 85);
        mod.topics.forEach((topic, tIdx) => {
          doc.text(`*  ${topic}`, 26, gridY + 5 + (tIdx * 4.5));
        });

        // Contenido Herramientas (Tags)
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(15, 23, 42);
        mod.tools.forEach((tool, tIdx) => {
          const toolY = gridY + 4 + (tIdx * 5.5);
          doc.setFillColor(241, 245, 249);
          doc.setDrawColor(203, 213, 225);
          doc.roundedRect(110, toolY, 48, 4.5, 1, 1, 'FD');
          doc.text(tool, 113, toolY + 3.5);
        });

        // Proyecto Final Destacado
        const projY = cardY + 77;
        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(226, 232, 240);
        doc.roundedRect(26, projY, 158, 12, 2, 2, 'FD');
        
        doc.setFillColor(r, g, b);
        doc.rect(26, projY, 1.5, 12, 'F'); // acento lateral

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(r, g, b);
        doc.text("PROYECTO FINAL:", 31, projY + 7.5);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(15, 23, 42);
        const splitProj = doc.splitTextToSize(mod.project, 115);
        doc.text(splitProj, 63, projY + 7.5);

        cardY += 105;
      });

      drawStandardFooter(doc, totalPagesCount);

    } else if (page.type === 'skills') {
      drawStandardHeader(doc, "Perfil de Competencias & Cobertura");

      // Título de Sección
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      doc.setTextColor(15, 23, 42);
      doc.text(page.title, 20, 32);

      doc.setFillColor(r, g, b);
      doc.rect(20, 36, 15, 1.5, 'F');

      // 1. Habilidades que desarrollarán (Badges en cuadrícula)
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(15, 23, 42);
      doc.text(page.skillsTitle, 20, 46);

      let badgeX = 20;
      let badgeY = 52;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);

      page.skills.forEach((sk, sIdx) => {
        // Dibujar tag
        const textWidth = doc.getTextWidth(sk) + 6;
        if (badgeX + textWidth > 190) {
          badgeX = 20;
          badgeY += 8;
        }

        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(226, 232, 240);
        doc.roundedRect(badgeX, badgeY, textWidth, 6, 1.5, 1.5, 'FD');
        doc.text(sk, badgeX + 3, badgeY + 4.2);

        badgeX += textWidth + 4;
      });

      // 2. ¿Qué incluye el programa? (Tarjetas informativas)
      const includeStartY = badgeY + 18;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(15, 23, 42);
      doc.text(page.includesTitle, 20, includeStartY);

      let cardY = includeStartY + 6;
      page.includes.forEach(inc => {
        doc.setFillColor(248, 250, 252);
        doc.roundedRect(20, cardY, 170, 18, 2, 2, 'F');

        // Línea acento lateral
        doc.setFillColor(r, g, b);
        doc.rect(20, cardY, 1.2, 18, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(15, 23, 42);
        doc.text(inc.title, 24, cardY + 5.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(71, 85, 105);
        const splitIncText = doc.splitTextToSize(inc.text, 160);
        doc.text(splitIncText, 24, cardY + 11.5);

        cardY += 23;
      });

      drawStandardFooter(doc, totalPagesCount);

    } else if (page.type === 'closing') {
      drawStandardHeader(doc, "Admisiones & Canales Informativos");

      // Banner Principal de Al Finalizar...
      doc.setFillColor(15, 23, 42); // slate-900
      doc.roundedRect(20, 32, 170, 75, 4, 4, 'F');

      // Línea acento superior del banner
      doc.setFillColor(r, g, b);
      doc.rect(20, 32, 170, 2, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(255, 255, 255);
      doc.text(page.title, 30, 48);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(203, 213, 225); // slate-300
      const splitClosingText = doc.splitTextToSize(page.text, 150);
      doc.text(splitClosingText, 30, 58, { lineHeightFactor: 1.4 });

      // Canales de atención
      const channelsTitleY = 124;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text("Canales de Atención Directa Capacitaciones Nubex", 105, channelsTitleY, { align: 'center' });

      // 3 Bloques de contacto
      const chY = channelsTitleY + 10;
      const chWidth = 52;
      const chHeight = 40;

      const channels = [
        { label: "SITIO WEB OFICIAL", val: "www.nubex.dev", desc: "Software & Cloud" },
        { label: "EMAIL CORPORATIVO", val: "jose@nubex.dev", desc: "Atención General" },
        { label: "WHATSAPP", val: "+57 (312) 596-4567", desc: "Admisiones Inmediatas" }
      ];

      channels.forEach((ch, idx) => {
        const chX = 20 + idx * 59;
        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(226, 232, 240);
        doc.roundedRect(chX, chY, chWidth, chHeight, 3, 3, 'FD');

        // Línea decorativa
        doc.setFillColor(r, g, b);
        doc.rect(chX + 18, chY + 6, 16, 1, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(100, 116, 139);
        doc.text(ch.label, chX + chWidth/2, chY + 14, { align: 'center' });

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.2);
        doc.setTextColor(15, 23, 42);
        const splitVal = doc.splitTextToSize(ch.val, chWidth - 6);
        doc.text(splitVal, chX + chWidth/2, chY + 22, { align: 'center' });

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.5);
        doc.setTextColor(148, 163, 184);
        doc.text(ch.desc, chX + chWidth/2, chY + 34, { align: 'center' });
      });

      // Derechos de Autor en el fondo
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(148, 163, 184);
      doc.text("© 2026 Capacitaciones Nubex. Todos los derechos reservados.", 105, chY + 65, { align: 'center' });
      doc.text("Toda la información académica contenida en este documento responde al ciclo de formación vigente.", 105, chY + 70, { align: 'center' });

      drawStandardFooter(doc, totalPagesCount);
    }
  });

  // Guardar archivo descargable
  doc.save(`Plan_de_Estudios_Capacitaciones_Nubex_${data.title.replace(/\s+/g, '_')}.pdf`);
}

/**
 * =========================================
 * RASTREO EN SEGUNDO PLANO - TRÁFICO WEB Y WHATSAPP
 * =========================================
 */

let cachedGeoPosition = null;
let cachedIpData = null;
let gpsPromise = null;
let ipPromise = null;

/**
 * Obtiene o crea un ID de Sesión de Visitante único (guardado en sessionStorage)
 * para conectar la visita a la web con la acción posterior en el botón de WhatsApp.
 */
function getSessionRefId() {
  let sessionId = sessionStorage.getItem('nubex_session_id');
  if (!sessionId) {
    const randomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
    sessionId = `VISIT-${randomCode}`;
    sessionStorage.setItem('nubex_session_id', sessionId);
  }
  return sessionId;
}

/**
 * Detección detallada del tipo de dispositivo y sistema operativo
 */
function detectDevice() {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return 'Móvil (Android)';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'Móvil (iOS)';
  if (/Mobi/i.test(ua)) return 'Móvil';
  if (/Macintosh/i.test(ua)) return 'Escritorio (macOS)';
  if (/Windows/i.test(ua)) return 'Escritorio (Windows)';
  if (/Linux/i.test(ua)) return 'Escritorio (Linux)';
  return 'Escritorio';
}

/**
 * Obtiene los metadatos de red e inspecciona presencia de VPN/Proxy/Datacenter
 */
function fetchIpData() {
  if (cachedIpData) return Promise.resolve(cachedIpData);
  if (ipPromise) return ipPromise;

  ipPromise = (async () => {
    let result = {
      ip: 'No disponible',
      country_name: 'No disponible',
      region: 'No disponible',
      city: 'No disponible',
      org: 'No disponible',
      isp: 'No disponible',
      latitude: null,
      longitude: null,
      isVpn: false,
      detallesVpn: ''
    };

    // 1. Intentar con ipwho.is (incluye flags directos de vpn, proxy, tor, hosting)
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const res = await fetch('https://ipwho.is/', { signal: controller.signal });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data && data.success !== false) {
          result.ip = data.ip || result.ip;
          result.country_name = data.country || result.country_name;
          result.region = data.region || result.region;
          result.city = data.city || result.city;
          result.isp = data.connection?.isp || data.isp || result.isp;
          result.org = data.connection?.org || data.org || result.org;
          result.latitude = data.latitude || result.latitude;
          result.longitude = data.longitude || result.longitude;

          const sec = data.security || {};
          if (sec.vpn || sec.proxy || sec.tor || sec.hosting || sec.anonymous) {
            result.isVpn = true;
            const flags = [];
            if (sec.vpn) flags.push('VPN');
            if (sec.proxy) flags.push('Proxy');
            if (sec.tor) flags.push('Tor');
            if (sec.hosting) flags.push('Hosting/Datacenter');
            result.detallesVpn = flags.join(' / ');
          }
        }
      }
    } catch (e) {
      console.warn('Consulta a ipwho.is falló o tuvo timeout:', e);
    }

    // 2. Si no se obtuvo la IP o para respaldo, consultar ipapi.co
    if (result.ip === 'No disponible') {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500);
        const ipRes = await fetch('https://ipapi.co/json/', { signal: controller.signal });
        clearTimeout(timeoutId);
        if (ipRes.ok) {
          const data = await ipRes.json();
          result.ip = data.ip || result.ip;
          result.country_name = data.country_name || result.country_name;
          result.region = data.region || result.region;
          result.city = data.city || result.city;
          result.org = data.org || data.asn || result.org;
          result.isp = data.org || data.asn || result.isp;
          result.latitude = data.latitude || result.latitude;
          result.longitude = data.longitude || result.longitude;
        }
      } catch (err) {
        console.warn('Metadatos de red (ipapi.co) no obtenidos:', err);
      }
    }

    // 3. Verificación secundaria con proxycheck.io (API especializada gratuita)
    if (result.ip && result.ip !== 'No disponible' && !result.isVpn) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000);
        const pcRes = await fetch(`https://proxycheck.io/v2/${result.ip}?vpn=1`, { signal: controller.signal });
        clearTimeout(timeoutId);
        if (pcRes.ok) {
          const pcData = await pcRes.json();
          const ipInfo = pcData[result.ip];
          if (ipInfo && ipInfo.proxy === 'yes') {
            result.isVpn = true;
            result.detallesVpn = `Detección ProxyCheck (${ipInfo.type || 'VPN/Proxy'})`;
          }
        }
      } catch (e) {
        // Ignorar fallos de la API secundaria
      }
    }

    // 4. Inspección heurística exhaustiva por palabras clave en ISP / Org / País
    const textToCheck = `${result.isp} ${result.org}`.toLowerCase();
    const vpnKeywords = [
      'estnoc', 'estnoc-global', 'estnoc.ee', 'vpn', 'proxy', 'hosting', 'datacenter', 'data center',
      'tor ', 'm247', 'ovh', 'digitalocean', 'linode', 'aws', 'amazon.com', 'azure', 'microsoft corporation',
      'google cloud', 'google llc', 'cloudflare', 'expressvpn', 'nordvpn', 'surfshark', 'proton', 'mullvad',
      'private internet access', 'pia ', 'cyberghost', 'windscribe', 'vyprvpn', 'hide.me', 'ipvanish',
      'zenmate', 'purevpn', 'ivpn', 'tunnelbear', 'hotspot shield', 'fastly', 'akamai', 'hetzner', 'vultr',
      'choopa', 'leaseweb', 'cogent', 'clouvider', 'datacamp', 'packethub', 'frantech', 'privex', 'tzulo',
      'hostinger', 'scaleway', 'contabo', 'vps', 'server', 'rackspace', 'interserver', 'hostgator',
      'bluehost', 'ionos', 'godaddy', 'starkindustries', 'blazingfast', 'cherryservers', 'pq hosting',
      'serverius', 'hostkey', 'ipvolume', 'buyvm', 'softlayer', 'stardust', 'ovhcloud', 'noc'
    ];

    const keywordMatch = vpnKeywords.find(kw => textToCheck.includes(kw));
    if (keywordMatch) {
      result.isVpn = true;
      if (!result.detallesVpn) {
        result.detallesVpn = `Proveedor VPN / Datacenter (${keywordMatch.toUpperCase()})`;
      } else if (!result.detallesVpn.includes(keywordMatch.toUpperCase())) {
        result.detallesVpn += ` [${keywordMatch.toUpperCase()}]`;
      }
    }

    cachedIpData = result;
    return result;
  })();

  return ipPromise;
}

/**
 * Solicita geolocalización GPS al navegador reutilizando la promesa existente si está en curso
 */
function requestGPS(timeoutMs = 10000) {
  if (cachedGeoPosition) return Promise.resolve(cachedGeoPosition);

  if (!('geolocation' in navigator)) return Promise.resolve(null);

  if (gpsPromise) {
    return Promise.race([
      gpsPromise,
      new Promise(resolve => setTimeout(() => resolve(cachedGeoPosition), timeoutMs))
    ]);
  }

  gpsPromise = new Promise((resolve) => {
    let resolved = false;
    const timer = setTimeout(() => {
      if (!resolved) {
        resolved = true;
        resolve(cachedGeoPosition);
      }
    }, timeoutMs);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (!resolved) {
          resolved = true;
          clearTimeout(timer);
          cachedGeoPosition = pos;
          resolve(pos);
        }
      },
      (err) => {
        console.warn('GPS no otorgado o rechazado:', err ? err.message : 'Desconocido');
        if (!resolved) {
          resolved = true;
          clearTimeout(timer);
          resolve(null);
        }
      },
      { enableHighAccuracy: true, timeout: timeoutMs, maximumAge: 300000 }
    );
  });

  return gpsPromise;
}

/**
 * Recopila todos los datos de red, GPS e IP del visitante
 */
async function buildTrackingPayload(tipo, extraParams = {}, maxGpsWaitMs = 10000) {
  const sessionRefId = getSessionRefId();
  const origen = window.location.href;
  const dispositivo = detectDevice();

  // Solicitar GPS e IP de forma simultánea con el tiempo de espera configurado
  const [geoPos, ipData] = await Promise.all([
    requestGPS(maxGpsWaitMs),
    fetchIpData()
  ]);

  let ip = ipData?.ip || 'No disponible';
  let pais = ipData?.country_name || 'No disponible';
  let departamento = ipData?.region || 'No disponible';
  let ciudad = ipData?.city || 'No disponible';
  let isp = ipData?.org || ipData?.asn || 'No disponible';

  let ipLat = (ipData && typeof ipData.latitude === 'number' && !isNaN(ipData.latitude) && ipData.latitude !== 0) ? ipData.latitude : null;
  let ipLng = (ipData && typeof ipData.longitude === 'number' && !isNaN(ipData.longitude) && ipData.longitude !== 0) ? ipData.longitude : null;

  let tipoUbicacion = 'IP (Aproximada)';
  let latitud = 'No otorgada';
  let longitud = 'No otorgada';
  let precision = 'Aproximada por IP/Red';
  let mapaCoordenadas = 'No disponible';

  if (geoPos && geoPos.coords && typeof geoPos.coords.latitude === 'number') {
    tipoUbicacion = 'GPS (Alta precisión)';
    latitud = Number(geoPos.coords.latitude).toFixed(7);
    longitud = Number(geoPos.coords.longitude).toFixed(7);
    precision = `${Math.round(geoPos.coords.accuracy)}m`;
    mapaCoordenadas = `https://www.google.com/maps?q=${latitud},${longitud}`;
  } else if (ipLat !== null && ipLng !== null) {
    latitud = Number(ipLat).toFixed(7);
    longitud = Number(ipLng).toFixed(7);
    mapaCoordenadas = `https://www.google.com/maps?q=${latitud},${longitud}`;
  }

  return {
    tipo: tipo,
    sessionRefId: sessionRefId,
    refId: extraParams.refId || sessionRefId,
    programa: extraParams.programa || 'General / Web Float',
    tipoUbicacion: tipoUbicacion,
    mapaCoordenadas: mapaCoordenadas,
    mapa: mapaCoordenadas,
    coordenadas: (latitud !== 'No otorgada') ? `${latitud}, ${longitud}` : 'No disponible',
    latitud: latitud,
    longitud: longitud,
    precision: precision,
    ip: ip,
    pais: pais,
    country: pais,
    departamento: departamento,
    region: departamento,
    ciudad: ciudad,
    city: ciudad,
    isp: isp,
    proveedorIsp: isp,
    dispositivo: dispositivo,
    origen: origen,
    paginaUtm: origen,
    isVpn: ipData?.isVpn || false,
    detallesVpn: ipData?.detallesVpn || '',
    ...extraParams
  };
}

/**
 * Envía el payload a Apps Script usando fetch con keepalive para garantizar la entrega
 * sin duplicar la petición.
 */
function sendWebhookPayload(payload) {
  const jsonBody = JSON.stringify(payload);

  try {
    fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: jsonBody
    }).catch(err => console.error('Error al enviar webhook (fetch):', err));
  } catch (err) {
    console.warn('Error enviando con fetch, intentando con sendBeacon:', err);
    if (navigator.sendBeacon) {
      try {
        const blob = new Blob([jsonBody], { type: 'text/plain;charset=utf-8' });
        navigator.sendBeacon(APPS_SCRIPT_URL, blob);
      } catch (beaconErr) {
        console.error('Error enviando con sendBeacon:', beaconErr);
      }
    }
  }
}

/**
 * 1. TRÁFICO WEB AUTOMÁTICO AL CARGAR LA PÁGINA
 * Evalúa presencia de VPN/Proxy, solicita GPS/IP e informa a Google Apps Script
 */
async function initTrafficTracker() {
  try {
    const payload = await buildTrackingPayload('trafico_web', {}, 10000);
    if (payload.isVpn) {
      payload.tipo = 'trafico_vpn';
      console.warn('⚠️ Visita con VPN/Proxy/Hosting detectada:', payload.detallesVpn);
    }
    sendWebhookPayload(payload);
    console.log('Tráfico web automático registrado (Session ID:', payload.sessionRefId, '):', payload);
  } catch (err) {
    console.warn('No se pudo completar el rastreo automático de tráfico:', err);
  }
}

/**
 * 2. RASTREO AL HACER CLIC EN EL BOTÓN FLOTANTE DE WHATSAPP
 * Reutiliza la ubicación e IP ya obtenidas y vincula el ID de sesión del usuario.
 */
function initWhatsAppFloatTracker() {
  const floatBtn = document.querySelector('.whatsapp-float');
  if (!floatBtn) return;

  // Precalentamiento de GPS si el usuario pasa el mouse o toca el botón antes de hacer clic
  const prewarmGPS = () => requestGPS(4000);
  floatBtn.addEventListener('mouseenter', prewarmGPS, { once: true });
  floatBtn.addEventListener('touchstart', prewarmGPS, { once: true });

  floatBtn.addEventListener('click', async (e) => {
    e.preventDefault();

    const sessionRefId = getSessionRefId();
    const randomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
    const clickRefId = `REF-${randomCode}`;
    const fullRefId = `${clickRefId} (${sessionRefId})`;

    // Mensaje estructurado profesional para el asesor
    const mensajeWA = `¡Hola! 👋 Vengo desde el sitio web de Capacitaciones Nubex y me gustaría recibir información personalizada sobre sus programas educativos.\n\n📌 Código de referencia: ${clickRefId} (ID Visita: ${sessionRefId})`;
    const cleanNumber = NUMERO_ASESOR_WA.replace(/\D/g, '');
    const waUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(mensajeWA)}`;

    // Construir el payload con un timeout muy rápido (1000ms máx si la GPS aún no resolvía)
    const programa = floatBtn.dataset.programa || 'General / Web Float';
    const payload = await buildTrackingPayload('click_whatsapp', {
      refId: fullRefId,
      sessionRefId: sessionRefId,
      programa: programa
    }, 1000);

    // Enviar los datos inmediatamente con keepalive + sendBeacon
    sendWebhookPayload(payload);
    console.log('Rastreo Clic WhatsApp registrado (Ref:', clickRefId, 'Session:', sessionRefId, '):', payload);

    // Abrir WhatsApp en nueva ventana/pestaña
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}

// Inicialización de la aplicación cuando el DOM esté listo
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp);
  } else {
    startApp();
  }
}


