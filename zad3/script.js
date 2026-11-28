const themeToggle = document.querySelector('#theme-toggle');
const skillsToggle = document.querySelector('#skills-toggle');
const skills = document.querySelector('#skills');

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.textContent = isDark ? 'Włącz jasny motyw' : 'Włącz ciemny motyw';
});

skillsToggle.addEventListener('click', () => {
  skills.hidden = !skills.hidden;
  skillsToggle.setAttribute('aria-expanded', String(!skills.hidden));
  skillsToggle.textContent = skills.hidden ? 'Pokaż umiejętności' : 'Ukryj umiejętności';
});

document.querySelector('#controls').hidden = false;
