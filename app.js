'use strict';
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.classList.toggle('is-open', !expanded);
  menuButton.setAttribute('aria-label', expanded ? 'Mở menu' : 'Đóng menu');
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Mở menu');
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Mở menu');
    menuButton.focus();
  }
});
const privacyDialog = document.querySelector('#privacy-dialog');
document.querySelectorAll('[data-privacy]').forEach(button => button.addEventListener('click', () => privacyDialog.showModal()));
privacyDialog.querySelectorAll('.dialog-close, .privacy-done').forEach(button => button.addEventListener('click', () => privacyDialog.close()));
privacyDialog.addEventListener('click', event => { if (event.target === privacyDialog) { const rect = privacyDialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) privacyDialog.close(); } });
document.querySelectorAll('[data-business]').forEach(card => card.addEventListener('click', () => { document.querySelector('#business').value = card.dataset.business; }));
const form = document.querySelector('#consultation-form');
const status = document.querySelector('#form-status');
function fieldError(id, message) {
  const field = document.getElementById(id);
  document.getElementById(`${id}-error`).textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}
for (const id of ['name', 'phone', 'consent']) {
  document.getElementById(id).addEventListener('input', () => fieldError(id, ''));
}
form.addEventListener('submit', event => {
  event.preventDefault();
  status.textContent = '';
  status.classList.remove('error');
  const values = Object.fromEntries(new FormData(form));
  const normalizedPhone = values.phone.replace(/[\s.()-]/g, '');
  const validName = fieldError('name', values.name.trim().length >= 2 ? '' : 'Vui lòng nhập họ tên (ít nhất 2 ký tự).');
  const validPhone = fieldError('phone', /^(?:0\d{9}|\+84\d{9})$/.test(normalizedPhone) ? '' : 'Vui lòng nhập số điện thoại Việt Nam hợp lệ.');
  const validConsent = fieldError('consent', document.querySelector('#consent').checked ? '' : 'Vui lòng đồng ý để chúng tôi liên hệ tư vấn.');
  if (!(validName && validPhone && validConsent)) { form.querySelector('[aria-invalid="true"]').focus(); return; }
  status.textContent = `Bản demo tĩnh: thông tin của ${values.name.trim()} chưa được gửi đến An Trí Việt. Vui lòng gọi 0968 589 845 hoặc nhắn Zalo để được tư vấn thực tế.`;
  form.reset();
});
