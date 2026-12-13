const themeButtons = document.querySelectorAll('.theme-menu__button');
const rootElement = document.documentElement;

function setTheme(value) {
  rootElement.classList.toggle('theme-dark', value === 'dark');
  rootElement.classList.toggle('theme-light', value === 'light');
  themeButtons.forEach((button) => {
    const isActive = button.dataset.themeValue === value;
    button.disabled = isActive;
    button.setAttribute('aria-pressed', String(isActive));
  });
  localStorage.setItem('closing-tag-theme', value);
}

themeButtons.forEach((button) => {
  button.addEventListener('click', () => setTheme(button.dataset.themeValue));
});

setTheme(localStorage.getItem('closing-tag-theme') || 'light');
