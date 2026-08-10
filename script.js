const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const contactForm = document.getElementById('contactForm');

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  siteNav.classList.toggle('active');
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('active');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

if (contactForm) {
  const fields = {
    name: contactForm.querySelector('#name'),
    email: contactForm.querySelector('#email'),
    message: contactForm.querySelector('#message'),
  };

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;

    if (!fields.name.value.trim()) {
      showError(fields.name, 'Iltimos, ismingizni kiriting.');
      valid = false;
    } else {
      hideError(fields.name);
    }

    if (!fields.email.value.trim() || !fields.email.validity.valid) {
      showError(fields.email, 'Iltimos, haqiqiy email kiriting.');
      valid = false;
    } else {
      hideError(fields.email);
    }

    if (!fields.message.value.trim()) {
      showError(fields.message, 'Xabaringizni kiriting.');
      valid = false;
    } else {
      hideError(fields.message);
    }

    if (!valid) {
      return;
    }

    contactForm.reset();
    alert('Xabaringiz qabul qilindi! Tez orada javob beraman.');
  });
}

function showError(input, message) {
  const group = input.closest('.form-group');
  const error = group?.querySelector('.error-message');
  if (error) {
    error.textContent = message;
    error.style.display = 'block';
  }
  input.setAttribute('aria-invalid', 'true');
}

function hideError(input) {
  const group = input.closest('.form-group');
  const error = group?.querySelector('.error-message');
  if (error) {
    error.style.display = 'none';
  }
  input.removeAttribute('aria-invalid');
}
