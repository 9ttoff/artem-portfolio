const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    nav.querySelectorAll('a').forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  if (!name || !email || !message) {
    status.textContent = 'Заполните все поля.';
    return;
  }
  if (!email.includes('@') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = 'Проверьте email: укажите корректный адрес с символом @.';
    form.elements.email.focus();
    return;
  }

  const subject = encodeURIComponent('Сообщение с портфолио от ' + name);
  const body = encodeURIComponent('Имя: ' + name + '\nEmail: ' + email + '\n\n' + message);
  status.textContent = 'Открываем почтовое приложение…';
  window.location.href = 'mailto:ar.elchaninov@mail.ru?subject=' + subject + '&body=' + body;
});
(function () {
  const items = document.querySelectorAll('.work-item img');
  if (!items.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<img alt="">';
  document.body.appendChild(box);

  const bigImg = box.querySelector('img');

  items.forEach((img) => {
    img.addEventListener('click', () => {
      bigImg.src = img.currentSrc || img.src;
      bigImg.alt = img.alt;
      box.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function close() {
    box.classList.remove('open');
    document.body.style.overflow = '';
    bigImg.src = '';
  }
  box.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && box.classList.contains('open')) close();
  });
})();
