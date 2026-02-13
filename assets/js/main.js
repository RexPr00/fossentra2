document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.bar-fill').forEach((bar) => {
        bar.style.width = bar.dataset.width + '%';
      });
      barObserver.unobserve(entry.target);
    });
  }, { threshold: 0.35 });

  document.querySelectorAll('[data-animated-bars]').forEach((section) => barObserver.observe(section));

  const counters = document.querySelectorAll('[data-counter]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target || '0');
      const suffix = el.dataset.suffix || '';
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 70));
      const tick = () => {
        current += step;
        if (current >= target) {
          el.textContent = `${target.toLocaleString()}${suffix}`;
          return;
        }
        el.textContent = `${current.toLocaleString()}${suffix}`;
        requestAnimationFrame(tick);
      };
      tick();
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach((counter) => counterObserver.observe(counter));

  const menuBtn = document.querySelector('[data-menu-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
    document.addEventListener('click', (event) => {
      if (!navLinks.contains(event.target) && !menuBtn.contains(event.target)) navLinks.classList.remove('open');
    });
  }

  const langBox = document.querySelector('[data-lang-switcher]');
  if (langBox) {
    const langBtn = langBox.querySelector('[data-lang-btn]');
    const menu = langBox.querySelector('[data-lang-menu]');
    langBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      menu.classList.toggle('open');
    });
    document.addEventListener('click', (event) => {
      if (!langBox.contains(event.target)) menu.classList.remove('open');
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const forms = document.querySelectorAll('[data-investor-form]');
  forms.forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;
      const name = form.querySelector('input[name="name"]');
      const email = form.querySelector('input[name="email"]');
      const phone = form.querySelector('input[name="phone"]');
      const fields = [name, email, phone];
      form.querySelectorAll('small[data-error]').forEach((el) => (el.textContent = ''));

      fields.forEach((field) => {
        const error = form.querySelector(`small[data-error="${field.name}"]`);
        if (!field.value.trim()) {
          error.textContent = field.dataset.required;
          valid = false;
        }
      });

      if (email.value && !/^\S+@\S+\.\S+$/.test(email.value.trim())) {
        form.querySelector('small[data-error="email"]').textContent = email.dataset.invalid;
        valid = false;
      }

      if (valid) {
        form.querySelector('[data-form-success]').textContent = form.dataset.success;
        form.reset();
      }
    });
  });
});
