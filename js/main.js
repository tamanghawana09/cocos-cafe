const ORDER_URL = 'https://heyyou.com.au/restaurant/7003/cocos-cafe-and-catering?channel=gfo_redirect&rwg_token=AE37R_hqlKIEkkSY5Ksgua7ne9ErnLY9gmtcNCEKVzJZ-TpJkwfug2fmYMApDHkNbc84lIPr3uzREiLtsNs-TonnIUCxRMI3z4l_spkseF2PIN3idwsx_Qo%3D';

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initContactForm();
  setActiveNavLink();
});

function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });
}

function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.classList.toggle('active');
  });

  nav.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('active');
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const phone = form.querySelector('#phone').value.trim();
    const eventType = form.querySelector('#event-type').value;
    const message = form.querySelector('#message').value.trim();

    const subject = encodeURIComponent(`Catering Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nEvent Type: ${eventType}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:info@cocoscafe.com.au?subject=${subject}&body=${body}`;

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Opening email client…';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      form.reset();
    }, 2000);
  });
}

function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}
