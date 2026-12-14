const $ = (id) => document.getElementById(id);
const descriptionElement = $('description');
const hintsElement = $('hints');
const answerElement = $('answer');
const artistElement = $('artist');
const titleElement = $('title');
const youtubeLink = $('youtubeLink');
const hintButton = $('hintButton');
const artistButton = $('artistButton');
const titleButton = $('titleButton');
const answerButton = $('answerButton');
const nextButton = $('nextButton');
const progressElement = $('progress');
const etButton = $('etButton');
const enButton = $('enButton');
const setupElement = $('setup');
const gameArea = $('gameArea');
const finishedElement = $('finished');
const categorySelect = $('categorySelect');
const lengthSelect = $('lengthSelect');
const availableCount = $('availableCount');

const translations = {
  et: {
    eyebrow: 'LAULUARVAMISE MÄNG', heading: 'Mis laul see on?', subtitle: 'Kui hästi tunned tuntud laule?',
    setupTitle: 'ALUSTA MÄNGU', categoryLabel: 'Milliseid laule soovid?', categoryAll: 'Kõik laulud',
    categoryEt: 'Ainult Eesti laulud', categoryInt: 'Ainult välismaa laulud', lengthLabel: 'Mängu pikkus',
    allAvailable: 'Kõik laulud ({count})', available: 'Valikus {count} laulu', start: 'Alusta mängu →',
    guess: 'ARVA ÄRA', artist: 'Artist', title: 'Pealkiri', listen: "Kuula laulu YouTube'is",
    loading: 'Laulude laadimine...', loadError: 'Laulude laadimine ebaõnnestus. Kontrolli, kas avasid mängu veebiserveri kaudu.',
    hint: 'Näita vihjet', artistButton: 'Näita artisti', titleButton: 'Näita pealkirja', answer: 'Näita vastust',
    remaining: 'Näita ülejäänud vastust', next: 'Järgmine laul', hintLabel: 'Vihje', song: 'Laul',
    back: 'Muuda valikuid', finishedTitle: 'MÄNG LÄBI!', finishedHeading: 'Tubli töö!',
    finishedText: 'Kõik valitud laulud on mängitud.', restart: 'Alusta uut mängu →',
    count: '{current} / {total}'
  },
  en: {
    eyebrow: 'SONG GUESSING GAME', heading: 'Name That Song', subtitle: 'How well do you know these songs?',
    setupTitle: 'SET UP YOUR GAME', categoryLabel: 'Which songs would you like?', categoryAll: 'All songs',
    categoryEt: 'Estonian songs only', categoryInt: 'International songs only', lengthLabel: 'Game length',
    allAvailable: 'All available songs ({count})', available: '{count} songs available', start: 'Start game →',
    guess: 'TAKE A GUESS', artist: 'Artist', title: 'Title', listen: 'Listen on YouTube',
    loading: 'Loading songs...', loadError: "Couldn't load the songs. Make sure you're opening the game through a web server.",
    hint: 'Reveal a hint', artistButton: 'Reveal artist', titleButton: 'Reveal title', answer: 'Reveal answer',
    remaining: 'Reveal the rest', next: 'Next song', hintLabel: 'Hint', song: 'Song',
    back: 'Change settings', finishedTitle: 'GAME COMPLETE!', finishedHeading: 'Well played!',
    finishedText: 'You have played all the selected songs.', restart: 'Start a new game →',
    count: '{current} / {total}'
  }
};

let language = localStorage.getItem('songGameLanguage') || 'et';
if (!translations[language]) language = 'et';
let estonianSongs = [];
let internationalSongs = [];
let shuffledSongs = [];
let currentIndex = -1;
let currentSong = null;
let hintsRevealed = 0;
let artistRevealed = false;
let titleRevealed = false;
let selectedSongs = [];
let gameLength = 0;

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function selectedCategorySongs() {
  if (categorySelect.value === 'et') return estonianSongs;
  if (categorySelect.value === 'int') return internationalSongs;
  return [...estonianSongs, ...internationalSongs];
}

function updateLengthOptions() {
  const count = selectedCategorySongs().length;
  const previous = lengthSelect.value;
  const t = translations[language];
  lengthSelect.replaceChildren();
  [10, 20, 30].filter((n) => n <= count).forEach((n) => {
    const option = document.createElement('option');
    option.value = String(n);
    option.textContent = `${n}`;
    lengthSelect.appendChild(option);
  });
  const allOption = document.createElement('option');
  allOption.value = 'all';
  allOption.textContent = t.allAvailable.replace('{count}', count);
  lengthSelect.appendChild(allOption);
  if ([...lengthSelect.options].some((option) => option.value === previous)) {
    lengthSelect.value = previous;
  } else {
    lengthSelect.value = count >= 10 ? '10' : 'all';
  }
  availableCount.textContent = t.available.replace('{count}', count);
  $('startButton').disabled = count === 0;
}

function setLanguage(nextLanguage) {
  if (!translations[nextLanguage]) return;
  language = nextLanguage;
  localStorage.setItem('songGameLanguage', language);
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[language][key];
  });
  etButton.classList.toggle('active', language === 'et');
  enButton.classList.toggle('active', language === 'en');
  etButton.setAttribute('aria-pressed', String(language === 'et'));
  enButton.setAttribute('aria-pressed', String(language === 'en'));
  updateLengthOptions();
  render();
}

function startGame() {
  selectedSongs = selectedCategorySongs();
  if (!selectedSongs.length) return;
  gameLength = lengthSelect.value === 'all' ? selectedSongs.length : Math.min(Number(lengthSelect.value), selectedSongs.length);
  shuffledSongs = shuffle(selectedSongs).slice(0, gameLength);
  currentIndex = -1;
  setupElement.classList.add('hidden');
  finishedElement.classList.add('hidden');
  gameArea.classList.remove('hidden');
  prepareNextSong();
}

function prepareNextSong() {
  if (currentIndex + 1 >= shuffledSongs.length) {
    currentSong = null;
    gameArea.classList.add('hidden');
    finishedElement.classList.remove('hidden');
    return;
  }
  currentIndex++;
  currentSong = shuffledSongs[currentIndex];
  hintsRevealed = 0;
  artistRevealed = false;
  titleRevealed = false;
  render();
}

function revealHint() { if (hintsRevealed < 2) { hintsRevealed++; render(); } }
function revealArtist() { artistRevealed = true; render(); }
function revealTitle() { titleRevealed = true; render(); }
function revealAnswer() { artistRevealed = true; titleRevealed = true; render(); }

function render() {
  if (!currentSong) return;
  const t = translations[language];
  descriptionElement.textContent = currentSong.description[language];
  hintsElement.replaceChildren();
  currentSong.hints[language].slice(0, hintsRevealed).forEach((hint, index) => {
    const element = document.createElement('div');
    element.className = 'hint';
    element.textContent = `${t.hintLabel} ${index + 1}: ${hint}`;
    hintsElement.appendChild(element);
  });
  answerElement.classList.toggle('hidden', !artistRevealed && !titleRevealed);
  artistElement.textContent = artistRevealed ? currentSong.artist : '';
  titleElement.textContent = titleRevealed ? currentSong.title : '';
  artistButton.disabled = artistRevealed;
  titleButton.disabled = titleRevealed;
  hintButton.disabled = hintsRevealed >= 2;
  hintButton.textContent = `${t.hint} (${hintsRevealed}/2)`;
  answerButton.classList.toggle('hidden', artistRevealed && titleRevealed);
  answerButton.textContent = artistRevealed || titleRevealed ? t.remaining : t.answer;
  nextButton.innerHTML = `${t.next} <span aria-hidden="true">→</span>`;
  progressElement.textContent = t.count.replace('{current}', currentIndex + 1).replace('{total}', gameLength);
  if (artistRevealed && titleRevealed && currentSong.youtubeUrl) {
    youtubeLink.href = currentSong.youtubeUrl;
    youtubeLink.classList.remove('hidden');
  } else {
    youtubeLink.classList.add('hidden');
  }
}

async function init() {
  $('description') && (descriptionElement.textContent = translations[language].loading);
  try {
    const [etResponse, intResponse] = await Promise.all([fetch('songs_et.json'), fetch('songs_int.json')]);
    if (!etResponse.ok || !intResponse.ok) throw new Error('Song list request failed.');
    [estonianSongs, internationalSongs] = await Promise.all([etResponse.json(), intResponse.json()]);
    if (!Array.isArray(estonianSongs) || !Array.isArray(internationalSongs) || !estonianSongs.length || !internationalSongs.length) {
      throw new Error('One or more song lists are empty or invalid.');
    }
    setLanguage(language);
  } catch (error) {
    availableCount.textContent = translations[language].loadError;
    $('startButton').disabled = true;
    console.error(error);
  }
}

etButton.addEventListener('click', () => setLanguage('et'));
enButton.addEventListener('click', () => setLanguage('en'));
categorySelect.addEventListener('change', updateLengthOptions);
$('startButton').addEventListener('click', startGame);
$('restartButton').addEventListener('click', () => { finishedElement.classList.add('hidden'); setupElement.classList.remove('hidden'); updateLengthOptions(); });
$('backButton').addEventListener('click', () => { gameArea.classList.add('hidden'); setupElement.classList.remove('hidden'); updateLengthOptions(); });
hintButton.addEventListener('click', revealHint);
artistButton.addEventListener('click', revealArtist);
titleButton.addEventListener('click', revealTitle);
answerButton.addEventListener('click', revealAnswer);
nextButton.addEventListener('click', prepareNextSong);
init();
