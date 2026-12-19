const translations = {
  et: {
    eyebrow: 'SELTSKONNAMÄNG', title: 'Joonistav sabatöör', subtitle: 'Üks joon, üks salajane petis.',
    setupLabel: 'ALUSTA MÄNGU', playersLabel: 'Mängijate arv', versionLabel: 'Petise versioon',
    differentVersion: 'Petis saab teistsuguse teema', noWordVersion: 'Petis ei saa teemat',
    setupNote: 'Mängige samal ekraanil. Andke seade mängijalt järgmisele.', start: 'Alusta mängu →', endGame: 'Lõpeta mäng',
    rules: 'Reeglid', fullscreen: 'Täisekraan', exitFullscreen: 'Välju täisekraanist',
    paperMode: 'Joonistan paberil', rulesTitle: 'Mängureeglid',
    passLabel: 'SALAJANE SÕNA', passHeading: 'Mängija {player}, sinu kord', passInstructions: 'Anna seade ainult sellele mängijale. Teised ei tohi ekraani vaadata.',
    showWord: 'Näita minu sõna', hideAndNext: 'Nägin, peida ja järgmine →',
    yourWord: 'Sinu sõna on', youAreImpostor: 'Sina oled petis!', noWord: 'Sulle ei antud teemat.',
    drawLabel: 'ÜHINE JOONISTUS', drawHeading: 'Mängija {player}, joonista üks joon', drawInstructions: 'Joonista üks katkematu joon. Sõnadega suunata ei tohi.',
    drawProgress: '{done} / {total} joont valmis', drawToContinue: 'Joonista midagi jätkamiseks', doneDrawing: 'Joon valmis – järgmine mängija →',
    voteLabel: 'HÄÄLETAMINE', voteTitle: 'Kes oli petis?', voteInstructions: 'Arutage omavahel ja valige koos üks kahtlusalune.',
    suspectLabel: 'Meie kahtlusalune', playerOption: 'Mängija {player}', reveal: 'Viska välja',
    resultLabel: 'MÄNG LÄBI', resultTitle: 'Petis oli...', correctVote: 'Õige pakkumine! Leidsid petise üles.',
    wrongVote: 'Vale pakkumine – petis pääses seekord.', normalWord: 'Ühise teemana oli „{word}“.',
    differentWord: 'Petise teema oli „{word}“.', noImpostorWord: 'Petisele teemat ei antud.',
    restart: 'Mängi uuesti →', eliminatedTitle: 'Välja visatud mängija',
    eliminatedWasImpostor: '{player} oli valetaja.', eliminatedWasNotImpostor: '{player} ei olnud valetaja.',
    continueRound: 'Jätka mängu →', continueDraw: 'Järgmine joonistusring →',
    continueVote: 'Jätka hääletusega →', eliminatedLabel: 'HÄÄLETUSE TULEMUS'
  },
  en: {
    eyebrow: 'PARTY GAME', title: 'Drawing Saboteur', subtitle: 'One line, one secret imposter.',
    setupLabel: 'SET UP THE GAME', playersLabel: 'Number of players', versionLabel: 'Imposter version',
    differentVersion: 'Imposter gets a different topic', noWordVersion: 'Imposter gets no topic',
    setupNote: 'Play on one screen. Pass the device from player to player.', start: 'Start game →', endGame: 'End game',
    rules: 'Rules', fullscreen: 'Fullscreen', exitFullscreen: 'Exit fullscreen',
    paperMode: 'I will draw on paper', rulesTitle: 'Game rules',
    passLabel: 'SECRET WORD', passHeading: 'Player {player}, your turn', passInstructions: 'Pass the device to this player only. Everyone else, look away.',
    showWord: 'Show my word', hideAndNext: 'Seen it, hide and pass →',
    yourWord: 'Your word is', youAreImpostor: 'You are the imposter!', noWord: 'You were not given a topic.',
    drawLabel: 'SHARED DRAWING', drawHeading: 'Player {player}, draw one line', drawInstructions: 'Draw one continuous line. No verbal hints or talking.',
    drawProgress: '{done} / {total} lines drawn', drawToContinue: 'Draw something to continue', doneDrawing: 'Line done – next player →',
    voteLabel: 'VOTE', voteTitle: 'Who was the imposter?', voteInstructions: 'Discuss together and choose one suspect.',
    suspectLabel: 'Our suspect', playerOption: 'Player {player}', reveal: 'Eliminate',
    resultLabel: 'GAME OVER', resultTitle: 'The imposter was...', correctVote: 'Correct guess! You found the imposter.',
    wrongVote: 'Wrong guess — the imposter got away this time.', normalWord: 'The shared topic was “{word}”.',
    differentWord: 'The imposter’s topic was “{word}”.', noImpostorWord: 'The imposter was given no topic.',
    restart: 'Play again →', eliminatedTitle: 'Eliminated player',
    eliminatedWasImpostor: '{player} was a saboteur.', eliminatedWasNotImpostor: '{player} was not a saboteur.',
    continueRound: 'Continue game →', continueDraw: 'Next drawing round →',
    continueVote: 'Continue to voting →', eliminatedLabel: 'VOTE RESULT'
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
  [['Piknik', 'Sünnipäev'], ['Picnic', 'Birthday']],
  [['Õun', 'Banaan'], ['Apple', 'Banana']],
  [['Mägi', 'Meri'], ['Mountain', 'Sea']],
  [['Raamat', 'Ajaleht'], ['Book', 'Newspaper']],
  [['Kuu', 'Päike'], ['Moon', 'Sun']],
  [['Kell', 'Kalender'], ['Clock', 'Calendar']],
  [['Kohv', 'Tee'], ['Coffee', 'Tea']],
  [['Pliiats', 'Pintsel'], ['Pencil', 'Paintbrush']],
  [['Jalgpall', 'Korvpall'], ['Soccer', 'Basketball']],
  [['Elevant', 'Kaelkirjak'], ['Elephant', 'Giraffe']],
  [['Hunt', 'Rebane'], ['Wolf', 'Fox']],
  [['Karu', 'Hirv'], ['Bear', 'Deer']],
  [['Kana', 'Part'], ['Chicken', 'Duck']],
  [['Haamer', 'Kruvikeeraja'], ['Hammer', 'Screwdriver']],
  [['Auto', 'Jalgratas'], ['Car', 'Bicycle']],
  [['Sild', 'Tunnel'], ['Bridge', 'Tunnel']],
  [['Telk', 'Haagissuvila'], ['Tent', 'Camper']],
  [['Päästerõngas', 'Paat'], ['Lifebuoy', 'Boat']],
  [['Lumelaud', 'Suusad'], ['Snowboard', 'Skis']],
  [['Lõke', 'Kamin'], ['Bonfire', 'Fireplace']],
  [['Porgand', 'Kapsas'], ['Carrot', 'Cabbage']],
  [['Maasikas', 'Mustikas'], ['Strawberry', 'Blueberry']],
  [['Arbuus', 'Melon'], ['Watermelon', 'Melon']],
  [['Kuuvarjutus', 'Virmalised'], ['Lunar eclipse', 'Northern lights']],
  [['Saar', 'Poolsaar'], ['Island', 'Peninsula']],
  [['Palee', 'Muuseum'], ['Palace', 'Museum']],
  [['Kroon', 'Müts'], ['Crown', 'Hat']],
  [['Tass', 'Kann'], ['Cup', 'Pitcher']],
  [['Mikrofon', 'Kõlar'], ['Microphone', 'Speaker']],
  [['Käekell', 'Taskukell'], ['Wristwatch', 'Pocket watch']],
  [['Maal', 'Skulptuur'], ['Painting', 'Sculpture']],
  [['Kino', 'Teater'], ['Cinema', 'Theater']],
  [['Postkast', 'Telefon'], ['Mailbox', 'Telephone']],
  [['Madrats', 'Diivan'], ['Mattress', 'Sofa']],
  [['Jõgi', 'Järv'], ['River', 'Lake']],
  [['Vihmavari', 'Vihmakeep'], ['Umbrella', 'Raincoat']],
  [['Võti', 'Lukk'], ['Key', 'Lock']],
  [['Uks', 'Aken'], ['Door', 'Window']],
  [['Särk', 'Püksid'], ['Shirt', 'Trousers']],
  [['Saabas', 'Sandaal'], ['Boot', 'Sandal']],
  [['Kindad', 'Sall'], ['Gloves', 'Scarf']],
  [['Vann', 'Dušš'], ['Bathtub', 'Shower']],
  [['Seep', 'Šampoon'], ['Soap', 'Shampoo']],
  [['Hambahari', 'Hambapasta'], ['Toothbrush', 'Toothpaste']],
  [['Külmkapp', 'Mikrolaineahi'], ['Refrigerator', 'Microwave']],
  [['Lusikas', 'Kahvel'], ['Spoon', 'Fork']],
  [['Taldrik', 'Kauss'], ['Plate', 'Bowl']],
  [['Pann', 'Pott'], ['Frying pan', 'Cooking pot']],
  [['Juust', 'Või'], ['Cheese', 'Butter']],
  [['Piim', 'Mahl'], ['Milk', 'Juice']],
  [['Sool', 'Suhkur'], ['Salt', 'Sugar']],
  [['Sibul', 'Küüslauk'], ['Onion', 'Garlic']],
  [['Kartul', 'Tomat'], ['Potato', 'Tomato']],
  [['Viinamari', 'Apelsin'], ['Grape', 'Orange']],
  [['Virsik', 'Ploom'], ['Peach', 'Plum']],
  [['Sidrun', 'Laim'], ['Lemon', 'Lime']],
  [['Ananass', 'Kookospähkel'], ['Pineapple', 'Coconut']],
  [['Hai', 'Vaal'], ['Shark', 'Whale']],
  [['Kaheksajalg', 'Meduus'], ['Octopus', 'Jellyfish']],
  [['Pingviin', 'Paabulind'], ['Penguin', 'Peacock']],
  [['Öökull', 'Kotkas'], ['Owl', 'Eagle']],
  [['Kilpkonn', 'Konn'], ['Turtle', 'Frog']],
  [['Tiiger', 'Lõvi'], ['Tiger', 'Lion']],
  [['Siga', 'Lehm'], ['Pig', 'Cow']],
  [['Lammas', 'Kits'], ['Sheep', 'Goat']],
  [['Ahv', 'Koala'], ['Monkey', 'Koala']],
  [['Sipelgas', 'Ämblik'], ['Ant', 'Spider']],
  [['Sääsk', 'Kärbes'], ['Mosquito', 'Fly']],
  [['Madu', 'Sisalik'], ['Snake', 'Lizard']],
  [['Hüljes', 'Merilõvi'], ['Seal', 'Sea lion']],
  [['Rott', 'Hiir'], ['Rat', 'Mouse']],
  [['Sebra', 'Ninasarvik'], ['Zebra', 'Rhinoceros']],
  [['Kaktus', 'Palm'], ['Cactus', 'Palm tree']],
  [['Roos', 'Tulp'], ['Rose', 'Tulip']],
  [['Tamm', 'Kask'], ['Oak', 'Birch']],
  [['Leht', 'Oks'], ['Leaf', 'Branch']],
  [['Päikesetõus', 'Päikeseloojang'], ['Sunrise', 'Sunset']],
  [['Pilv', 'Udu'], ['Cloud', 'Fog']],
  [['Äike', 'Lumesadu'], ['Thunderstorm', 'Snowfall']],
  [['Orkaan', 'Tornaado'], ['Hurricane', 'Tornado']],
  [['Rand', 'Mets'], ['Beach', 'Forest']],
  [['Juga', 'Koobas'], ['Waterfall', 'Cave']],
  [['Püramiid', 'Pilvelõhkuja'], ['Pyramid', 'Skyscraper']],
  [['Garaaž', 'Parkla'], ['Garage', 'Parking lot']],
  [['Kirves', 'Saag'], ['Axe', 'Saw']],
  [['Akordion', 'Trumm'], ['Accordion', 'Drum']]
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
let impostors = [];
let version = 'different';
let paperMode = false;
let selectedTopic = null;
let sharedWordIndex = 0;
let impostorWordIndex = 1;
let passPlayer = 0;
let revealedPlayer = -1;
let guessedPlayer = -1;
let currentDrawer = 0;
let strokes = [];
let roundStrokes = [];
let alive = [];
let drawingOrder = [];
let drawingTurn = 0;
let roundDrawn = 0;
let currentStroke = null;
let activePointerId = null;

function text(key, values = {}) {
  return Object.entries(values).reduce(
    (result, [name, value]) => result.replaceAll(`{${name}}`, value),
    translations[language][key]
  );
}

function topicWord(index) {
  return selectedTopic[language === 'et' ? 0 : 1][index];
}

function updateFullscreenButton() {
  const button = $('fullscreenButton');
  const supported = Boolean(document.documentElement.requestFullscreen && document.exitFullscreen);
  button.disabled = !supported;
  button.textContent = text(document.fullscreenElement ? 'exitFullscreen' : 'fullscreen');
  button.setAttribute('aria-pressed', String(Boolean(document.fullscreenElement)));
}

function showSection(sectionId) {
  sections.forEach((section) => section.classList.toggle('hidden', section.id !== sectionId));
  $('endGameButton').classList.toggle('hidden', sectionId === 'setup' || sectionId === 'resultPhase');
  document.querySelector('.game').classList.toggle('drawing-mode', sectionId === 'drawPhase');
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.title = text('title');
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = text(element.dataset.i18n);
  });
  $('etButton').classList.toggle('active', language === 'et');
  $('enButton').classList.toggle('active', language === 'en');
  $('etButton').setAttribute('aria-pressed', String(language === 'et'));
  $('enButton').setAttribute('aria-pressed', String(language === 'en'));
  updateFullscreenButton();
  const activeSection = sections.find((section) => !section.classList.contains('hidden'));
  if (activeSection && activeSection.id !== 'setup') {
    renderDynamicPhase();
  }
  if ($('rulesDialog').open) renderRules();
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
  const isImpostor = impostors.includes(revealedPlayer);
  const hasDifferentWord = isImpostor && version === 'different';
  if (isImpostor) {
    secretRole.textContent = text('yourWord');
  } else {
    secretRole.textContent = text('yourWord');
  }
  secretWord.textContent = isImpostor
    ? (hasDifferentWord ? topicWord(impostorWordIndex) : text('noWord'))
    : topicWord(sharedWordIndex);
  secretCard.classList.remove('hidden');
  showWordButton.classList.add('hidden');
  hideWordButton.classList.remove('hidden');
}

function startGame() {
  players = Number(playerCountSelect.value);
  version = gameVersionSelect.value;
  paperMode = $('paperMode').checked;
  const impostorCount = Math.max(1, Math.floor(players / 4));
  impostors = [...Array(players).keys()]
    .sort(() => Math.random() - 0.5)
    .slice(0, impostorCount);
  alive = Array(players).fill(true);
  passPlayer = 0;
  revealedPlayer = -1;
  guessedPlayer = -1;
  currentDrawer = 0;
  strokes = [];
  roundStrokes = [];
  currentStroke = null;
  const pairIndex = Math.floor(Math.random() * topicPairs.length);
  selectedTopic = topicPairs[pairIndex];
  sharedWordIndex = Math.random() < 0.5 ? 1 : 0;
  impostorWordIndex = 1 - sharedWordIndex;
  passHeading.textContent = text('passHeading', { player: 1 });
  secretCard.classList.add('hidden');
  showWordButton.classList.remove('hidden');
  hideWordButton.classList.add('hidden');
  showSection('passPhase');
}

function renderPlayerWord() {
  const player = passPlayer + 1;
  const isImpostor = impostors.includes(revealedPlayer);
  passHeading.textContent = text('passHeading', { player });
  secretRole.textContent = text('yourWord');
  secretWord.textContent = isImpostor
    ? (version === 'different' ? topicWord(impostorWordIndex) : text('noWord'))
    : topicWord(sharedWordIndex);
}

function beginDrawing(preserveDrawing = false) {
  drawingOrder = alive
    .map((isAlive, player) => isAlive ? player : -1)
    .filter((player) => player >= 0);
  drawingTurn = 0;
  currentDrawer = drawingOrder[0];
  roundDrawn = 0;
  if (!preserveDrawing) strokes = [];
  roundStrokes = Array(players).fill(null);
  currentStroke = null;
  showSection('drawPhase');
  setupCanvas();
  updateDrawUI();
}

function beginVoting() {
  populateSuspects();
  showSection('votePhase');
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
  [...strokes.filter(Boolean), ...(currentStroke ? [currentStroke] : [])].forEach((stroke) => {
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
  drawProgress.textContent = text('drawProgress', { done: roundDrawn, total: drawingOrder.length });
  const lineComplete = Boolean(roundStrokes[drawingOrder[drawingTurn]]);
  nextDrawerButton.disabled = currentStroke !== null || !lineComplete;
  nextDrawerButton.textContent = text(lineComplete ? 'doneDrawing' : 'drawToContinue');
}

function populateSuspects() {
  const selected = suspectSelect.value;
  suspectSelect.replaceChildren();
  for (let player = 0; player < players; player++) {
    if (!alive[player]) continue;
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
  $('resultLabel').textContent = text('eliminatedLabel');
  $('resultTitle').textContent = text('eliminatedTitle');
  const eliminatedName = text('playerOption', { player: guessedPlayer + 1 });
  impostorResult.textContent = eliminatedName;
  const wasImpostor = impostors.includes(guessedPlayer);
  voteFeedback.textContent = text(wasImpostor ? 'eliminatedWasImpostor' : 'eliminatedWasNotImpostor', { player: eliminatedName });
  wordResult.classList.add('hidden');
  $('restartButton').classList.add('hidden');
  $('continueRoundButton').classList.remove('hidden');

  const aliveImpostors = impostors.filter((player) => alive[player]).length;
  const aliveNonImpostors = alive.filter((isAlive, player) => isAlive && !impostors.includes(player)).length;
  const gameOver = aliveImpostors === 0 || aliveImpostors >= aliveNonImpostors;

  if (gameOver) {
    $('resultLabel').textContent = text('resultLabel');
    $('resultTitle').textContent = text('resultTitle');
    impostorResult.textContent = impostors
      .map((player) => text('playerOption', { player: player + 1 }))
      .join(', ');
    voteFeedback.textContent = text(wasImpostor ? 'correctVote' : 'wrongVote');
    wordResult.classList.remove('hidden');
    wordResult.textContent = [
      text('normalWord', { word: topicWord(sharedWordIndex) }),
      version === 'different' ? text('differentWord', { word: topicWord(impostorWordIndex) }) : text('noImpostorWord')
    ].join(' ');
    $('restartButton').classList.remove('hidden');
    $('continueRoundButton').classList.add('hidden');
  } else {
    $('continueRoundButton').textContent = paperMode ? text('continueVote') : text('continueDraw');
  }
}

function finishVote() {
  guessedPlayer = Number(suspectSelect.value);
  alive[guessedPlayer] = false;
  renderResult();
  showSection('resultPhase');
}

$('etButton').addEventListener('click', () => setLanguage('et'));
$('enButton').addEventListener('click', () => setLanguage('en'));
$('fullscreenButton').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await document.documentElement.requestFullscreen();
    }
  } catch (error) {
    console.error('Could not toggle fullscreen mode.', error);
  }
});
document.addEventListener('fullscreenchange', updateFullscreenButton);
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
    if (paperMode) beginVoting();
    else beginDrawing();
  }
});
drawingCanvas.addEventListener('pointerdown', (event) => {
  if (currentStroke || drawingTurn >= drawingOrder.length || roundStrokes[drawingOrder[drawingTurn]]) return;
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
  roundStrokes[drawingOrder[drawingTurn]] = currentStroke;
  strokes.push(currentStroke);
  roundDrawn++;
  currentStroke = null;
  activePointerId = null;
  redrawCanvas();
  updateDrawUI();
}
drawingCanvas.addEventListener('pointerup', endStroke);
drawingCanvas.addEventListener('pointercancel', endStroke);
nextDrawerButton.addEventListener('click', () => {
  if (drawingTurn + 1 < drawingOrder.length) {
    drawingTurn++;
    currentDrawer = drawingOrder[drawingTurn];
    if (!roundDrawn) roundDrawn = 0;
    updateDrawUI();
    return;
  }
  beginVoting();
});
$('revealButton').addEventListener('click', finishVote);
$('restartButton').addEventListener('click', () => showSection('setup'));
$('endGameButton').addEventListener('click', () => showSection('setup'));
$('continueRoundButton').addEventListener('click', () => {
  if (paperMode) beginVoting();
  else beginDrawing(true);
});
$('rulesButton').addEventListener('click', () => {
  renderRules();
  $('rulesDialog').showModal();
});
$('closeRulesButton').addEventListener('click', () => $('rulesDialog').close());
$('rulesDialog').addEventListener('click', (event) => {
  if (event.target === $('rulesDialog')) $('rulesDialog').close();
});
function renderRules() {
  const rules = language === 'et'
    ? [
        'Kõik mängijad peale valetajate saavad sama teema.',
        'Teistsuguse teema versioonis saab iga valetaja teistsuguse teema.',
        'Teema puudumise versioonis ei saa valetajad teemat.',
        'Iga 4 mängija kohta on üks valetaja. 3 mängija puhul on üks.',
        'Vaadake oma sõna ükshaaval, seejärel peitke see enne järgmise mängija juurde liikumist.',
        'Ekraanil joonistab iga mängija ühe joone. Paberil joonistatakse kordamööda paberil.',
        'Joonistamise ajal sõnadega suunata ei tohi.',
        'Lõpus hääletatakse üks mängija välja. Ekraan näitab, kas ta oli valetaja.',
        'Kui mäng pole lõppenud, algab uus joonistamisring ka siis, kui tavamängijaid on ühe võrra rohkem kui valetajaid.',
        'Varasemad joonistused jäävad alles. Mäng lõpeb, kui kõik valetajad on väljas või valetajaid on vähemalt sama palju kui tavamängijaid.'
      ]
    : [
        'All players except the saboteurs receive the same topic.',
        'In the different-topic version, each saboteur receives a different topic.',
        'In the no-topic version, saboteurs receive no topic.',
        'There is one saboteur per 4 players, with one saboteur for 3 players.',
        'View your word privately, then hide it before passing to the next player.',
        'On screen, each player draws one line. On paper, pass the paper and add one line in turn.',
        'Do not use words or verbal hints while drawing.',
        'Finally, vote to eliminate one player. The screen reveals whether that player was a saboteur.',
        'If the game is not over, start a new drawing round, including when regular players outnumber saboteurs by one.',
        'Previous drawings remain. The game ends when all saboteurs are eliminated or saboteurs equal or outnumber regular players.'
      ];
  $('rulesContent').innerHTML = `<ol class="rules-list">${rules.map((rule) => `<li>${rule}</li>`).join('')}</ol>`;
}
window.addEventListener('resize', () => {
  if (!$('drawPhase').classList.contains('hidden')) setupCanvas();
});

setLanguage(language);
