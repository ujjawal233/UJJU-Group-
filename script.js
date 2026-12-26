const nav = document.querySelector('#primary-nav') || document.querySelector('.nav');

document.querySelectorAll('.menu-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    if (!nav) return;
    const open = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
});

if (nav) {
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      document.querySelectorAll('.menu-toggle').forEach((button) => {
        button.setAttribute('aria-expanded', 'false');
      });
    });
  });
}

document.querySelectorAll('#year').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`Website enquiry: ${data.get('type') || ''}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name') || ''}\nEmail: ${data.get('email') || ''}\nEnquiry: ${data.get('type') || ''}\n\n${data.get('message') || ''}`
    );
    window.location.href = `mailto:info@ujjugroup.com?subject=${subject}&body=${body}`;
  });
}
