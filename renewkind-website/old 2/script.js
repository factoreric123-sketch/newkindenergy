(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('is-open', !isOpen);
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuButton.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const form = document.querySelector('#lead-form');
  const status = document.querySelector('#form-status');
  if (form && status) {
    // This endpoint is the Worker URL shown in your Cloudflare dashboard.
    // Change it if you rename the Worker or use a custom API hostname.
    const CONTACT_ENDPOINT = 'https://renewkind-website.stephen-991.workers.dev/api/contact';
    const submitButton = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const formData = new FormData(form);
      const payload = {
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        state: String(formData.get('state') || '').trim(),
        utility: String(formData.get('utility') || '').trim(),
        message: String(formData.get('message') || '').trim(),
        permission: formData.get('permission') === 'on',
        company_website: String(formData.get('company_website') || '').trim()
      };

      status.textContent = 'Sending your inquiry…';
      status.classList.remove('is-error');
      if (submitButton) { submitButton.disabled = true; submitButton.setAttribute('aria-busy', 'true'); }

      try {
        const response = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || 'Your message could not be sent right now. Please try again.');
        form.reset();
        status.textContent = 'Thank you - your message has been sent to RenewKind Energy. Our team will be in touch with you shortly.';
      } catch (error) {
        status.textContent = error.message || 'We could not send your message. Please try again in a moment.';
        status.classList.add('is-error');
      } finally {
        if (submitButton) { submitButton.disabled = false; submitButton.removeAttribute('aria-busy'); }
      }
    });
  }
})();
