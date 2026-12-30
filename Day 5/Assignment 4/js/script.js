document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
  });

  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const password = form.querySelector('[name="password"]');
      const confirm = form.querySelector('[name="confirmPassword"]');
      if (password && confirm && password.value !== confirm.value) {
        confirm.setCustomValidity('Passwords do not match.');
        confirm.reportValidity();
        confirm.setCustomValidity('');
        return;
      }
      const message = form.querySelector('.form-message');
      if (message) {
        message.textContent = form.dataset.success || 'Your form has been submitted successfully.';
        message.style.display = 'block';
      }
      form.reset();
    });
  });
});
