const descriptionElement = document.getElementById("description");
const hintsElement = document.getElementById("hints");
const answerElement = document.getElementById("answer");
const artistElement = document.getElementById("artist");
const titleElement = document.getElementById("title");
const youtubeLink = document.getElementById("youtubeLink");

const hintButton = document.getElementById("hintButton");
const artistButton = document.getElementById("artistButton");
const titleButton = document.getElementById("titleButton");
const answerButton = document.getElementById("answerButton");
const nextButton = document.getElementById("nextButton");
const progressElement = document.getElementById("progress");
const etButton = document.getElementById("etButton");
const enButton = document.getElementById("enButton");

const translations = {
  et: {
    eyebrow: "LAULUARVAMISE MÄNG",
    heading: "Mis laul see on?",
    subtitle: "Kui hästi tunned tuntud laule?",
    guess: "ARVA ÄRA",
    artist: "Artist",
    title: "Pealkiri",
    listen: "Kuula laulu YouTube'is",
    loading: "Laulude laadimine...",
    loadError: "Laulude laadimine ebaõnnestus. Kontrolli, kas avasid mängu veebiserveri kaudu.",
    hint: "Näita vihjet",
    artistButton: "Näita artisti",
    titleButton: "Näita pealkirja",
    answer: "Näita vastust",
    remaining: "Näita ülejäänud vastust",
    next: "Järgmine laul",
    hintLabel: "Vihje",
    song: "Laul"
  },
  en: {
    eyebrow: "SONG GUESSING GAME",
    heading: "Name That Song",
    subtitle: "How well do you know these songs?",
    guess: "TAKE A GUESS",
    artist: "Artist",
    title: "Title",
    listen: "Listen on YouTube",
    loading: "Loading songs...",
    loadError: "Couldn't load the songs. Make sure you're opening the game through a web server.",
    hint: "Reveal a hint",
    artistButton: "Reveal artist",
    titleButton: "Reveal title",
    answer: "Reveal answer",
    remaining: "Reveal the rest",
    next: "Next song",
    hintLabel: "Hint",
    song: "Song"
  }
};

let language = localStorage.getItem("songGameLanguage") || "et";
if (!translations[language]) language = "et";

let songs = [];
let shuffledSongs = [];
let currentIndex = -1;
let currentSong = null;
let hintsRevealed = 0;
let artistRevealed = false;
let titleRevealed = false;

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function setLanguage(nextLanguage) {
  if (!translations[nextLanguage]) return;
  language = nextLanguage;
  localStorage.setItem("songGameLanguage", language);
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[language][key];
  });
  etButton.classList.toggle("active", language === "et");
  enButton.classList.toggle("active", language === "en");
  etButton.setAttribute("aria-pressed", String(language === "et"));
  enButton.setAttribute("aria-pressed", String(language === "en"));
  render();
}

function prepareNextSong() {
  if (currentIndex + 1 >= shuffledSongs.length) {
    shuffledSongs = shuffle(songs);
    currentIndex = -1;
  }
  currentIndex++;
  currentSong = shuffledSongs[currentIndex];
  hintsRevealed = 0;
  artistRevealed = false;
  titleRevealed = false;
  render();
}

function revealHint() {
  if (hintsRevealed >= 2) return;
  hintsRevealed++;
  render();
}

function revealArtist() {
  artistRevealed = true;
  render();
}

function revealTitle() {
  titleRevealed = true;
  render();
}

function revealAnswer() {
  artistRevealed = true;
  titleRevealed = true;
  render();
}

function render() {
  if (!currentSong) return;
  const t = translations[language];

  descriptionElement.textContent = currentSong.description[language];
  hintsElement.replaceChildren();

  currentSong.hints[language].slice(0, hintsRevealed).forEach((hint, index) => {
    const element = document.createElement("div");
    element.className = "hint";
    element.textContent = `${t.hintLabel} ${index + 1}: ${hint}`;
    hintsElement.appendChild(element);
  });

  answerElement.classList.toggle("hidden", !artistRevealed && !titleRevealed);
  artistElement.textContent = artistRevealed ? currentSong.artist : "";
  titleElement.textContent = titleRevealed ? currentSong.title : "";

  artistButton.disabled = artistRevealed;
  titleButton.disabled = titleRevealed;
  hintButton.disabled = hintsRevealed >= 2;
  hintButton.textContent = `${t.hint} (${hintsRevealed}/2)`;

  answerButton.classList.toggle("hidden", artistRevealed && titleRevealed);
  answerButton.textContent = artistRevealed || titleRevealed ? t.remaining : t.answer;
  nextButton.innerHTML = `${t.next} <span aria-hidden="true">→</span>`;
  progressElement.textContent = `${t.song} ${currentIndex + 1} / ${shuffledSongs.length}`;

  if (artistRevealed && titleRevealed && currentSong.youtubeUrl) {
    youtubeLink.href = currentSong.youtubeUrl;
    youtubeLink.classList.remove("hidden");
  } else {
    youtubeLink.classList.add("hidden");
  }
}

async function init() {
  descriptionElement.textContent = translations[language].loading;
  try {
    const response = await fetch("songs.json");
    if (!response.ok) throw new Error("Song list request failed.");

    songs = await response.json();
    if (!Array.isArray(songs) || songs.length === 0) {
      throw new Error("Song list is empty.");
    }

    shuffledSongs = shuffle(songs);
    setLanguage(language);
    prepareNextSong();
  } catch (error) {
    descriptionElement.textContent = translations[language].loadError;
    console.error(error);
  }
}

etButton.addEventListener("click", () => setLanguage("et"));
enButton.addEventListener("click", () => setLanguage("en"));
hintButton.addEventListener("click", revealHint);
artistButton.addEventListener("click", revealArtist);
titleButton.addEventListener("click", revealTitle);
answerButton.addEventListener("click", revealAnswer);
nextButton.addEventListener("click", prepareNextSong);

init();