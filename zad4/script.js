const themeToggle = document.querySelector('#theme-toggle');
const skillsToggle = document.querySelector('#skills-toggle');
const status = document.querySelector('#status');
const sections = document.querySelector('#sections');

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.textContent = isDark ? 'Włącz jasny motyw' : 'Włącz ciemny motyw';
});

skillsToggle.addEventListener('click', () => {
  const skills = document.querySelector('#skills');
  skills.hidden = !skills.hidden;
  skillsToggle.setAttribute('aria-expanded', String(!skills.hidden));
  skillsToggle.textContent = skills.hidden ? 'Pokaż umiejętności' : 'Ukryj umiejętności';
});

async function loadCv() {
  try {
    const response = await fetch('./cv.json');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const cv = await response.json();
    const profileUrl = new URL(cv.profileUrl);
    if (profileUrl.protocol !== 'https:' && profileUrl.protocol !== 'http:') {
      throw new Error('Nieprawidłowy adres profilu');
    }

    const content = document.createDocumentFragment();
    for (const data of cv.sections) {
      const section = document.createElement('section');
      if (data.id === 'skills') section.id = 'skills';
      const heading = document.createElement('h2');
      heading.textContent = data.title;
      const list = document.createElement('ul');
      for (const item of data.items) {
        const listItem = document.createElement('li');
        const title = document.createElement('strong');
        title.textContent = item.title;
        const description = document.createElement('p');
        description.textContent = item.description;
        listItem.append(title, description);
        list.append(listItem);
      }
      section.append(heading, list);
      content.append(section);
    }

    document.querySelector('#name').textContent = cv.name;
    document.querySelector('#role').textContent = cv.role;
    document.querySelector('#summary').textContent = cv.summary;
    document.querySelector('#specialties').textContent = cv.specialties.join(' ✦ ');
    document.querySelector('#profile-link').href = profileUrl.href;
    document.querySelector('#profile').hidden = false;
    document.title = `${cv.name} — ${cv.role}`;
    sections.append(content);
    skillsToggle.hidden = !document.querySelector('#skills');
    status.hidden = true;
  } catch (error) {
    console.error('Nie udało się załadować CV:', error);
    status.textContent = 'Nie udało się załadować CV. Sprawdź plik danych i uruchom stronę przez serwer HTTP.';
  }
}

document.querySelector('#controls').hidden = false;
status.hidden = false;
loadCv();
