// result.js — Field Finder Results

const positionData = {
  GK: {
    name: 'Goalkeeper', abbr: 'GK', emoji: '🧤', zone: 'Defence',
    desc: 'The last line of defense and the team\'s ultimate guardian. You command the penalty area with authority, organize your defense like a general, and thrive under pressure when it matters most. Goalkeepers have a completely unique role — the only player allowed to use their hands — and they see the entire game unfold in front of them.',
    traits: ['Reflexes', 'Command', 'Distribution', 'Aerial Ability', 'Concentration', 'Leadership'],
    stats: { Defending: 95, Athleticism: 80, Vision: 85, Creativity: 40, 'Work Rate': 70 },
    roleModels: ['Manuel Neuer', 'Alisson Becker', 'Ederson', 'Gianluigi Buffon']
  },
  CB: {
    name: 'Center Back', abbr: 'CB', emoji: '🛡️', zone: 'Defence',
    desc: 'The cornerstone of any solid defense. You\'re physically dominant, positionally brilliant, and your reading of the game stops attacks before they even develop. Center-backs are the organizers, the aerial dominators, and often the emotional leaders of the team.',
    traits: ['Defending', 'Aerial Ability', 'Positioning', 'Leadership', 'Composure'],
    stats: { Defending: 92, Athleticism: 78, Vision: 65, Creativity: 35, 'Work Rate': 72 },
    roleModels: ['Virgil van Dijk', 'Rúben Dias', 'Thiago Silva', 'Franz Beckenbauer']
  },
  FB: {
    name: 'Full Back (RB/LB)', abbr: 'RB/LB', emoji: '🏃', zone: 'Defence',
    desc: 'The modern full back is one of soccer\'s most versatile roles. You defend your flank against wingers, but also burst forward to support attacks — delivering crosses, overlapping runs, and sometimes even cutting inside to score. You need pace, stamina, and tactical awareness in equal measure.',
    traits: ['Crossing', 'Pace', 'Stamina', 'Defending', 'Overlapping Runs'],
    stats: { Defending: 80, Athleticism: 88, Vision: 65, Creativity: 60, 'Work Rate': 87 },
    roleModels: ['Trent Alexander-Arnold', 'Andrew Robertson', 'Dani Alves', 'Philipp Lahm']
  },
  WB: {
    name: 'Wing Back (RWB/LWB)', abbr: 'RWB/LWB', emoji: '⚡', zone: 'Defence',
    desc: 'The wing back is the most attacking version of a defender — operating in three-center-back formations, you\'re expected to own the entire flank. Relentless in both directions, you need elite stamina, crossing ability, and defensive awareness. High risk, high reward.',
    traits: ['Stamina', 'Pace', 'Crossing', 'Defending', 'Two-Way Contribution'],
    stats: { Defending: 75, Athleticism: 95, Vision: 68, Creativity: 70, 'Work Rate': 95 },
    roleModels: ['Achraf Hakimi', 'Serge Aurier', 'Marcos Alonso', 'Ivan Perišić']
  },
  SW: {
    name: 'Sweeper (Libero)', abbr: 'SW', emoji: '🎯', zone: 'Defence',
    desc: 'A rare and specialized role — the sweeper sits behind the last line of defenders, mopping up anything that breaks through. Also known as the Libero, this position demands extraordinary reading of the game, composure, and often the freedom to carry the ball forward.',
    traits: ['Positioning', 'Reading the Game', 'Composure', 'Ball-Carrying', 'Intelligence'],
    stats: { Defending: 90, Athleticism: 70, Vision: 85, Creativity: 60, 'Work Rate': 70 },
    roleModels: ['Franco Baresi', 'Lothar Matthäus', 'Gaetano Scirea']
  },
  DM: {
    name: 'Defensive Midfielder', abbr: 'DM', emoji: '🔒', zone: 'Midfield',
    desc: 'The unsung engine of the midfield. You sit in front of the defenders, breaking up attacks before they get started, winning second balls, and shielding the back line. The DM is the team\'s insurance policy — always there, always reliable, and absolutely essential.',
    traits: ['Tackling', 'Interceptions', 'Positioning', 'Passing', 'Composure', 'Reading Play'],
    stats: { Defending: 88, Athleticism: 80, Vision: 72, Creativity: 50, 'Work Rate': 85 },
    roleModels: ['Rodri', 'Casemiro', 'Claude Makélélé', 'Sergio Busquets']
  },
  CM: {
    name: 'Central Midfielder', abbr: 'CM', emoji: '🧠', zone: 'Midfield',
    desc: 'The heartbeat of the team. Central midfielders dictate the tempo, link every part of the pitch, and are equally comfortable defending and attacking. You need vision, technique, intelligence, and the stamina to be involved in every phase of play.',
    traits: ['Vision', 'Passing', 'Stamina', 'Ball Control', 'Decision Making'],
    stats: { Defending: 72, Athleticism: 82, Vision: 88, Creativity: 75, 'Work Rate': 87 },
    roleModels: ['Kevin De Bruyne', 'Luka Modrić', 'Xavi Hernández', 'Andrea Pirlo']
  },
  B2B: {
    name: 'Box-to-Box Midfielder', abbr: 'CM (B2B)', emoji: '💪', zone: 'Midfield',
    desc: 'The complete midfielder. You defend in your own box in the first minute and attack in theirs in the next. Box-to-box players are the ultimate team players — no position on the field is unfamiliar to you. This role demands elite fitness, mental sharpness, and versatility.',
    traits: ['Stamina', 'Tackling', 'Passing', 'Shooting', 'Versatility', 'Engine'],
    stats: { Defending: 80, Athleticism: 95, Vision: 78, Creativity: 72, 'Work Rate': 97 },
    roleModels: ['Frank Lampard', 'Steven Gerrard', 'Patrick Vieira', "N'Golo Kanté"]
  },
  AM: {
    name: 'Attacking Midfielder', abbr: 'AM', emoji: '✨', zone: 'Midfield',
    desc: 'The team\'s creative genius. Playing behind the forwards, you\'re the one who unlocks defenses with a pass no one else sees. Creativity is your weapon — and when you have the ball, magic happens.',
    traits: ['Creativity', 'Vision', 'Dribbling', 'Through Balls', 'Set Pieces', 'Technique'],
    stats: { Defending: 45, Athleticism: 75, Vision: 95, Creativity: 95, 'Work Rate': 68 },
    roleModels: ['Mesut Özil', 'Juan Román Riquelme', 'Kaká', 'Bruno Fernandes']
  },
  WM: {
    name: 'Wide Midfielder', abbr: 'RM/LM', emoji: '🌊', zone: 'Midfield',
    desc: 'Operating on the flanks, the wide midfielder gives the team width, delivery, and dangerous crossing. You track back to help the full back, but you\'re at your best getting to the byline and putting balls into dangerous areas.',
    traits: ['Crossing', 'Pace', 'Stamina', 'Dribbling', 'Work Rate'],
    stats: { Defending: 63, Athleticism: 87, Vision: 78, Creativity: 82, 'Work Rate': 88 },
    roleModels: ['David Beckham', 'Ryan Giggs', 'Mesut Özil', 'Ashley Young']
  },
  ST: {
    name: 'Striker / Center Forward', abbr: 'ST/CF', emoji: '🎯', zone: 'Attack',
    desc: 'The most coveted position in soccer. Strikers live for one thing: the goal. You make runs that unsettle defenders, hold the ball up to bring teammates into play, and possess the ice-cold composure to finish when the moment comes. Every team is built around you.',
    traits: ['Finishing', 'Movement', 'Hold-Up Play', 'Aerial Ability', 'Composure', 'Clinical'],
    stats: { Defending: 30, Athleticism: 82, Vision: 70, Creativity: 72, 'Work Rate': 75 },
    roleModels: ['Erling Haaland', 'Robert Lewandowski', 'Ronaldo (R9)', 'Didier Drogba']
  },
  SS: {
    name: 'Second Striker', abbr: 'SS', emoji: '🔥', zone: 'Attack',
    desc: 'The second striker plays just behind the main forward — creative enough to unlock defenses, dangerous enough to score. You\'re the link between midfield and attack, a constant threat, and often the hardest player for defenders to mark.',
    traits: ['Link Play', 'Finishing', 'Off the Ball', 'Creativity', 'Movement'],
    stats: { Defending: 40, Athleticism: 80, Vision: 85, Creativity: 88, 'Work Rate': 78 },
    roleModels: ['Francesco Totti', 'Wayne Rooney', 'Carlos Tévez', 'Roberto Baggio']
  },
  W: {
    name: 'Winger', abbr: 'RW/LW', emoji: '🦅', zone: 'Attack',
    desc: 'The most exciting player on the pitch. Wingers take on defenders 1v1, dribble to the byline, cut inside to shoot, and create chaos in wide areas. Pure pace, trickery, and decisiveness in the final third make you the crowd\'s favorite.',
    traits: ['Pace', 'Dribbling', 'Crossing', 'Finishing', 'Direct Play', '1v1 Ability'],
    stats: { Defending: 40, Athleticism: 90, Vision: 78, Creativity: 92, 'Work Rate': 80 },
    roleModels: ['Kylian Mbappé', 'Mohamed Salah', 'Lionel Messi', 'Cristiano Ronaldo']
  }
};

function retakeQuiz() {
  localStorage.removeItem('ffAnswers');
  localStorage.removeItem('ffScores');
  localStorage.removeItem('ffCurrentQ');
  window.location.href = 'quiz.html';
}
window.retakeQuiz = retakeQuiz;

function renderResult() {
  var container = document.getElementById('resultMain');

  // Read scores
  var scoresRaw = localStorage.getItem('ffScores');

  if (!scoresRaw) {
    container.innerHTML =
      '<div style="text-align:center;padding:6rem 2rem">' +
        '<h2 style="font-family:\'Bebas Neue\',sans-serif;font-size:2.5rem;margin-bottom:1rem">NO QUIZ DATA FOUND</h2>' +
        '<p style="color:var(--mid-grey);margin-bottom:2rem">It looks like you haven\'t completed the quiz yet.</p>' +
        '<a href="quiz.html" class="btn-primary">TAKE THE QUIZ →</a>' +
      '</div>';
    return;
  }

  var scores;
  try { scores = JSON.parse(scoresRaw); } catch(e) { scores = {}; }

  if (!scores || Object.keys(scores).length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:4rem"><p>Something went wrong reading your scores.</p><a href="quiz.html" class="btn-primary">RETAKE QUIZ</a></div>';
    return;
  }

  // Sort positions by score descending
  var sorted = Object.keys(scores)
    .map(function(k) { return { key: k, val: scores[k] }; })
    .sort(function(a, b) { return b.val - a.val; });

  var topKey = sorted[0].key;
  var pos = positionData[topKey];

  if (!pos) {
    container.innerHTML = '<div style="text-align:center;padding:4rem"><p>Unknown position result. <a href="quiz.html">Retake quiz</a></p></div>';
    return;
  }

  // Stat bars
  var statBarsHTML = Object.keys(pos.stats).map(function(label) {
    var val = pos.stats[label];
    return '<div class="stat-bar-row">' +
      '<span class="stat-bar-label">' + label + '</span>' +
      '<div class="stat-bar-track"><div class="stat-bar-fill" data-val="' + val + '"></div></div>' +
    '</div>';
  }).join('');

  // Top 5 breakdown
  var top5 = sorted.slice(0, 5);
  var scoreBreakdownHTML = top5.map(function(item, i) {
    var pd = positionData[item.key];
    var name = pd ? pd.name : item.key;
    return '<div class="score-row ' + (i === 0 ? 'winner' : '') + '">' +
      '<span class="score-row-name">' + name + '</span>' +
      '<span class="score-row-val">' + item.val + ' pts</span>' +
    '</div>';
  }).join('');

  // Role models
  var roleModelsHTML = pos.roleModels.map(function(p) {
    return '<span class="role-model">' + p + '</span>';
  }).join('');

  // Traits
  var traitsHTML = pos.traits.map(function(t) {
    return '<span class="trait-tag">' + t + '</span>';
  }).join('');

  container.innerHTML =
    '<div class="result-banner">' +
      '<div class="result-label">YOUR POSITION IS</div>' +
      '<div class="result-position-name">' + pos.name.toUpperCase() + '</div>' +
      '<div class="result-abbr">' + pos.abbr + '</div>' +
      '<span class="result-emoji">' + pos.emoji + '</span>' +
    '</div>' +

    '<div class="result-cards">' +
      '<div class="result-card full">' +
        '<h3>About This Position</h3>' +
        '<p>' + pos.desc + '</p>' +
      '</div>' +
      '<div class="result-card">' +
        '<h3>Your Key Traits</h3>' +
        '<div class="traits-list">' + traitsHTML + '</div>' +
      '</div>' +
      '<div class="result-card">' +
        '<h3>Attribute Profile</h3>' +
        '<div class="stat-bars">' + statBarsHTML + '</div>' +
      '</div>' +
      '<div class="result-card">' +
        '<h3>Players to Study</h3>' +
        '<div class="role-models">' + roleModelsHTML + '</div>' +
      '</div>' +
      '<div class="result-card">' +
        '<h3>Your Top Positions</h3>' +
        '<div class="score-breakdown">' + scoreBreakdownHTML + '</div>' +
      '</div>' +
    '</div>' +

    '<div class="result-actions">' +
      '<button class="btn-primary" onclick="retakeQuiz()">RETAKE QUIZ</button>' +
      '<a href="positions.html" class="btn-ghost">EXPLORE ALL POSITIONS</a>' +
    '</div>';

  // Animate stat bars after DOM is painted
  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      document.querySelectorAll('.stat-bar-fill').forEach(function(bar) {
        bar.style.width = bar.getAttribute('data-val') + '%';
      });
    });
  });
}

renderResult();
