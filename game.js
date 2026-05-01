"use strict";

const W = 1050;
const H = 660;
const MAX_WAVE = 5;

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const heroIconCanvas = document.getElementById("heroIcon");
const heroIconCtx = heroIconCanvas.getContext("2d");
const bossIconCanvas = document.getElementById("bossIcon");
const bossIconCtx = bossIconCanvas.getContext("2d");

const waveText = document.getElementById("waveText");
const creditsText = document.getElementById("creditsText");
const livesText = document.getElementById("livesText");
const statusText = document.getElementById("statusText");
const message = document.getElementById("message");
const selectedName = document.getElementById("selectedName");
const selectedRole = document.getElementById("selectedRole");
const speedBar = document.getElementById("speedBar");
const rangeBar = document.getElementById("rangeBar");
const damageBar = document.getElementById("damageBar");
const costText = document.getElementById("costText");
const heroList = document.getElementById("heroList");
const bossName = document.getElementById("bossName");
const bossTrack = document.getElementById("bossTrack");
const startWaveBtn = document.getElementById("startWaveBtn");
const restartBtn = document.getElementById("restartBtn");
const upgradeBtn = document.getElementById("upgradeBtn");
const sellBtn = document.getElementById("sellBtn");

const path = [
  { x: -30, y: 190 },
  { x: 290, y: 190 },
  { x: 290, y: 88 },
  { x: 470, y: 88 },
  { x: 470, y: 250 },
  { x: 640, y: 250 },
  { x: 640, y: 405 },
  { x: 450, y: 405 },
  { x: 450, y: 560 },
  { x: 720, y: 560 },
  { x: 720, y: 362 },
  { x: 928, y: 362 },
  { x: 928, y: 650 },
];

const buildings = [
  { x: 0, y: 0, w: 290, h: 158, color: "#7ed34f", kind: "park" },
  { x: 350, y: 0, w: 160, h: 150, color: "#cec4b5", kind: "roof" },
  { x: 530, y: 0, w: 185, h: 154, color: "#776c5c", kind: "darkRoof" },
  { x: 735, y: 0, w: 170, h: 160, color: "#f5d58d", kind: "roof" },
  { x: 22, y: 245, w: 278, h: 150, color: "#b7b7b7", kind: "roof" },
  { x: 342, y: 205, w: 142, h: 75, color: "#ffc0d6", kind: "roof" },
  { x: 520, y: 205, w: 135, h: 70, color: "#f2d987", kind: "roof" },
  { x: 715, y: 195, w: 180, h: 165, color: "#9bd8ff", kind: "roof" },
  { x: 318, y: 337, w: 170, h: 70, color: "#9bffe7", kind: "roof" },
  { x: 535, y: 330, w: 128, h: 112, color: "#a89986", kind: "roof" },
  { x: 722, y: 425, w: 170, h: 74, color: "#b9efe8", kind: "roof" },
  { x: 0, y: 452, w: 230, h: 86, color: "#858585", kind: "roof" },
  { x: 0, y: 548, w: 230, h: 112, color: "#caa465", kind: "roof" },
  { x: 258, y: 464, w: 142, h: 138, color: "#806982", kind: "roof" },
  { x: 415, y: 455, w: 250, h: 150, color: "#b7b7b7", kind: "roof" },
  { x: 715, y: 535, w: 210, h: 125, color: "#f4f2e9", kind: "helipad" },
  { x: 940, y: 338, w: 110, h: 200, color: "#e8e8e8", kind: "tower" },
  { x: 966, y: 565, w: 82, h: 70, color: "#9bd8ff", kind: "four" },
];

const slots = [
  [332, 205], [385, 235], [450, 245],
  [524, 220], [585, 222], [635, 220],
  [314, 337], [365, 372], [450, 382],
  [538, 338], [615, 360], [563, 420],
  [250, 474], [315, 535], [380, 486],
  [438, 515], [525, 555], [615, 515],
  [725, 168], [834, 170], [705, 520],
  [35, 245], [275, 250], [296, 395], [235, 452],
];

const heroes = {
  ironMan: {
    name: "Iron Man",
    short: "IM",
    cost: 85,
    speed: 8,
    rangeStat: 7,
    damageStat: 6,
    range: 145,
    damage: 18,
    cooldown: .32,
    color: "#d91e26",
    accent: "#ffd239",
    role: "Repulsor turret with piercing unibeam upgrades.",
    type: "bolt",
  },
  thor: {
    name: "Thor",
    short: "TH",
    cost: 115,
    speed: 5,
    rangeStat: 7,
    damageStat: 8,
    range: 155,
    damage: 23,
    cooldown: .74,
    color: "#6ec9ff",
    accent: "#f4fbff",
    role: "Lightning arcs between villains and can stun.",
    type: "lightning",
  },
  captainAmerica: {
    name: "Captain America",
    short: "CA",
    cost: 75,
    speed: 6,
    rangeStat: 6,
    damageStat: 5,
    range: 130,
    damage: 14,
    cooldown: .55,
    color: "#205bd4",
    accent: "#f7f7f7",
    role: "Shield ricochet that slows and controls groups.",
    type: "shield",
  },
  spiderman: {
    name: "Spider-Man",
    short: "SM",
    cost: 70,
    speed: 9,
    rangeStat: 6,
    damageStat: 3,
    range: 136,
    damage: 8,
    cooldown: .36,
    color: "#e72e2e",
    accent: "#f4f4f4",
    role: "Web shots slow villains and hold lanes together.",
    type: "web",
  },
  ghostRider: {
    name: "Ghost Rider",
    short: "GR",
    cost: 105,
    speed: 5,
    rangeStat: 6,
    damageStat: 7,
    range: 132,
    damage: 13,
    cooldown: .62,
    color: "#1d1d1d",
    accent: "#ff7a19",
    role: "Hellfire burns targets for 3 seconds.",
    type: "fire",
  },
  magneto: {
    name: "Magneto",
    short: "MG",
    cost: 125,
    speed: 4,
    rangeStat: 8,
    damageStat: 8,
    range: 170,
    damage: 28,
    cooldown: .9,
    color: "#8e41d6",
    accent: "#d32845",
    role: "Metal crush pulses hit armored villains hard.",
    type: "metal",
  },
};

const heroOrder = ["ironMan", "thor", "captainAmerica", "spiderman", "ghostRider", "magneto"];

const bosses = {
  1: {
    name: "Mole Man",
    color: "#7d5b36",
    accent: "#d7be71",
    hp: 760,
    speed: 34,
    radius: 25,
    reward: 160,
    text: "Wave 1: tunnels under the city and shakes nearby rooftops.",
  },
  3: {
    name: "MODOK",
    color: "#d6a83e",
    accent: "#7b3cff",
    hp: 1320,
    speed: 28,
    radius: 30,
    reward: 260,
    text: "Wave 3: psychic blasts briefly confuse several defenders.",
  },
  5: {
    name: "Dr. Doom",
    color: "#4e6658",
    accent: "#9aff83",
    hp: 2100,
    speed: 31,
    radius: 31,
    reward: 420,
    text: "Wave 5: shielded armor, summoned bots, and a final Doom surge.",
  },
};

const state = {
  wave: 0,
  credits: 360,
  lives: 100,
  status: "Ready",
  selectedHero: "ironMan",
  selectedTower: null,
  waveActive: false,
  spawnQueue: [],
  spawnTimer: 0,
  enemies: [],
  towers: [],
  projectiles: [],
  effects: [],
  floaters: [],
  time: 0,
  shake: 0,
  gameOver: false,
  victory: false,
};

function resetGame() {
  state.wave = 0;
  state.credits = 360;
  state.lives = 100;
  state.status = "Ready";
  state.selectedHero = "ironMan";
  state.selectedTower = null;
  state.waveActive = false;
  state.spawnQueue = [];
  state.spawnTimer = 0;
  state.enemies = [];
  state.towers = [];
  state.projectiles = [];
  state.effects = [];
  state.floaters = [];
  state.time = 0;
  state.shake = 0;
  state.gameOver = false;
  state.victory = false;
  setMessage("Choose a hero icon, place them on rooftop circles, then start wave 1.");
  renderPanel();
}

function setMessage(text) {
  message.textContent = text;
}

function renderPanel() {
  heroList.innerHTML = "";
  for (const key of heroOrder) {
    const button = document.createElement("button");
    button.className = `hero-button${state.selectedHero === key ? " active" : ""}`;
    button.type = "button";
    button.title = heroes[key].name;
    const mini = document.createElement("canvas");
    mini.width = 72;
    mini.height = 72;
    drawHeroIcon(mini.getContext("2d"), key, 72, true);
    button.appendChild(mini);
    button.addEventListener("click", () => {
      state.selectedHero = key;
      state.selectedTower = null;
      renderPanel();
    });
    heroList.appendChild(button);
  }
  renderSelection();
  renderBossTrack();
  updateHud();
}

function renderSelection() {
  const tower = state.selectedTower;
  const hero = heroes[tower ? tower.hero : state.selectedHero];
  selectedName.textContent = hero.name;
  selectedRole.textContent = tower ? `Tier ${tower.tier} ${hero.role}` : hero.role;
  costText.textContent = tower && tower.tier < 3 ? upgradeCost(tower) : hero.cost;
  speedBar.style.width = `${hero.speed * 10}%`;
  rangeBar.style.width = `${hero.rangeStat * 10}%`;
  damageBar.style.width = `${hero.damageStat * 10}%`;
  drawHeroIcon(heroIconCtx, tower ? tower.hero : state.selectedHero, heroIconCanvas.width, false);
  drawHeroIcon(bossIconCtx, nextBossKey(), bossIconCanvas.width, false, true);
  bossName.textContent = nextBossLabel();
  upgradeBtn.disabled = !canUpgrade();
  sellBtn.disabled = !state.selectedTower;
}

function renderBossTrack() {
  bossTrack.innerHTML = [1, 3, 5].map((wave) => {
    const boss = bosses[wave];
    const stateText = state.wave >= wave && !state.waveActive ? "cleared or active" : `wave ${wave}`;
    return `<strong>${boss.name}</strong> - ${stateText}<br>${boss.text}`;
  }).join("<br><br>");
}

function updateHud() {
  waveText.textContent = `${state.wave}/${MAX_WAVE}`;
  creditsText.textContent = Math.floor(state.credits);
  livesText.textContent = Math.max(0, Math.floor(state.lives));
  statusText.textContent = state.status;
  startWaveBtn.disabled = state.waveActive || state.gameOver || state.victory || state.wave >= MAX_WAVE;
  upgradeBtn.disabled = !canUpgrade();
  sellBtn.disabled = !state.selectedTower;
}

function nextBossKey() {
  if (state.wave < 1) return 1;
  if (state.wave < 3) return 3;
  return 5;
}

function nextBossLabel() {
  if (state.victory) return "Defeated";
  return bosses[nextBossKey()].name;
}

function startWave() {
  if (state.waveActive || state.gameOver || state.victory || state.wave >= MAX_WAVE) return;
  state.wave += 1;
  state.waveActive = true;
  state.status = bosses[state.wave] ? "Boss" : "Attack";
  state.spawnQueue = buildWave(state.wave);
  state.spawnTimer = .1;
  setMessage(bosses[state.wave] ? `${bosses[state.wave].name} enters the city.` : `Wave ${state.wave}: villain pressure is rising.`);
  updateHud();
}

function buildWave(wave) {
  const queue = [];
  const count = 14 + wave * 8;
  for (let i = 0; i < count; i += 1) {
    let kind = "raider";
    if (wave >= 2 && i % 4 === 0) kind = "drone";
    if (wave >= 3 && i % 5 === 1) kind = "armored";
    if (wave >= 4 && i % 6 === 2) kind = "doomBot";
    if (wave >= 5 && i % 3 === 0) kind = "elite";
    queue.push({ kind, delay: Math.max(.18, .48 - wave * .045) });
  }
  if (bosses[wave]) {
    queue.splice(Math.floor(queue.length * .55), 0, { kind: "boss", delay: .85, wave });
  }
  return queue;
}

function enemyTemplate(kind, bossWave) {
  if (kind === "boss") {
    const boss = bosses[bossWave];
    return { ...boss, kind, boss: true, maxHp: boss.hp, armor: bossWave === 5 ? .22 : .08 };
  }
  const scale = 1 + state.wave * .22;
  const templates = {
    raider: { name: "Raider", hp: 54 * scale, speed: 72, radius: 11, reward: 12, color: "#151515", accent: "#f4d34f", armor: 0 },
    drone: { name: "Hover Drone", hp: 46 * scale, speed: 104, radius: 10, reward: 15, color: "#272727", accent: "#7ee4ff", armor: 0 },
    armored: { name: "Armored Guard", hp: 96 * scale, speed: 56, radius: 13, reward: 21, color: "#1f2328", accent: "#c6c6c6", armor: .16 },
    doomBot: { name: "Doom Bot", hp: 118 * scale, speed: 60, radius: 14, reward: 25, color: "#375043", accent: "#91ff82", armor: .18 },
    elite: { name: "Elite Villain", hp: 145 * scale, speed: 66, radius: 15, reward: 31, color: "#2e1747", accent: "#c67bff", armor: .14 },
  };
  const picked = templates[kind];
  return { ...picked, maxHp: picked.hp, boss: false, kind };
}

function spawnEnemy(spec) {
  const start = path[0];
  const enemy = {
    ...enemyTemplate(spec.kind, spec.wave),
    x: start.x,
    y: start.y,
    segment: 0,
    progress: 0,
    slow: 0,
    burn: 0,
    stun: 0,
    mark: 0,
    ability: 3.5,
    phase: 1,
  };
  state.enemies.push(enemy);
  if (enemy.boss) burst(enemy.x, enemy.y, enemy.accent, 42, 150);
}

function placeTower(x, y) {
  const slot = nearestSlot(x, y);
  if (!slot) return false;
  const hero = heroes[state.selectedHero];
  if (state.credits < hero.cost) {
    setMessage(`Need ${hero.cost} credits for ${hero.name}.`);
    return true;
  }
  state.credits -= hero.cost;
  const tower = {
    hero: state.selectedHero,
    x: slot.x,
    y: slot.y,
    tier: 1,
    range: hero.range,
    damage: hero.damage,
    cooldownBase: hero.cooldown,
    cooldown: 0,
    disabled: 0,
    angle: 0,
  };
  state.towers.push(tower);
  state.selectedTower = tower;
  burst(tower.x, tower.y, hero.accent, 18, 90);
  setMessage(`${hero.name} deployed.`);
  renderSelection();
  return true;
}

function nearestSlot(x, y) {
  let best = null;
  for (const [sx, sy] of slots) {
    const occupied = state.towers.some((tower) => distance(tower.x, tower.y, sx, sy) < 25);
    if (occupied) continue;
    const d = distance(x, y, sx, sy);
    if (d < 34 && (!best || d < best.d)) best = { x: sx, y: sy, d };
  }
  return best;
}

function selectTower(x, y) {
  let picked = null;
  for (const tower of state.towers) {
    const d = distance(x, y, tower.x, tower.y);
    if (d < 28 && (!picked || d < picked.d)) picked = { tower, d };
  }
  state.selectedTower = picked ? picked.tower : null;
  renderSelection();
  return Boolean(picked);
}

function upgradeCost(tower) {
  return Math.floor(heroes[tower.hero].cost * (.75 + tower.tier * .55));
}

function canUpgrade() {
  return state.selectedTower && state.selectedTower.tier < 3 && state.credits >= upgradeCost(state.selectedTower);
}

function upgradeSelected() {
  const tower = state.selectedTower;
  if (!canUpgrade()) return;
  state.credits -= upgradeCost(tower);
  tower.tier += 1;
  tower.damage *= tower.tier === 2 ? 1.45 : 1.6;
  tower.range += tower.tier === 2 ? 18 : 22;
  tower.cooldownBase *= tower.tier === 2 ? .86 : .78;
  burst(tower.x, tower.y, heroes[tower.hero].accent, 25, 120);
  setMessage(`${heroes[tower.hero].name} upgraded to tier ${tower.tier}.`);
  renderSelection();
}

function sellSelected() {
  const tower = state.selectedTower;
  if (!tower) return;
  state.credits += Math.floor(heroes[tower.hero].cost * (.5 + tower.tier * .18));
  state.towers = state.towers.filter((item) => item !== tower);
  state.selectedTower = null;
  setMessage("Defender sold.");
  renderSelection();
}

function update(dt) {
  state.time += dt;
  state.shake = Math.max(0, state.shake - dt * 14);
  spawnUpdate(dt);
  towersUpdate(dt);
  enemiesUpdate(dt);
  projectilesUpdate(dt);
  effectsUpdate(dt);
  waveEndCheck();
  updateHud();
}

function spawnUpdate(dt) {
  if (!state.waveActive || !state.spawnQueue.length) return;
  state.spawnTimer -= dt;
  if (state.spawnTimer <= 0) {
    const spec = state.spawnQueue.shift();
    spawnEnemy(spec);
    state.spawnTimer = spec.delay;
  }
}

function towersUpdate(dt) {
  for (const tower of state.towers) {
    tower.disabled = Math.max(0, tower.disabled - dt);
    tower.cooldown -= dt;
    if (tower.disabled > 0 || tower.cooldown > 0) continue;
    const target = findTarget(tower);
    if (!target) continue;
    tower.angle = Math.atan2(target.y - tower.y, target.x - tower.x);
    fire(tower, target);
    tower.cooldown = tower.cooldownBase;
  }
}

function findTarget(tower) {
  let best = null;
  for (const enemy of state.enemies) {
    if (enemy.hp <= 0 || distance(tower.x, tower.y, enemy.x, enemy.y) > tower.range) continue;
    if (!best || enemy.progress > best.progress || enemy.boss) best = enemy;
  }
  return best;
}

function fire(tower, target) {
  const hero = heroes[tower.hero];
  if (hero.type === "lightning") return lightning(tower, target);
  if (hero.type === "shield") return shield(tower, target);
  if (hero.type === "metal") return metal(tower, target);
  state.projectiles.push({
    x: tower.x,
    y: tower.y,
    target,
    hero: tower.hero,
    color: hero.accent,
    damage: tower.damage,
    speed: hero.type === "web" ? 420 : 500,
    tier: tower.tier,
    radius: hero.type === "fire" ? 6 : 4,
  });
  spark(tower.x, tower.y, hero.accent, 4);
}

function lightning(tower, first) {
  const hits = [first];
  let current = first;
  for (let i = 0; i < tower.tier + 1; i += 1) {
    let next = null;
    for (const enemy of state.enemies) {
      if (hits.includes(enemy) || enemy.hp <= 0) continue;
      if (distance(current.x, current.y, enemy.x, enemy.y) < 110) next = enemy;
    }
    if (!next) break;
    hits.push(next);
    current = next;
  }
  let from = tower;
  hits.forEach((enemy, index) => {
    damage(enemy, tower.damage * (1 - index * .12), "energy");
    if (Math.random() < .2 + tower.tier * .08) enemy.stun = Math.max(enemy.stun, .22);
    beam(from.x, from.y, enemy.x, enemy.y, "#e8fbff", 16);
    from = enemy;
  });
}

function shield(tower, first) {
  let from = tower;
  const hits = [first];
  for (const enemy of state.enemies) {
    if (hits.length >= tower.tier + 2) break;
    if (enemy !== first && enemy.hp > 0 && distance(first.x, first.y, enemy.x, enemy.y) < 95) hits.push(enemy);
  }
  for (const enemy of hits) {
    damage(enemy, tower.damage, "physical");
    enemy.slow = Math.max(enemy.slow, .8);
    beam(from.x, from.y, enemy.x, enemy.y, "#ffffff", 9);
    from = enemy;
  }
}

function metal(tower, target) {
  damage(target, tower.damage * (target.armor ? 1.35 : 1), "metal");
  target.slow = Math.max(target.slow, .35);
  beam(tower.x, tower.y, target.x, target.y, "#d32845", 18);
  for (const enemy of state.enemies) {
    if (enemy !== target && distance(enemy.x, enemy.y, target.x, target.y) < 54 + tower.tier * 14) {
      damage(enemy, tower.damage * .4, "metal");
    }
  }
}

function projectileHit(p) {
  if (!p.target || p.target.hp <= 0) return;
  if (p.hero === "spiderman") {
    damage(p.target, p.damage, "web");
    p.target.slow = Math.max(p.target.slow, 1.65 + p.tier * .32);
    webBurst(p.target.x, p.target.y);
  } else if (p.hero === "ghostRider") {
    damage(p.target, p.damage, "fire");
    p.target.burn = Math.max(p.target.burn, 3);
    fireBurst(p.target.x, p.target.y);
  } else {
    damage(p.target, p.damage, "energy");
    if (p.tier >= 2) {
      for (const enemy of state.enemies) {
        if (enemy !== p.target && distance(enemy.x, enemy.y, p.target.x, p.target.y) < 45) damage(enemy, p.damage * .28, "splash");
      }
    }
    if (p.tier >= 3 && Math.random() < .22) {
      beam(p.x, p.y, p.target.x, p.target.y, "#fff1a4", 20);
      damage(p.target, p.damage * 1.15, "unibeam");
    }
  }
}

function enemiesUpdate(dt) {
  for (const enemy of state.enemies) {
    enemy.slow = Math.max(0, enemy.slow - dt);
    enemy.burn = Math.max(0, enemy.burn - dt);
    enemy.stun = Math.max(0, enemy.stun - dt);
    enemy.mark = Math.max(0, enemy.mark - dt);
    if (enemy.burn > 0) {
      damage(enemy, 10 * dt, "fireDot", true);
      if (Math.random() < .2) trail(enemy.x, enemy.y, "#ff7a19");
    }
    if (enemy.boss) bossAbility(enemy, dt);
    if (enemy.hp <= 0 || enemy.stun > 0) continue;
    const mult = enemy.slow > 0 ? .45 : 1;
    move(enemy, enemy.speed * mult * dt);
  }
  for (const enemy of state.enemies) {
    if (enemy.segment >= path.length - 1 && enemy.hp > 0) {
      state.lives -= enemy.boss ? 30 : 6;
      enemy.hp = 0;
      state.shake = Math.max(state.shake, 8);
      setMessage(`${enemy.name} broke through to Stark Tower.`);
    }
  }
  state.enemies = state.enemies.filter((enemy) => enemy.hp > 0 && enemy.segment < path.length - 1);
  if (state.lives <= 0 && !state.gameOver) {
    state.lives = 0;
    state.status = "Defeated";
    state.gameOver = true;
    state.waveActive = false;
    setMessage("Stark Tower fell. Restart and rebuild your rooftop defense.");
  }
}

function bossAbility(enemy, dt) {
  enemy.ability -= dt;
  if (enemy.name === "Dr. Doom") {
    const hpRatio = enemy.hp / enemy.maxHp;
    enemy.phase = hpRatio < .35 ? 3 : hpRatio < .68 ? 2 : 1;
  }
  if (enemy.ability > 0) return;
  if (enemy.name === "Mole Man") {
    state.shake = Math.max(state.shake, 8);
    for (const tower of state.towers) {
      if (distance(tower.x, tower.y, enemy.x, enemy.y) < 145) tower.disabled = Math.max(tower.disabled, 1.1);
    }
    quake(enemy.x, enemy.y);
    setMessage("Mole Man shakes nearby rooftops.");
    enemy.ability = 5;
  } else if (enemy.name === "MODOK") {
    const shuffled = [...state.towers].sort(() => Math.random() - .5).slice(0, 3);
    shuffled.forEach((tower) => { tower.disabled = Math.max(tower.disabled, 1.8); });
    beam(enemy.x - 70, enemy.y, enemy.x + 70, enemy.y, "#b25aff", 22);
    setMessage("MODOK scrambles defender targeting.");
    enemy.ability = 4.7;
  } else if (enemy.name === "Dr. Doom") {
    if (enemy.phase >= 2) {
      spawnEnemy({ kind: "doomBot" });
      spawnEnemy({ kind: "doomBot" });
      setMessage("Dr. Doom summons Doom Bots.");
    }
    if (enemy.phase >= 3) {
      state.towers.forEach((tower) => {
        if (Math.random() < .35) tower.disabled = Math.max(tower.disabled, 1.4);
      });
      state.shake = Math.max(state.shake, 7);
      setMessage("Doom surge overloads scattered defenders.");
    }
    enemy.ability = 5.2;
  }
}

function move(enemy, amount) {
  while (amount > 0 && enemy.segment < path.length - 1) {
    const a = path[enemy.segment];
    const b = path[enemy.segment + 1];
    const d = distance(enemy.x, enemy.y, b.x, b.y);
    if (amount >= d) {
      enemy.x = b.x;
      enemy.y = b.y;
      enemy.segment += 1;
      amount -= d;
    } else {
      enemy.x += ((b.x - enemy.x) / d) * amount;
      enemy.y += ((b.y - enemy.y) / d) * amount;
      amount = 0;
    }
  }
  enemy.progress = enemy.segment * 1000 + distance(path[0].x, path[0].y, enemy.x, enemy.y);
}

function projectilesUpdate(dt) {
  for (const p of state.projectiles) {
    if (!p.target || p.target.hp <= 0) {
      p.dead = true;
      continue;
    }
    const d = distance(p.x, p.y, p.target.x, p.target.y);
    if (d < p.speed * dt) {
      projectileHit(p);
      p.dead = true;
    } else {
      p.x += ((p.target.x - p.x) / d) * p.speed * dt;
      p.y += ((p.target.y - p.y) / d) * p.speed * dt;
      trail(p.x, p.y, p.color);
    }
  }
  state.projectiles = state.projectiles.filter((p) => !p.dead);
}

function damage(enemy, amount, kind, silent = false) {
  const armorPierce = kind === "metal" || kind === "unibeam" ? 0 : enemy.armor || 0;
  const dealt = Math.max(1, amount * (1 - armorPierce));
  enemy.hp -= dealt;
  if (!silent && Math.random() < .22) floating(enemy.x, enemy.y - enemy.radius - 9, Math.floor(dealt));
  if (enemy.hp <= 0) {
    state.credits += enemy.reward;
    burst(enemy.x, enemy.y, enemy.accent || enemy.color, enemy.boss ? 58 : 16, enemy.boss ? 180 : 75);
    if (enemy.boss) setMessage(`${enemy.name} defeated.`);
  }
}

function waveEndCheck() {
  if (!state.waveActive || state.spawnQueue.length || state.enemies.length) return;
  state.waveActive = false;
  if (state.wave >= MAX_WAVE) {
    state.victory = true;
    state.status = "Victory";
    setMessage("Dr. Doom is defeated. Stark Tower stands.");
  } else {
    state.status = "Ready";
    state.credits += 70 + state.wave * 30;
    setMessage(`Wave ${state.wave} cleared. Place or upgrade defenders before the next wave.`);
  }
  renderBossTrack();
  renderSelection();
}

function draw() {
  const sx = (Math.random() - .5) * state.shake;
  const sy = (Math.random() - .5) * state.shake;
  ctx.save();
  ctx.clearRect(0, 0, W, H);
  ctx.translate(sx, sy);
  drawCity();
  drawRoad();
  drawSlots();
  drawTowers();
  drawEnemies();
  drawProjectiles();
  drawEffects();
  drawFloaters();
  ctx.restore();
}

function drawCity() {
  ctx.fillStyle = "#474b4c";
  ctx.fillRect(0, 0, W, H);

  for (const b of buildings) {
    ctx.save();
    ctx.fillStyle = b.color;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeStyle = "rgba(0,0,0,.28)";
    ctx.lineWidth = 3;
    ctx.strokeRect(b.x, b.y, b.w, b.h);

    if (b.kind === "park") {
      ctx.fillStyle = "rgba(255,255,255,.28)";
      ctx.beginPath();
      ctx.arc(b.x + 190, b.y + 76, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.55)";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(b.x + 190, b.y + 76, 32, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(b.x + 164, b.y + 50);
      ctx.lineTo(b.x + 216, b.y + 102);
      ctx.moveTo(b.x + 216, b.y + 50);
      ctx.lineTo(b.x + 164, b.y + 102);
      ctx.stroke();
      ctx.fillStyle = "#164b16";
      for (let i = 0; i < 55; i += 1) {
        ctx.beginPath();
        ctx.arc(b.x + (i * 41) % b.w, b.y + 12 + (i * 29) % (b.h - 24), 4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (b.kind === "helipad") {
      ctx.strokeStyle = "#e7d668";
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.arc(b.x + 70, b.y + 58, 38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(b.x + 142, b.y + 58, 38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(b.x + 42, b.y + 28);
      ctx.lineTo(b.x + 168, b.y + 105);
      ctx.moveTo(b.x + 168, b.y + 28);
      ctx.lineTo(b.x + 42, b.y + 105);
      ctx.stroke();
    } else if (b.kind === "tower") {
      ctx.fillStyle = "#d31d23";
      ctx.beginPath();
      ctx.ellipse(b.x + 72, b.y + 86, 44, 68, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "#d31d23";
      ctx.lineWidth = 18;
      ctx.stroke();
      ctx.fillStyle = "#f4d04a";
      ctx.fillRect(b.x + 65, b.y + 35, 15, 105);
    } else if (b.kind === "four") {
      ctx.fillStyle = "#23627b";
      ctx.font = "800 52px Trebuchet MS";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("4", b.x + b.w / 2, b.y + b.h / 2 + 3);
    } else {
      drawRoofGrid(b);
    }
    ctx.restore();
  }

  drawCarsAndScorch();
}

function drawRoofGrid(b) {
  ctx.strokeStyle = "rgba(255,255,255,.22)";
  ctx.lineWidth = 1;
  const step = 42;
  for (let x = b.x + step; x < b.x + b.w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, b.y + 6);
    ctx.lineTo(x, b.y + b.h - 6);
    ctx.stroke();
  }
  for (let y = b.y + step; y < b.y + b.h; y += step) {
    ctx.beginPath();
    ctx.moveTo(b.x + 6, y);
    ctx.lineTo(b.x + b.w - 6, y);
    ctx.stroke();
  }
}

function drawCarsAndScorch() {
  const cars = [
    [910, 90, "#ffd642", .8], [710, 408, "#e02a23", -.2], [250, 452, "#f2f2f2", -1.8],
    [690, 470, "#e02a23", .2], [935, 137, "#f1f1f1", 1.5], [306, 160, "#222", -.4],
  ];
  for (const [x, y, color, rot] of cars) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.fillRect(-13, -7, 26, 14);
    ctx.fillStyle = "rgba(255,255,255,.75)";
    ctx.fillRect(-4, -5, 8, 10);
    ctx.restore();
  }
  ctx.fillStyle = "rgba(0,0,0,.32)";
  for (const [x, y, rx, ry] of [[305, 190, 34, 16], [315, 340, 26, 12], [355, 312, 30, 15], [640, 375, 25, 13]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, -.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawRoad() {
  ctx.save();
  ctx.lineCap = "butt";
  ctx.lineJoin = "miter";
  ctx.strokeStyle = "#303536";
  ctx.lineWidth = 58;
  strokePath(path);
  ctx.strokeStyle = "rgba(255,255,255,.12)";
  ctx.lineWidth = 2;
  ctx.setLineDash([12, 18]);
  ctx.lineDashOffset = -state.time * 22;
  strokePath(path);
  ctx.restore();
}

function strokePath(points) {
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i].x, points[i].y);
  ctx.stroke();
}

function drawSlots() {
  for (const [x, y] of slots) {
    const occupied = state.towers.some((tower) => distance(tower.x, tower.y, x, y) < 25);
    if (occupied) continue;
    ctx.save();
    ctx.globalAlpha = .74 + Math.sin(state.time * 4 + x) * .18;
    ctx.fillStyle = "#070707";
    ctx.strokeStyle = "#ffdd3c";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffdd3c";
    ctx.beginPath();
    ctx.arc(x + 5, y - 6, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawTowers() {
  for (const tower of state.towers) {
    const hero = heroes[tower.hero];
    if (tower === state.selectedTower) {
      ctx.save();
      ctx.globalAlpha = .14;
      ctx.fillStyle = hero.accent;
      ctx.beginPath();
      ctx.arc(tower.x, tower.y, tower.range, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawHeroTurret(ctx, tower.hero, tower.x, tower.y, tower.angle, tower.tier, tower.disabled > 0);
  }
}

function drawEnemies() {
  for (const enemy of state.enemies) {
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,.35)";
    ctx.beginPath();
    ctx.ellipse(enemy.x, enemy.y + enemy.radius + 4, enemy.radius * 1.1, enemy.radius * .45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = enemy.accent || enemy.color;
    ctx.shadowBlur = enemy.boss ? 16 : 7;
    if (enemy.boss) {
      drawBossIcon(ctx, enemy.name, enemy.x, enemy.y, enemy.radius);
      ctx.font = "900 13px Trebuchet MS";
      ctx.textAlign = "center";
      ctx.fillStyle = "#fff";
      ctx.strokeStyle = "#111";
      ctx.lineWidth = 4;
      ctx.strokeText(enemy.name, enemy.x, enemy.y - enemy.radius - 18);
      ctx.fillText(enemy.name, enemy.x, enemy.y - enemy.radius - 18);
    } else {
      ctx.fillStyle = "#050505";
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = enemy.accent;
      ctx.beginPath();
      ctx.arc(enemy.x + 4, enemy.y - 5, enemy.radius * .28, 0, Math.PI * 2);
      ctx.fill();
    }
    drawHealth(enemy);
    ctx.restore();
  }
}

function drawHealth(enemy) {
  const w = enemy.boss ? 92 : 34;
  const y = enemy.y - enemy.radius - 10;
  ctx.fillStyle = "#111";
  ctx.fillRect(enemy.x - w / 2, y, w, 6);
  ctx.fillStyle = enemy.boss ? "#e42525" : "#36cf42";
  ctx.fillRect(enemy.x - w / 2, y, w * Math.max(0, enemy.hp / enemy.maxHp), 6);
}

function drawProjectiles() {
  for (const p of state.projectiles) {
    ctx.save();
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 15;
    ctx.fillStyle = p.color;
    if (p.hero === "spiderman") {
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawEffects() {
  for (const e of state.effects) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, e.life / e.maxLife);
    ctx.shadowColor = e.color;
    ctx.shadowBlur = e.glow;
    ctx.fillStyle = e.color;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawFloaters() {
  for (const f of state.floaters) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
    ctx.font = "900 13px Trebuchet MS";
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff9d0";
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 3;
    ctx.strokeText(f.text, f.x, f.y);
    ctx.fillText(f.text, f.x, f.y);
    ctx.restore();
  }
}

function drawHeroTurret(c, key, x, y, angle, tier, disabled) {
  const hero = heroes[key];
  c.save();
  c.translate(x, y);
  c.fillStyle = "rgba(0,0,0,.35)";
  c.beginPath();
  c.ellipse(0, 14, 22, 8, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = disabled ? "#555" : hero.color;
  c.strokeStyle = "#111";
  c.lineWidth = 3;
  c.beginPath();
  c.arc(0, 0, 19, 0, Math.PI * 2);
  c.fill();
  c.stroke();
  c.rotate(angle);
  c.fillStyle = disabled ? "#777" : hero.accent;
  c.fillRect(7, -4, 21 + tier * 4, 8);
  c.strokeRect(7, -4, 21 + tier * 4, 8);
  c.rotate(-angle);
  c.fillStyle = "#fff";
  c.font = "900 10px Trebuchet MS";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(hero.short, 0, 0);
  if (key === "spiderman") {
    c.strokeStyle = "#111";
    c.beginPath();
    c.moveTo(-9, -5);
    c.lineTo(9, -5);
    c.moveTo(0, -15);
    c.lineTo(0, 12);
    c.stroke();
  }
  if (key === "ghostRider") {
    c.fillStyle = "#ff7a19";
    c.beginPath();
    c.moveTo(-8, -14);
    c.quadraticCurveTo(0, -32, 8, -14);
    c.fill();
  }
  c.restore();
}

function drawHeroIcon(c, key, size, small, bossMode = false) {
  c.clearRect(0, 0, c.canvas.width, c.canvas.height);
  if (bossMode) {
    drawBossPortrait(c, bosses[key].name, c.canvas.width, c.canvas.height);
    return;
  }
  const hero = heroes[key];
  const cx = c.canvas.width / 2;
  const cy = c.canvas.height / 2;
  const r = Math.min(c.canvas.width, c.canvas.height) * (small ? .36 : .34);
  c.save();
  c.fillStyle = "rgba(0,0,0,.24)";
  c.fillRect(0, 0, c.canvas.width, c.canvas.height);
  c.fillStyle = hero.color;
  c.strokeStyle = "#191007";
  c.lineWidth = small ? 3 : 5;
  c.beginPath();
  c.arc(cx, cy, r, 0, Math.PI * 2);
  c.fill();
  c.stroke();
  c.fillStyle = hero.accent;
  c.strokeStyle = "#111";
  c.lineWidth = small ? 2 : 4;
  if (key === "ironMan") {
    c.beginPath();
    c.moveTo(cx - r * .55, cy - r * .2);
    c.lineTo(cx - r * .3, cy - r * .58);
    c.lineTo(cx + r * .3, cy - r * .58);
    c.lineTo(cx + r * .55, cy - r * .2);
    c.lineTo(cx + r * .3, cy + r * .55);
    c.lineTo(cx - r * .3, cy + r * .55);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = "#92f1ff";
    c.fillRect(cx - r * .38, cy - r * .1, r * .22, r * .1);
    c.fillRect(cx + r * .16, cy - r * .1, r * .22, r * .1);
  } else if (key === "thor") {
    c.fillRect(cx - r * .12, cy - r * .55, r * .24, r * .95);
    c.fillRect(cx - r * .46, cy - r * .55, r * .92, r * .25);
  } else if (key === "captainAmerica") {
    c.fillStyle = "#fff";
    c.beginPath();
    c.arc(cx, cy, r * .62, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#d92525";
    c.beginPath();
    c.arc(cx, cy, r * .42, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#fff";
    c.font = `900 ${r * .56}px Trebuchet MS`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("*", cx, cy + r * .05);
  } else if (key === "spiderman") {
    c.strokeStyle = "#111";
    for (let i = 0; i < 6; i += 1) {
      const a = i * Math.PI / 3;
      c.beginPath();
      c.moveTo(cx, cy);
      c.lineTo(cx + Math.cos(a) * r * .75, cy + Math.sin(a) * r * .75);
      c.stroke();
    }
    c.fillStyle = "#fff";
    c.beginPath();
    c.ellipse(cx - r * .22, cy - r * .08, r * .2, r * .12, -.25, 0, Math.PI * 2);
    c.ellipse(cx + r * .22, cy - r * .08, r * .2, r * .12, .25, 0, Math.PI * 2);
    c.fill();
  } else if (key === "ghostRider") {
    c.fillStyle = "#fff1cf";
    c.beginPath();
    c.arc(cx, cy + r * .1, r * .38, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#ff7a19";
    c.beginPath();
    c.moveTo(cx - r * .5, cy - r * .25);
    c.quadraticCurveTo(cx, cy - r * 1.2, cx + r * .5, cy - r * .25);
    c.quadraticCurveTo(cx, cy - r * .45, cx - r * .5, cy - r * .25);
    c.fill();
  } else if (key === "magneto") {
    c.fillStyle = hero.accent;
    c.beginPath();
    c.arc(cx, cy, r * .52, Math.PI, 0);
    c.lineTo(cx + r * .34, cy + r * .45);
    c.lineTo(cx - r * .34, cy + r * .45);
    c.closePath();
    c.fill();
    c.stroke();
  }
  c.restore();
}

function drawBossPortrait(c, name, w, h) {
  c.clearRect(0, 0, w, h);
  c.save();
  c.fillStyle = "rgba(0,0,0,.28)";
  c.fillRect(0, 0, w, h);
  drawBossIcon(c, name, w / 2, h / 2 + 3, Math.min(w, h) * .31);
  c.restore();
}

function drawBossIcon(c, name, x, y, r) {
  const wave = Object.keys(bosses).find((key) => bosses[key].name === name);
  const boss = bosses[wave] || bosses[1];
  c.save();
  c.fillStyle = boss.color;
  c.strokeStyle = "#111";
  c.lineWidth = Math.max(2, r * .12);
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
  c.stroke();
  c.fillStyle = boss.accent;
  if (name === "Mole Man") {
    c.fillRect(x - r * .55, y - r * .18, r * 1.1, r * .22);
    c.fillStyle = "#111";
    c.beginPath();
    c.arc(x - r * .25, y - r * .05, r * .08, 0, Math.PI * 2);
    c.arc(x + r * .25, y - r * .05, r * .08, 0, Math.PI * 2);
    c.fill();
  } else if (name === "MODOK") {
    c.fillRect(x - r * .62, y + r * .15, r * 1.24, r * .24);
    c.fillStyle = "#111";
    c.beginPath();
    c.arc(x - r * .22, y - r * .12, r * .1, 0, Math.PI * 2);
    c.arc(x + r * .22, y - r * .12, r * .1, 0, Math.PI * 2);
    c.fill();
    c.fillRect(x - r * .25, y + r * .2, r * .5, r * .08);
  } else {
    c.fillRect(x - r * .42, y - r * .58, r * .84, r * .28);
    c.fillRect(x - r * .28, y - r * .2, r * .56, r * .62);
    c.fillStyle = "#111";
    c.fillRect(x - r * .3, y - r * .08, r * .6, r * .08);
  }
  c.restore();
}

function effectsUpdate(dt) {
  for (const e of state.effects) {
    e.life -= dt;
    e.x += e.vx * dt;
    e.y += e.vy * dt;
    e.vx *= .97;
    e.vy *= .97;
  }
  state.effects = state.effects.filter((e) => e.life > 0);
  for (const f of state.floaters) {
    f.life -= dt;
    f.y -= 28 * dt;
  }
  state.floaters = state.floaters.filter((f) => f.life > 0);
}

function burst(x, y, color, count, power) {
  for (let i = 0; i < count; i += 1) {
    const a = Math.random() * Math.PI * 2;
    const s = 20 + Math.random() * power;
    state.effects.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, color, size: 2 + Math.random() * 3, life: .45 + Math.random() * .35, maxLife: .8, glow: 16 });
  }
}

function spark(x, y, color, count) {
  burst(x, y, color, count, 52);
}

function trail(x, y, color) {
  state.effects.push({ x, y, vx: 0, vy: 0, color, size: 2.2, life: .16, maxLife: .16, glow: 12 });
}

function beam(x1, y1, x2, y2, color, glow) {
  for (let i = 0; i <= 8; i += 1) {
    const t = i / 8;
    state.effects.push({ x: x1 + (x2 - x1) * t + (Math.random() - .5) * 10, y: y1 + (y2 - y1) * t + (Math.random() - .5) * 10, vx: 0, vy: 0, color, size: 4, life: .18, maxLife: .18, glow });
  }
}

function webBurst(x, y) {
  for (let i = 0; i < 16; i += 1) {
    const a = i * Math.PI / 8;
    beam(x, y, x + Math.cos(a) * 24, y + Math.sin(a) * 24, "#ffffff", 8);
  }
}

function fireBurst(x, y) {
  burst(x, y, "#ff7a19", 18, 80);
}

function quake(x, y) {
  for (let i = 0; i < 18; i += 1) {
    beam(x - 80 + i * 9, y + Math.sin(i) * 12, x - 50 + i * 9, y + Math.cos(i) * 14, "#7d5b36", 8);
  }
}

function floating(x, y, text) {
  state.floaters.push({ x, y, text, life: .55, maxLife: .55 });
}

function distance(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

function pointerToCanvas(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * W,
    y: (event.clientY - rect.top) / rect.height * H,
  };
}

canvas.addEventListener("click", (event) => {
  const p = pointerToCanvas(event);
  if (selectTower(p.x, p.y)) return;
  placeTower(p.x, p.y);
  renderPanel();
});

startWaveBtn.addEventListener("click", startWave);
restartBtn.addEventListener("click", resetGame);
upgradeBtn.addEventListener("click", upgradeSelected);
sellBtn.addEventListener("click", sellSelected);

let last = performance.now();
function loop(now) {
  const dt = Math.min(.033, (now - last) / 1000);
  last = now;
  if (!state.gameOver && !state.victory) update(dt);
  else effectsUpdate(dt);
  draw();
  requestAnimationFrame(loop);
}

resetGame();
requestAnimationFrame(loop);
