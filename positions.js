// positions.js — All Positions Page

const allPositions = [
  {
    key: 'GK', abbr: 'GK', name: 'Goalkeeper', zone: 'Goalkeeper',
    desc: 'The last line of defense — the only player allowed to use hands. Commands the penalty area, organizes the defense, and must be world-class in reflexes and distribution.',
    traits: ['Reflexes', 'Command', 'Distribution', 'Aerial Ability', 'Shot-Stopping']
  },
  {
    key: 'CB', abbr: 'CB', name: 'Center Back', zone: 'Defence',
    desc: 'Key central defenders responsible for stopping opposition forwards. Physically dominant, excellent in the air, and organized on the ground.',
    traits: ['Defending', 'Aerial Ability', 'Positioning', 'Strength']
  },
  {
    key: 'RB', abbr: 'RB/LB', name: 'Full Back', zone: 'Defence',
    desc: 'Positioned on the left or right, they defend against wingers and support attacks with overlapping runs and deliveries.',
    traits: ['Pace', 'Crossing', 'Defending', 'Stamina', 'Overlapping Runs']
  },
  {
    key: 'RWB', abbr: 'RWB/LWB', name: 'Wing Back', zone: 'Defence',
    desc: 'A more attacking full back used in three-center-back formations. Must cover the entire flank in both directions — extremely high stamina required.',
    traits: ['Stamina', 'Pace', 'Two-Way Play', 'Crossing', 'Dribbling']
  },
  {
    key: 'SW', abbr: 'SW', name: 'Sweeper (Libero)', zone: 'Defence',
    desc: 'A deep defender behind center-backs who cleans up anything that breaks through. Also known as the Libero — rare, intelligent, and hard to play against.',
    traits: ['Reading the Game', 'Composure', 'Ball-Carrying', 'Positioning']
  },
  {
    key: 'DM', abbr: 'DM', name: 'Defensive Midfielder', zone: 'Midfield',
    desc: 'Sits in front of defenders to break up attacks and regain possession. The team\'s shield — interrupting opposition build-up and protecting the defensive line.',
    traits: ['Tackling', 'Interceptions', 'Positioning', 'Composure', 'Passing']
  },
  {
    key: 'CM', abbr: 'CM', name: 'Central Midfielder', zone: 'Midfield',
    desc: 'Dictates the game in the center, bridging defense and attack. A complete player who links every phase of play with vision and technical quality.',
    traits: ['Vision', 'Passing', 'Stamina', 'Ball Control', 'Decision Making']
  },
  {
    key: 'B2B', abbr: 'CM', name: 'Box-to-Box Midfielder', zone: 'Midfield',
    desc: 'Covers the entire field — contributing to both defending and attacking in both boxes. The engine of the team: never stops, never hides.',
    traits: ['Stamina', 'Tackling', 'Shooting', 'Passing', 'Versatility']
  },
  {
    key: 'AM', abbr: 'AM', name: 'Attacking Midfielder', zone: 'Midfield',
    desc: 'Plays behind the forwards, focusing on creating scoring opportunities. The most creative player on the team — threading passes and unlocking defenses.',
    traits: ['Creativity', 'Vision', 'Dribbling', 'Through Balls', 'Technique']
  },
  {
    key: 'RM', abbr: 'RM/LM', name: 'Wide Midfielder', zone: 'Midfield',
    desc: 'Operates on the flanks, specialized in crossing and providing width. Tracks back to defend and bursts forward to deliver balls into dangerous areas.',
    traits: ['Crossing', 'Pace', 'Stamina', 'Work Rate', 'Delivery']
  },
  {
    key: 'ST', abbr: 'ST/CF', name: 'Striker / Center Forward', zone: 'Attack',
    desc: 'Primary goalscorer, playing highest up the field. The focal point of the attack — runs in behind, holds up play, and finishes with deadly composure.',
    traits: ['Finishing', 'Movement', 'Hold-Up Play', 'Composure', 'Clinical']
  },
  {
    key: 'SS', abbr: 'SS', name: 'Second Striker', zone: 'Attack',
    desc: 'Plays just behind the main striker, offering support and scoring. The link between midfield and attack — creative, mobile, and dangerous.',
    traits: ['Link Play', 'Finishing', 'Creativity', 'Movement', 'Off the Ball']
  },
  {
    key: 'RW', abbr: 'RW/LW', name: 'Winger', zone: 'Attack',
    desc: 'Wide attacking players focused on dribbling, crossing, and scoring. Takes players on 1v1, cuts inside, and is the most exhilarating player on the pitch.',
    traits: ['Pace', 'Dribbling', 'Crossing', '1v1 Ability', 'Direct Play']
  }
];

const zoneColors = {
  Goalkeeper: '#4a9eff',
  Defence: '#ff6b6b',
  Midfield: '#ffd93d',
  Attack: '#6bcb77'
};

function renderPositions() {
  const grid = document.getElementById('positionsGrid');
  if (!grid) return;

  // Group by zone
  const zones = ['Goalkeeper', 'Defence', 'Midfield', 'Attack'];
  let html = '';

  zones.forEach(zone => {
    const zonePosts = allPositions.filter(p => p.zone === zone);
    const color = zoneColors[zone] || 'var(--lime)';

    html += `<div class="zone-group" style="grid-column:1/-1">
      <div class="zone-header" style="font-family:'Bebas Neue',sans-serif;font-size:1.1rem;letter-spacing:0.12em;color:${color};text-transform:uppercase;margin:1.5rem 0 0.75rem;padding-bottom:0.5rem;border-bottom:1px solid rgba(255,255,255,0.07)">
        ${zone}
      </div>
    </div>`;

    zonePosts.forEach(pos => {
      const traitsHTML = pos.traits.map(t => `<span class="trait-tag">${t}</span>`).join('');
      html += `
        <div class="pos-card" onclick="toggleCard(this)" style="--zone-color:${color}">
          <div class="pos-card-header">
            <span class="pos-card-abbr" style="color:${color}">${pos.abbr}</span>
            <div>
              <div class="pos-card-name">${pos.name}</div>
              <div class="pos-card-zone">${pos.zone}</div>
            </div>
          </div>
          <div class="pos-card-desc">${pos.desc}</div>
          <div class="pos-card-details">
            <div class="traits-list" style="margin-top:0.5rem">${traitsHTML}</div>
          </div>
        </div>
      `;
    });
  });

  grid.innerHTML = html;
}

function toggleCard(card) {
  const details = card.querySelector('.pos-card-details');
  details.classList.toggle('open');
}

renderPositions();
