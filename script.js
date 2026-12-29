// Dark mode: the choice is saved in the browser
const themeButton = document.getElementById('theme');

function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeButton.textContent = dark ? 'Light mode' : 'Dark mode';
}

setTheme(localStorage.getItem('theme') === 'dark');

themeButton.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  setTheme(dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

// Skill filter: show only the chosen group
const filterButtons = document.querySelectorAll('[data-filter]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', b === button));
    document.querySelectorAll('.chips li').forEach((skill) => {
      skill.hidden = filter !== 'all' && skill.dataset.type !== filter;
    });
  });
});

// Copy email to clipboard
document.getElementById('copy').addEventListener('click', async () => {
  const status = document.getElementById('status');
  try {
    await navigator.clipboard.writeText('alinooraamir7@gmail.com');
    status.textContent = 'Email copied';
  } catch (error) {
    status.textContent = 'Could not copy. Please select the email above.';
  }
});
