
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
  descriptionElement.textContent = currentSong.description;

  hintsElement.replaceChildren();

  currentSong.hints.slice(0, hintsRevealed).forEach((hint, index) => {
    const element = document.createElement("div");
    element.className = "hint";
    element.textContent = `Vihje ${index + 1}: ${hint}`;
    hintsElement.appendChild(element);
  });

  answerElement.classList.toggle(
    "hidden",
    !artistRevealed && !titleRevealed
  );

  artistElement.textContent = artistRevealed
    ? currentSong.artist
    : "";

  titleElement.textContent = titleRevealed
    ? currentSong.title
    : "";

  artistButton.disabled = artistRevealed;
  titleButton.disabled = titleRevealed;

  hintButton.disabled = hintsRevealed >= 2;
  hintButton.textContent = `Näita vihjet (${hintsRevealed}/2)`;

  answerButton.classList.toggle(
    "hidden",
    artistRevealed && titleRevealed
  );

  answerButton.textContent =
    artistRevealed || titleRevealed
      ? "Näita ülejäänud vastust"
      : "Näita vastust";

  progressElement.textContent =
    `Laul ${currentIndex + 1} / ${shuffledSongs.length}`;

  if (artistRevealed && titleRevealed && currentSong.youtubeUrl) {
    youtubeLink.href = currentSong.youtubeUrl;
    youtubeLink.classList.remove("hidden");
  } else {
    youtubeLink.classList.add("hidden");
  }
}

async function init() {
  try {
    const response = await fetch("songs.json");

    if (!response.ok) {
      throw new Error("Laulude laadimine ebaõnnestus.");
    }

    songs = await response.json();

    if (!Array.isArray(songs) || songs.length === 0) {
      throw new Error("Laulude nimekiri on tühi.");
    }

    shuffledSongs = shuffle(songs);
    prepareNextSong();
  } catch (error) {
    descriptionElement.textContent =
      "Laulude laadimine ebaõnnestus. Kontrolli, kas avasid mängu veebiserveri kaudu.";
    console.error(error);
  }
}

hintButton.addEventListener("click", revealHint);
artistButton.addEventListener("click", revealArtist);
titleButton.addEventListener("click", revealTitle);
answerButton.addEventListener("click", revealAnswer);
nextButton.addEventListener("click", prepareNextSong);

init();
