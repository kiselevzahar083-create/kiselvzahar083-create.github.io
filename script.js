const form = document.getElementById('login-form');
const passwordInput = document.getElementById('password-input');
const errorMsg = document.getElementById('error-msg');
const secretBlock = document.getElementById('secret-block');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // Не перезагружаем страницу при отправке формы

  if (passwordInput.value === 'sans') {
    errorMsg.textContent = '';
    secretBlock.classList.remove('hidden'); // Показываем блок со ссылкой
    form.classList.add('hidden'); // Прячем форму ввода
  } else {
    errorMsg.textContent = 'Неверный пароль!';
    passwordInput.value = '';
  }
});
