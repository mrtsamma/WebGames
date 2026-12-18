const translations = {
  et: {
    eyebrow: 'SELTSKONNAMÄNG', title: 'Joonista saboteur', subtitle: 'Üks joon, üks salajane petis.',
    setupLabel: 'ALUSTA MÄNGU', playersLabel: 'Mängijate arv', versionLabel: 'Petise versioon',
    differentVersion: 'Petis saab teistsuguse teema', noWordVersion: 'Petis ei saa teemat',
    setupNote: 'Mängige samal ekraanil. Andke seade mängijalt järgmisele.', start: 'Alusta mängu →',
    passLabel: 'SALAJANE SÕNA', passHeading: 'Mängija {player}, sinu kord', passInstructions: 'Anna seade ainult sellele mängijale. Teised ei tohi ekraani vaadata.',
    showWord: 'Näita minu sõna', hideAndNext: 'Nägin, peida ja järgmine →',
    yourWord: 'Sinu sõna on', youAreImpostor: 'Sina oled petis!', noWord: 'Sulle ei antud teemat.',
    drawLabel: 'ÜHINE JOONISTUS', drawHeading: 'Mängija {player}, joonista üks joon', drawInstructions: 'Joonista üks katkematu joon. Sõnadega suunata ei tohi.',
    drawProgress: '{done} / {total} joont valmis', doneDrawing: 'Joon valmis – järgmine mängija →',
    voteLabel: 'HÄÄLETAMINE', voteTitle: 'Kes oli petis?', voteInstructions: 'Arutage omavahel ja valige koos üks kahtlusalune.',
    suspectLabel: 'Meie kahtlusalune', playerOption: 'Mängija {player}', reveal: 'Avalda petis',
    resultLabel: 'MÄNG LÄBI', resultTitle: 'Petis oli...', correctVote: 'Õige pakkumine! Leidsid petise üles.',
    wrongVote: 'Vale pakkumine – petis pääses seekord.', normalWord: 'Ühise teemana oli „{word}“.',
    differentWord: 'Petise teema oli „{word}“.', noImpostorWord: 'Petisele teemat ei antud.',
    restart: 'Mängi uuesti →'
  },
  en: {
    eyebrow: 'PARTY GAME', title: 'Draw the Saboteur', subtitle: 'One line, one secret imposter.',
    setupLabel: 'SET UP THE GAME', playersLabel: 'Number of players', versionLabel: 'Imposter version',
    differentVersion: 'Imposter gets a different topic', noWordVersion: 'Imposter gets no topic',
    setupNote: 'Play on one screen. Pass the device from player to player.', start: 'Start game →',
    passLabel: 'SECRET WORD', passHeading: 'Player {player}, your turn', passInstructions: 'Pass the device to this player only. Everyone else, look away.',
    showWord: 'Show my word', hideAndNext: 'Seen it, hide and pass →',
    yourWord: 'Your word is', youAreImpostor: 'You are the imposter!', noWord: 'You were not given a topic.',
    drawLabel: 'SHARED DRAWING', drawHeading: 'Player {player}, draw one line', drawInstructions: 'Draw one continuous line. No verbal hints or talking.',
    drawProgress: '{done} / {total} lines drawn', doneDrawing: 'Line done – next player →',
    voteLabel: 'VOTE', voteTitle: 'Who was the imposter?', voteInstructions: 'Discuss together and choose one suspect.',
    suspectLabel: 'Our suspect', playerOption: 'Player {player}', reveal: 'Reveal the imposter',
    resultLabel: 'GAME OVER', resultTitle: 'The imposter was...', correctVote: 'Correct guess! You found the imposter.',
    wrongVote: 'Wrong guess — the imposter got away this time.', normalWord: 'The shared topic was “{word}”.',
    differentWord: 'The imposter’s topic was “{word}”.', noImpostorWord: 'The imposter was given no topic.',
    restart: 'Play again →'
  }
};

const topicPairs = [
  [['Päkapikk', 'Lumememm'], ['Elf', 'Snowman']],
  [['Kass', 'Koer'], ['Cat', 'Dog']],
  [['Kosmos', 'Ookean'], ['Space', 'Ocean']],
  [['Piraat', 'Rüütel'], ['Pirate', 'Knight']],
  [['Kook', 'Jäätis'], ['Cake', 'Ice cream']],
  [['Vulkaan', 'Liustik'], ['Volcano', 'Glacier']],
  [['Robot', 'Tulnukas'], ['Robot', 'Alien']],
  [['Džungel', 'Kõrb'], ['Jungle', 'Desert']],
  [['Kummitus', 'Vampiir'], ['Ghost', 'Vampire']],
  [['Rong', 'Lennuk'], ['Train', 'Airplane']],
  [['Mesilane', 'Liblikas'], ['Bee', 'Butterfly']],
  [['Loss', 'Tuletorn'], ['Castle', 'Lighthouse']],
  [['Seenevihm', 'Vikerkaar'], ['Rainstorm', 'Rainbow']],
  [['Dinosaurused', 'Draakon'], ['Dinosaurs', 'Dragon']],
  [['Piknik', 'Sünnipäev'], ['Picnic', 'Birthday']]
];

const $ = (id) => document.getElementById(id);
const sections = ['setup', 'passPhase', 'drawPhase', 'votePhase', 'resultPhase'].map($);
const playerCountSelect = $('playerCount');
const gameVersionSelect = $('gameVersion');
const passHeading = $('passHeading');
const secretCard = $('secretCard');
const secretRole = $('secretRole');
const secretWord = $('secretWord');
const showWordButton = $('showWordButton');
const hideWordButton = $('hideWordButton');
const drawingCanvas = $('drawingCanvas');
const drawHeading = $('drawHeading');
const drawProgress = $('drawProgress');
const nextDrawerButton = $('nextDrawerButton');
const suspectSelect = $('suspectSelect');
const impostorResult = $('impostorResult');
const voteFeedback = $('voteFeedback');
const wordResult = $('wordResult');

let language = 'et';
let players = 0;
let impostor = -1;
let version = 'different';
let sharedWord = '';
let impostorWord = '';
let passPlayer = 0;
let revealedPlayer = -1;
let guessedPlayer = -1;
let currentDrawer = 0;
let strokes = [];
let currentStroke = null;
let activePointerId = null;

function text(key, values = {}) {
  return Object.entries(values).reduce(
    (result, [name, value]) => result.replaceAll(`{${name}}`, value),
    translations[language][key]
  );
}

function showSection(sectionId) {
  sections.forEach((section) => section.classList.toggle('hidden', section.id !== sectionId));
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = text(element.dataset.i18n);
  });
  $('etButton').classList.toggle('active', language === 'et');
  $('enButton').classList.toggle('active', language === 'en');
  $('etButton').setAttribute('aria-pressed', String(language === 'et'));
  $('enButton').setAttribute('aria-pressed', String(language === 'en'));
  const activeSection = sections.find((section) => !section.classList.contains('hidden'));
  if (activeSection && activeSection.id !== 'setup') {
    renderDynamicPhase();
  }
}

function renderDynamicPhase() {
  if (!$('passPhase').classList.contains('hidden')) {
    passHeading.textContent = text('passHeading', { player: passPlayer + 1 });
    if (revealedPlayer === passPlayer && !secretCard.classList.contains('hidden')) renderSecret();
  }
  if (!$('drawPhase').classList.contains('hidden')) updateDrawUI();
  if (!$('votePhase').classList.contains('hidden')) populateSuspects();
  if (!$('resultPhase').classList.contains('hidden')) renderResult();
}

function renderSecret() {
  const isImpostor = revealedPlayer === impostor;
  const hasDifferentWord = isImpostor && version === 'different';
  secretRole.textContent = isImpostor ? text('youAreImpostor') : text('yourWord');
  secretWord.textContent = isImpostor
    ? (hasDifferentWord ? impostorWord : text('noWord'))
    : sharedWord;
  secretCard.classList.remove('hidden');
  showWordButton.classList.add('hidden');
  hideWordButton.classList.remove('hidden');
}

function startGame() {
  players = Number(playerCountSelect.value);
  version = gameVersionSelect.value;
  impostor = Math.floor(Math.random() * players);
  passPlayer = 0;
  revealedPlayer = -1;
  guessedPlayer = -1;
  currentDrawer = 0;
  strokes = [];
  currentStroke = null;
  const pairIndex = Math.floor(Math.random() * topicPairs.length);
  const pair = topicPairs[pairIndex];
  const reversePair = Math.random() < 0.5;
  const wordIndex = language === 'et' ? 0 : 1;
  [sharedWord, impostorWord] = reversePair
    ? [pair[wordIndex][1], pair[wordIndex][0]]
    : pair[wordIndex];
  passHeading.textContent = text('passHeading', { player: 1 });
  secretCard.classList.add('hidden');
  showWordButton.classList.remove('hidden');
  hideWordButton.classList.add('hidden');
  showSection('passPhase');
}

function renderPlayerWord() {
  const player = passPlayer + 1;
  const isImpostor = revealedPlayer === impostor;
  passHeading.textContent = text('passHeading', { player });
  secretRole.textContent = isImpostor ? text('youAreImpostor') : text('yourWord');
  secretWord.textContent = isImpostor
    ? (version === 'different' ? impostorWord : text('noWord'))
    : sharedWord;
}

function beginDrawing() {
  currentDrawer = 0;
  strokes = [];
  currentStroke = null;
  showSection('drawPhase');
  setupCanvas();
  updateDrawUI();
}

function setupCanvas() {
  const bounds = drawingCanvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  drawingCanvas.width = Math.round(bounds.width * ratio);
  drawingCanvas.height = Math.round(bounds.height * ratio);
  redrawCanvas();
}

function redrawCanvas() {
  const context = drawingCanvas.getContext('2d');
  const width = drawingCanvas.clientWidth;
  const height = drawingCanvas.clientHeight;
  const ratio = window.devicePixelRatio || 1;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  context.strokeStyle = '#171525';
  context.fillStyle = '#171525';
  context.lineWidth = 4;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  [...strokes, ...(currentStroke ? [currentStroke] : [])].forEach((stroke) => {
    if (!stroke.length) return;
    context.beginPath();
    context.moveTo(stroke[0][0] * width, stroke[0][1] * height);
    stroke.slice(1).forEach(([x, y]) => context.lineTo(x * width, y * height));
    context.stroke();
    if (stroke.every(([x, y]) => x === stroke[0][0] && y === stroke[0][1])) {
      context.beginPath();
      context.arc(stroke[0][0] * width, stroke[0][1] * height, 2, 0, Math.PI * 2);
      context.fill();
    }
  });
}

function pointFromEvent(event) {
  const bounds = drawingCanvas.getBoundingClientRect();
  return [
    Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)),
    Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
  ];
}

function updateDrawUI() {
  drawHeading.textContent = text('drawHeading', { player: currentDrawer + 1 });
  drawProgress.textContent = text('drawProgress', { done: strokes.length, total: players });
  nextDrawerButton.disabled = currentStroke !== null;
}

function populateSuspects() {
  const selected = suspectSelect.value;
  suspectSelect.replaceChildren();
  for (let player = 0; player < players; player++) {
    const option = document.createElement('option');
    option.value = String(player);
    option.textContent = text('playerOption', { player: player + 1 });
    suspectSelect.appendChild(option);
  }
  if ([...suspectSelect.options].some((option) => option.value === selected)) {
    suspectSelect.value = selected;
  }
}

function renderResult() {
  impostorResult.textContent = text('playerOption', { player: impostor + 1 });
  voteFeedback.textContent = guessedPlayer === impostor ? text('correctVote') : text('wrongVote');
  wordResult.textContent = [
    text('normalWord', { word: sharedWord }),
    version === 'different' ? text('differentWord', { word: impostorWord }) : text('noImpostorWord')
  ].join(' ');
}

function finishVote() {
  guessedPlayer = Number(suspectSelect.value);
  renderResult();
  showSection('resultPhase');
}

$('etButton').addEventListener('click', () => setLanguage('et'));
$('enButton').addEventListener('click', () => setLanguage('en'));
$('startButton').addEventListener('click', startGame);
showWordButton.addEventListener('click', () => {
  revealedPlayer = passPlayer;
  renderPlayerWord();
  secretCard.classList.remove('hidden');
  showWordButton.classList.add('hidden');
  hideWordButton.classList.remove('hidden');
});
hideWordButton.addEventListener('click', () => {
  secretCard.classList.add('hidden');
  hideWordButton.classList.add('hidden');
  if (passPlayer + 1 < players) {
    passPlayer++;
    revealedPlayer = -1;
    passHeading.textContent = text('passHeading', { player: passPlayer + 1 });
    showWordButton.classList.remove('hidden');
  } else {
    beginDrawing();
  }
});
drawingCanvas.addEventListener('pointerdown', (event) => {
  if (currentStroke || strokes.length !== currentDrawer || strokes.length >= players) return;
  activePointerId = event.pointerId;
  drawingCanvas.setPointerCapture(event.pointerId);
  currentStroke = [pointFromEvent(event)];
  redrawCanvas();
});
drawingCanvas.addEventListener('pointermove', (event) => {
  if (!currentStroke || event.pointerId !== activePointerId) return;
  currentStroke.push(pointFromEvent(event));
  redrawCanvas();
});
function endStroke(event) {
  if (!currentStroke || event.pointerId !== activePointerId) return;
  currentStroke.push(pointFromEvent(event));
  strokes.push(currentStroke);
  currentStroke = null;
  activePointerId = null;
  redrawCanvas();
  updateDrawUI();
}
drawingCanvas.addEventListener('pointerup', endStroke);
drawingCanvas.addEventListener('pointercancel', endStroke);
nextDrawerButton.addEventListener('click', () => {
  if (strokes.length < players) {
    currentDrawer++;
    updateDrawUI();
    return;
  }
  populateSuspects();
  showSection('votePhase');
});
$('revealButton').addEventListener('click', finishVote);
$('restartButton').addEventListener('click', () => showSection('setup'));
window.addEventListener('resize', () => {
  if (!$('drawPhase').classList.contains('hidden')) setupCanvas();
});

setLanguage(language);
