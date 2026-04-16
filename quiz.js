// quiz.js — Field Finder Quiz Logic

const POSITIONS = ['GK','CB','FB','WB','SW','DM','CM','B2B','AM','WM','ST','SS','W'];

const questions = [
  {
    category: "Physical Profile",
    text: "How would you describe your primary physical attribute?",
    options: [
      { text: "Explosive pace & acceleration", sub: "Can sprint long distances without tiring", scores: {WM:3, W:3, FB:2, WB:3, ST:2} },
      { text: "Strength & aerial ability", sub: "Win headers and hold off physical challenges", scores: {CB:3, ST:2, DM:2, SS:1} },
      { text: "Stamina & engine", sub: "Can cover the entire field all game long", scores: {B2B:3, CM:2, WB:2, DM:1} },
      { text: "Reflexes & coordination", sub: "Quick hands and feet, reaction-based", scores: {GK:4, SW:1} }
    ]
  },
  {
    category: "Game Awareness",
    text: "When your team has the ball, where do you instinctively position yourself?",
    options: [
      { text: "Stay deep, protect the goal", sub: "Last line of defense", scores: {GK:4, SW:3, CB:2} },
      { text: "Hold a central position, receive & recycle", sub: "Dictate from the middle", scores: {DM:3, CM:3, B2B:2} },
      { text: "Make runs in behind the defense", sub: "Attack the space", scores: {ST:3, W:2, SS:3} },
      { text: "Hug the touchline and demand the ball wide", sub: "Create width", scores: {WM:3, W:3, FB:2, WB:3} }
    ]
  },
  {
    category: "Defensive Mindset",
    text: "How much do you enjoy defending?",
    options: [
      { text: "It's my entire purpose — I live for clean sheets", sub: "Defending is my identity", scores: {GK:4, CB:4, SW:4, DM:3} },
      { text: "I'll do it, but I prefer to win the ball and move forward", sub: "Defensive contributor", scores: {DM:3, CM:2, B2B:3, FB:2} },
      { text: "I track back when I have to but attack is my focus", sub: "Occasional defender", scores: {WM:2, W:2, AM:1, SS:1, WB:2} },
      { text: "Defending? That's someone else's job", sub: "Pure attacker mentality", scores: {ST:3, SS:2, W:2} }
    ]
  },
  {
    category: "Creativity & Vision",
    text: "What's your most natural on-ball skill?",
    options: [
      { text: "Threading passes through tight spaces", sub: "Vision and passing range", scores: {AM:4, CM:3, B2B:2, DM:2} },
      { text: "1v1 dribbling — taking players on", sub: "Winger or creative dribbler", scores: {W:4, WM:3, AM:2, WB:2} },
      { text: "Positioning and finishing", sub: "Being in the right place to score", scores: {ST:4, SS:3, W:2} },
      { text: "Intercepting, tackling, distributing short", sub: "Read the game and win the ball", scores: {DM:4, CB:3, SW:3, CM:2} }
    ]
  },
  {
    category: "Leadership",
    text: "What leadership role do you naturally fall into?",
    options: [
      { text: "Organize and command everyone in front of me", sub: "Vocal, sees the whole field", scores: {GK:4, CB:3, SW:3, DM:2} },
      { text: "Lead by driving forward and creating chances", sub: "Action-based leadership", scores: {AM:3, B2B:3, CM:2, WM:2} },
      { text: "Be the focal point the team attacks toward", sub: "Target player and goalscorer", scores: {ST:4, SS:2} },
      { text: "Link play and keep things ticking over", sub: "Connector and distributor", scores: {CM:4, B2B:3, DM:2, SS:2} }
    ]
  },
  {
    category: "Preferred Zone",
    text: "Which zone of the field feels most like home to you?",
    options: [
      { text: "My own penalty box", sub: "Protecting the goal", scores: {GK:5, SW:3, CB:3} },
      { text: "The middle third / center of the pitch", sub: "Engine room", scores: {DM:3, CM:4, B2B:4, AM:2} },
      { text: "The final third — near the opposition goal", sub: "Where goals are scored", scores: {ST:4, SS:4, AM:3, W:3} },
      { text: "Wide areas on either flank", sub: "Touchline territory", scores: {WM:4, W:4, WB:3, FB:2} }
    ]
  },
  {
    category: "Goal Scoring",
    text: "How important is scoring goals to you personally?",
    options: [
      { text: "It's my primary reason to be on the pitch", sub: "Goalscorer mentality", scores: {ST:5, SS:3, W:3} },
      { text: "I enjoy scoring but assists give equal satisfaction", sub: "Contributes both ways", scores: {AM:3, W:3, SS:3, B2B:2} },
      { text: "I rarely get into scoring positions — that's fine", sub: "Defensive or deep role", scores: {DM:3, CM:2, CB:3} },
      { text: "I've never scored but I've saved many goals", sub: "Keeper mindset", scores: {GK:5, SW:2} }
    ]
  },
  {
    category: "Work Rate",
    text: "Describe your approach to movement without the ball:",
    options: [
      { text: "Constant pressing, sprinting, covering ground", sub: "Never stop running", scores: {B2B:4, WB:3, WM:3, DM:2} },
      { text: "Intelligent positioning — I work smarter, not harder", sub: "Read the game to save steps", scores: {CB:3, GK:3, SW:4, DM:2} },
      { text: "Make sharp, decisive runs into dangerous areas", sub: "Explosive bursts when it matters", scores: {ST:3, W:3, SS:3, AM:2} },
      { text: "Stay wide and available, stretch the defense", sub: "Create space for others", scores: {WM:4, W:3, WB:3, FB:2} }
    ]
  },
  {
    category: "Set Pieces",
    text: "What is your set-piece role?",
    options: [
      { text: "I'm in the wall or guarding the near post — then distributing fast", sub: "Goalkeeper / sweeper role", scores: {GK:5, SW:2} },
      { text: "Attacking runner in the box — trying to get on the end of it", sub: "Aerial threat", scores: {CB:3, ST:3, SS:2} },
      { text: "I take corners, free kicks, or penalties", sub: "Dead ball specialist", scores: {AM:4, CM:3, W:3, WM:3} },
      { text: "I drop back to help defend set-pieces for the opposition", sub: "Defensive shape", scores: {DM:3, B2B:2, CB:2, FB:2} }
    ]
  },
  {
    category: "Team Role",
    text: "Which best describes how your teammates rely on you?",
    options: [
      { text: "To keep clean sheets and organize the defense", sub: "Defensive anchor", scores: {GK:4, CB:4, DM:3, SW:3} },
      { text: "To create chances and unlock defenses", sub: "Creative spark", scores: {AM:4, CM:3, W:3, SS:2} },
      { text: "To be the outlet and score in tight moments", sub: "Finisher", scores: {ST:5, SS:4, W:2} },
      { text: "To cover ground and connect the team", sub: "Engine and connector", scores: {B2B:4, CM:3, WB:3, WM:2} }
    ]
  },
  {
    category: "Communication Style",
    text: "On the pitch, how do you communicate?",
    options: [
      { text: "Shouting instructions constantly — I see everything", sub: "Commander / organizer", scores: {GK:4, CB:3, SW:3, DM:2} },
      { text: "Mostly through movement and positioning", sub: "Lead by example", scores: {ST:3, W:3, AM:2} },
      { text: "Calling for the ball and linking with teammates", sub: "Connector and receiver", scores: {CM:4, B2B:3, SS:3, AM:2} },
      { text: "Giving wide options and overlapping calls", sub: "Wide player communication", scores: {WM:3, W:3, FB:3, WB:4} }
    ]
  },
  {
    category: "Ideal Game",
    text: "What does your perfect 90 minutes look like?",
    options: [
      { text: "5 saves, 1 catch — kept a clean sheet", sub: "Perfect goalkeeper game", scores: {GK:5} },
      { text: "Won 8 headers, made 4 clearances, 90% pass accuracy", sub: "Defensive excellence", scores: {CB:4, SW:4, DM:3} },
      { text: "2 goals, 1 assist — dominated in the final third", sub: "Attacking impact", scores: {ST:5, SS:4, W:4, AM:3} },
      { text: "10km covered, 3 tackles, 3 key passes — everywhere", sub: "Box-to-box contribution", scores: {B2B:5, CM:3, WB:3, WM:3} }
    ]
  }
];

// ── State ──────────────────────────────────────────────────────
let currentQ = 0;
let answers = {};

// On load: if coming from retake, start clean. Otherwise restore mid-quiz progress.
(function init() {
  var raw = localStorage.getItem('ffAnswers');
  if (raw) {
    try { answers = JSON.parse(raw); } catch(e) { answers = {}; }
  }
  var savedQ = parseInt(localStorage.getItem('ffCurrentQ') || '0');
  if (Object.keys(answers).length > 0 && savedQ > 0) {
    currentQ = Math.min(savedQ, questions.length - 1);
  }
  // Always clear any leftover scores so result page isn't confused
  localStorage.removeItem('ffScores');
})();

// ── Render ─────────────────────────────────────────────────────
function renderQuestion() {
  var q = questions[currentQ];
  var card = document.getElementById('quizCard');
  var letters = ['A','B','C','D'];

  var optionsHTML = q.options.map(function(opt, i) {
    var sel = answers[currentQ] === i ? 'selected' : '';
    return '<button class="option-btn ' + sel + '" onclick="selectOption(' + i + ')">' +
      '<span class="option-letter">' + letters[i] + '</span>' +
      '<span>' +
        '<div class="option-text">' + opt.text + '</div>' +
        '<div class="option-sub">' + opt.sub + '</div>' +
      '</span>' +
    '</button>';
  }).join('');

  card.innerHTML =
    '<div class="question-category">' + q.category + '</div>' +
    '<div class="question-text">' + q.text + '</div>' +
    '<div class="options-grid">' + optionsHTML + '</div>';

  var pct = Math.round((currentQ / questions.length) * 100);
  document.getElementById('progressBar').style.width = pct + '%';
  document.getElementById('progressPercent').textContent = pct + '%';
  document.getElementById('questionCounter').textContent = 'Question ' + (currentQ + 1) + ' of ' + questions.length;

  document.getElementById('prevBtn').disabled = currentQ === 0;
  var nextBtn = document.getElementById('nextBtn');
  nextBtn.disabled = answers[currentQ] === undefined;
  nextBtn.textContent = currentQ === questions.length - 1 ? 'SEE MY POSITION →' : 'NEXT →';
}

function selectOption(idx) {
  answers[currentQ] = idx;
  localStorage.setItem('ffAnswers', JSON.stringify(answers));
  renderQuestion();
}

function nextQuestion() {
  if (answers[currentQ] === undefined) return;
  if (currentQ === questions.length - 1) {
    calculateAndRedirect();
  } else {
    currentQ++;
    localStorage.setItem('ffCurrentQ', currentQ);
    renderQuestion();
  }
}

function prevQuestion() {
  if (currentQ > 0) {
    currentQ--;
    localStorage.setItem('ffCurrentQ', currentQ);
    renderQuestion();
  }
}

function calculateAndRedirect() {
  var scores = {};
  POSITIONS.forEach(function(p) { scores[p] = 0; });

  questions.forEach(function(q, qi) {
    var chosen = answers[qi];
    if (chosen === undefined) return;
    var opt = q.options[chosen];
    Object.keys(opt.scores).forEach(function(pos) {
      if (scores[pos] !== undefined) scores[pos] += opt.scores[pos];
    });
  });

  // Write scores, then navigate after a tick to guarantee the write completes
  localStorage.setItem('ffScores', JSON.stringify(scores));

  // Verify the write succeeded before navigating
  var verify = localStorage.getItem('ffScores');
  if (!verify) {
    alert('Could not save your results. Please try again.');
    return;
  }

  window.location.href = 'result.html';
}

// Expose for inline onclick attributes
window.selectOption = selectOption;
window.nextQuestion = nextQuestion;
window.prevQuestion = prevQuestion;

renderQuestion();
