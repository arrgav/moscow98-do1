/* =====================================================================
   ДО № 1 — ЦОиС «Москва-98»
   Минимальный JavaScript для интерактивных элементов:
     1. Интерактивный фон (курсор и тач меняют CSS-переменные)
     2. Состояние шапки при скролле
     3. Мобильное меню
     4. Липкий CTA на мобильных
     5. Валидация и отправка формы (редирект на Google-форму)

   Никаких зависимостей: vanilla JS, ES2020+.
   ===================================================================== */
(function () {
  'use strict';

  const ENROLL_URL = 'https://forms.gle/3SGP6vu5XRc3QVpL7';

  /* ---------- 1. Интерактивный фон ---------- */
  const bgSpot = document.querySelector('.bg__spot');
  if (bgSpot) {
    let targetX = 50;
    let targetY = 35;
    let currentX = 50;
    let currentY = 35;
    let rafId = null;

    const animate = () => {
      // Лёгкая интерполяция, чтобы «прожектор» плавно догонял курсор
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      bgSpot.style.setProperty('--mx', currentX.toFixed(2) + '%');
      bgSpot.style.setProperty('--my', currentY.toFixed(2) + '%');

      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const setTarget = (x, y) => {
      targetX = (x / window.innerWidth) * 100;
      targetY = (y / window.innerHeight) * 100;
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    window.addEventListener(
      'mousemove',
      (e) => setTarget(e.clientX, e.clientY),
      { passive: true },
    );

    window.addEventListener(
      'touchmove',
      (e) => {
        const t = e.touches[0];
        if (t) setTarget(t.clientX, t.clientY);
      },
      { passive: true },
    );
  }

  /* ---------- 2. Состояние шапки при скролле ---------- */
  const header = document.querySelector('[data-header]');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 3. Мобильное меню ---------- */
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const mobileNav = document.getElementById('mobileNav');
  if (menuBtn && mobileNav) {
    const setOpen = (open) => {
      mobileNav.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => {
      setOpen(mobileNav.hidden);
    });
    // Закрытие по клику на пункт
    mobileNav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => setOpen(false)),
    );
  }

  /* ---------- 4. Липкий CTA ---------- */
  const stickyCta = document.querySelector('[data-sticky-cta]');
  if (stickyCta) {
    const toggle = () => {
      stickyCta.hidden = window.scrollY <= 600;
    };
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
  }

  /* ---------- 5. Форма заявки ---------- */
  const form = document.querySelector('[data-form]');
  if (form) {
    const errorBox = form.querySelector('[data-form-error]');
    const successBox = form.querySelector('[data-form-success]');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const consent = data.get('consent') === 'on';

      if (name.length < 2 || phone.length < 6 || !consent) {
        if (errorBox) {
          errorBox.textContent =
            'Заполните имя, телефон и подтвердите согласие на обработку данных.';
          errorBox.hidden = false;
        }
        return;
      }

      if (errorBox) errorBox.hidden = true;

      // TODO: интеграция с бекендом / CRM на стороне разработчиков сайта.
      // Сейчас — открываем официальную Google-форму с заполненными данными.
      window.open(ENROLL_URL, '_blank', 'noopener');
      if (successBox) successBox.hidden = false;
      form.reset();
    });
  }
})();
