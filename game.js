const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const hudLevel = document.getElementById("hud-level");
const hudHeat = document.getElementById("hud-heat");
const hudTime = document.getElementById("hud-time");
const hudLives = document.getElementById("hud-lives");
const hudScore = document.getElementById("hud-score");
const btnRestart = document.getElementById("btn-restart");

const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlay-title");
const overlaySubtitle = document.getElementById("overlay-subtitle");
const overlayInstructions = document.getElementById("overlay-instructions");
const btnAction = document.getElementById("btn-action");

const W = canvas.width;
const H = canvas.height;
const GRAVITY = 980;

// 6 Levels in Simple English
const LEVELS = [
  {
    name: "Level 1: Dark Balcony",
    subtitle: "No solar penumbras! Jump and map 2 hidden heat sources.",
    duration: 0,
    platforms: [
      { x: 40, y: 460, w: 720, h: 22, unstable: false },
      { x: 160, y: 350, w: 160, h: 18, unstable: false },
      { x: 480, y: 260, w: 160, h: 18, unstable: false }
    ],
    heats: [
      { x: 240, y: 315 },
      { x: 560, y: 225 }
    ],
    penumbras: []
  },
  {
    name: "Level 2: Crumbling Dome",
    subtitle: "Unstable tiles crumble 2s after stepping! Dodge the penumbra.",
    duration: 34,
    platforms: [
      { x: 40, y: 460, w: 720, h: 22, unstable: false },
      { x: 130, y: 360, w: 130, h: 18, unstable: true },
      { x: 340, y: 280, w: 130, h: 18, unstable: true },
      { x: 550, y: 200, w: 140, h: 18, unstable: false }
    ],
    heats: [
      { x: 195, y: 325 },
      { x: 405, y: 245 },
      { x: 620, y: 165 }
    ],
    penumbras: [
      { x: 200, y: 120, r: 24, vx: 130, vy: 0 }
    ]
  },
  {
    name: "Level 3: Umbra Terrace",
    subtitle: "Map 4 heat sources while avoiding 2 solar penumbras!",
    duration: 36,
    platforms: [
      { x: 40, y: 460, w: 720, h: 22, unstable: false },
      { x: 100, y: 360, w: 130, h: 18, unstable: true },
      { x: 570, y: 360, w: 130, h: 18, unstable: true },
      { x: 320, y: 270, w: 160, h: 18, unstable: false },
      { x: 140, y: 180, w: 130, h: 18, unstable: true },
      { x: 530, y: 180, w: 130, h: 18, unstable: true }
    ],
    heats: [
      { x: 165, y: 325 },
      { x: 635, y: 325 },
      { x: 205, y: 145 },
      { x: 595, y: 145 }
    ],
    penumbras: [
      { x: 260, y: 220, r: 22, vx: 145, vy: 0 },
      { x: 540, y: 410, r: 22, vx: -145, vy: 0 }
    ]
  },
  {
    name: "Level 4: Eclipse Gallery",
    subtitle: "More crumbling ledges! Map 5 heat sources.",
    duration: 38,
    platforms: [
      { x: 40, y: 460, w: 720, h: 22, unstable: false },
      { x: 110, y: 370, w: 120, h: 18, unstable: true },
      { x: 340, y: 310, w: 120, h: 18, unstable: true },
      { x: 570, y: 370, w: 120, h: 18, unstable: true },
      { x: 200, y: 210, w: 130, h: 18, unstable: false },
      { x: 470, y: 210, w: 130, h: 18, unstable: false }
    ],
    heats: [
      { x: 170, y: 335 },
      { x: 400, y: 275 },
      { x: 630, y: 335 },
      { x: 265, y: 175 },
      { x: 535, y: 175 }
    ],
    penumbras: [
      { x: 200, y: 140, r: 22, vx: 160, vy: 0 },
      { x: 600, y: 280, r: 22, vx: -160, vy: 0 }
    ]
  },
  {
    name: "Level 5: Penumbra Spire",
    subtitle: "Fast solar penumbras! Map 5 heat sources.",
    duration: 40,
    platforms: [
      { x: 40, y: 460, w: 720, h: 22, unstable: false },
      { x: 100, y: 370, w: 120, h: 18, unstable: true },
      { x: 580, y: 370, w: 120, h: 18, unstable: true },
      { x: 260, y: 290, w: 120, h: 18, unstable: true },
      { x: 420, y: 290, w: 120, h: 18, unstable: true },
      { x: 330, y: 185, w: 140, h: 18, unstable: false }
    ],
    heats: [
      { x: 160, y: 335 },
      { x: 640, y: 335 },
      { x: 320, y: 255 },
      { x: 480, y: 255 },
      { x: 400, y: 150 }
    ],
    penumbras: [
      { x: 180, y: 130, r: 22, vx: 175, vy: 0 },
      { x: 620, y: 240, r: 22, vx: -175, vy: 0 },
      { x: 400, y: 420, r: 22, vx: 150, vy: 0 }
    ]
  },
  {
    name: "Level 6: Solar Eclipse Finale",
    subtitle: "Final chamber! Map all 6 heat sources before time runs out!",
    duration: 44,
    platforms: [
      { x: 40, y: 460, w: 720, h: 22, unstable: false },
      { x: 90, y: 370, w: 115, h: 18, unstable: true },
      { x: 340, y: 370, w: 120, h: 18, unstable: true },
      { x: 595, y: 370, w: 115, h: 18, unstable: true },
      { x: 200, y: 265, w: 120, h: 18, unstable: true },
      { x: 480, y: 265, w: 120, h: 18, unstable: true },
      { x: 330, y: 165, w: 140, h: 18, unstable: false }
    ],
    heats: [
      { x: 145, y: 335 },
      { x: 400, y: 335 },
      { x: 650, y: 335 },
      { x: 260, y: 230 },
      { x: 540, y: 230 },
      { x: 400, y: 130 }
    ],
    penumbras: [
      { x: 160, y: 120, r: 22, vx: 190, vy: 0 },
      { x: 640, y: 220, r: 22, vx: -190, vy: 0 },
      { x: 300, y: 420, r: 22, vx: 170, vy: 0 }
    ]
  }
];

let state = "start";
let currentLevelIndex = 0;
let score = 0;
let bestScore = Number(localStorage.getItem("bolometerBestScore") || 0);
let lives = 3;
let timeLeft = 0;
let invulnTimer = 0;

let player = { x: 400, y: 420, w: 26, h: 26, vx: 0, vy: 0, onGround: false };
let platforms = [];
let heats = [];
let penumbras = [];
const keys = {};

window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  keys[key] = true;
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) {
    e.preventDefault();
  }
  if ((key === "enter" || key === " ") && state !== "playing") {
    btnAction.click();
  }
  if (key === "r" && state === "playing") {
    btnRestart.click();
  }
  if (key === "p" && (state === "playing" || state === "paused")) {
    if (state === "playing") {
      state = "paused";
      showOverlay("Game Paused", "Take a breath!", "Press P or click Resume to continue.", "Resume");
    } else {
      state = "playing";
      overlay.classList.add("hidden");
    }
  }
});

window.addEventListener("keyup", (e) => {
  keys[e.key.toLowerCase()] = false;
});

btnRestart.addEventListener("click", () => {
  if (state === "game_over" || state === "game_win") {
    currentLevelIndex = 0;
    score = 0;
    lives = 3;
  }
  startLevel(currentLevelIndex);
});

btnAction.addEventListener("click", () => {
  if (state === "paused") {
    state = "playing";
    overlay.classList.add("hidden");
  } else if (state === "start") {
    currentLevelIndex = 0;
    score = 0;
    lives = 3;
    startLevel(0);
  } else if (state === "level_win") {
    currentLevelIndex++;
    startLevel(currentLevelIndex);
  } else if (state === "game_over" || state === "game_win") {
    currentLevelIndex = 0;
    score = 0;
    lives = 3;
    startLevel(0);
  }
});

function startLevel(idx) {
  const cfg = LEVELS[idx];
  state = "playing";
  timeLeft = cfg.duration;
  invulnTimer = 1.0;

  player = { x: 400, y: 420, w: 26, h: 26, vx: 0, vy: 0, onGround: false };
  platforms = cfg.platforms.map((p) => ({
    ...p,
    crumbleTimer: -1,
    broken: false
  }));
  heats = cfg.heats.map((h) => ({ x: h.x, y: h.y, r: 16, mapped: false }));
  penumbras = cfg.penumbras.map((p) => ({ ...p }));

  overlay.classList.add("hidden");
  updateHUD();
}

function saveBestScore() {
  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("bolometerBestScore", String(bestScore));
  }
}

function showOverlay(title, subtitle, instructions, buttonText) {
  overlayTitle.textContent = title;
  overlaySubtitle.textContent = subtitle;
  overlayInstructions.innerHTML = instructions;
  btnAction.textContent = buttonText;
  overlay.classList.remove("hidden");
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function update(dt) {
  if (state !== "playing") return;

  const cfg = LEVELS[currentLevelIndex];

  if (cfg.duration > 0) {
    timeLeft -= dt;
    if (timeLeft <= 0) {
      timeLeft = 0;
      state = "game_over";
      saveBestScore();
      showOverlay(
        "Time Ran Out!",
        `Score: ${score} (Best: ${bestScore})`,
        "You ran out of time before mapping all heat sources. Try again!",
        "Try Again"
      );
      updateHUD();
      return;
    }
  }

  if (invulnTimer > 0) invulnTimer -= dt;

  // Horizontal movement
  let mx = 0;
  if (keys["a"] || keys["arrowleft"]) mx -= 1;
  if (keys["d"] || keys["arrowright"]) mx += 1;
  player.vx = mx * 245;
  player.x = clamp(player.x + player.vx * dt, 14, W - 14 - player.w);

  // Jump
  if ((keys["w"] || keys["arrowup"] || keys[" "]) && player.onGround) {
    player.vy = -490;
    player.onGround = false;
  }

  // Gravity
  player.vy += GRAVITY * dt;
  const prevBottom = player.y + player.h;
  player.y += player.vy * dt;
  player.onGround = false;

  // Platform collisions & crumbling
  for (const p of platforms) {
    if (p.broken) continue;
    if (p.crumbleTimer > 0) {
      p.crumbleTimer -= dt;
      if (p.crumbleTimer <= 0) {
        p.broken = true;
        continue;
      }
    }

    if (
      player.vy >= 0 &&
      prevBottom <= p.y + 8 &&
      player.y + player.h >= p.y &&
      player.x + player.w > p.x &&
      player.x < p.x + p.w
    ) {
      player.y = p.y - player.h;
      player.vy = 0;
      player.onGround = true;
      if (p.unstable && p.crumbleTimer < 0) {
        p.crumbleTimer = 2.0; // Crumble 2 seconds after being stepped on
      }
    }
  }

  // Map heat sources
  const px = player.x + player.w / 2;
  const py = player.y + player.h / 2;
  for (const h of heats) {
    if (!h.mapped && Math.hypot(px - h.x, py - h.y) < 28) {
      h.mapped = true;
      score += 60;
    }
  }

  // Solar penumbras
  for (const pen of penumbras) {
    pen.x += pen.vx * dt;
    if (pen.x - pen.r < 16 || pen.x + pen.r > W - 16) {
      pen.vx *= -1;
      pen.x = clamp(pen.x, pen.r + 16, W - pen.r - 16);
    }

    if (invulnTimer <= 0 && Math.hypot(px - pen.x, py - pen.y) < pen.r + 13) {
      lives -= 1;
      invulnTimer = 1.4;
      if (lives <= 0) {
        state = "game_over";
        saveBestScore();
        showOverlay(
          "Caught by Solar Penumbra!",
          `Final Score: ${score} (Best: ${bestScore})`,
          "You lost all your lives. Click below to restart from Level 1.",
          "Try Again"
        );
        updateHUD();
        return;
      }
    }
  }

  // Check win
  if (heats.every((h) => h.mapped)) {
    score += 120 * (currentLevelIndex + 1);
    if (currentLevelIndex + 1 >= LEVELS.length) {
      state = "game_win";
      saveBestScore();
      showOverlay(
        "Observatory Mapped!",
        `Final Score: ${score} (Best: ${bestScore})`,
        "You mapped every heat source across all 6 dark chambers!",
        "Play Again"
      );
    } else {
      state = "level_win";
      const nextCfg = LEVELS[currentLevelIndex + 1];
      showOverlay(
        "Chamber Mapped!",
        `Next: ${nextCfg.name}`,
        nextCfg.subtitle,
        "Next Level"
      );
    }
  }

  updateHUD();
}

function updateHUD() {
  const mappedCount = heats.filter((h) => h.mapped).length;
  hudLevel.textContent = `${currentLevelIndex + 1} / ${LEVELS.length}`;
  hudHeat.textContent = `${mappedCount} / ${heats.length}`;
  hudHeat.style.color = mappedCount === heats.length ? "#4ade80" : "#fef08a";
  hudTime.textContent = LEVELS[currentLevelIndex].duration > 0 ? `${Math.ceil(timeLeft)}s` : "No Limit";
  hudTime.classList.toggle("low-time", state === "playing" && LEVELS[currentLevelIndex].duration > 0 && timeLeft <= 8);
  hudLives.textContent = `${lives}`;
  hudScore.textContent = `${score}`;
}

function drawBackground() {
  ctx.fillStyle = "#07060f";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#312859";
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, W - 10, H - 10);
}

function drawPlatforms() {
  for (const p of platforms) {
    if (p.broken) continue;
    ctx.fillStyle = p.unstable ? (p.crumbleTimer > 0 ? "#f97316" : "#7c2d12") : "#312859";
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.strokeStyle = p.unstable ? "#fdba74" : "#6d28d9";
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x, p.y, p.w, p.h);

    if (p.unstable && p.crumbleTimer > 0) {
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(p.x, p.y + p.h - 4, p.w * (p.crumbleTimer / 2.0), 4);
    }
  }
}

function drawHeats() {
  for (const h of heats) {
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
    ctx.fillStyle = h.mapped ? "#4ade80" : "#f59e0b";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = h.mapped ? "#bbf7d0" : "#fde68a";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = h.mapped ? "#dcfce7" : "#fef3c7";
    ctx.fill();
  }
}

function drawPenumbras() {
  for (const pen of penumbras) {
    ctx.beginPath();
    ctx.arc(pen.x, pen.y, pen.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(239, 68, 68, 0.85)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#fecaca";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(pen.x, pen.y, pen.r * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = "#450a0a";
    ctx.fill();
  }
}

function drawPlayer() {
  if (invulnTimer <= 0 || Math.floor(invulnTimer * 10) % 2 === 0) {
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(player.x, player.y, player.w, player.h);
    ctx.strokeStyle = "#e0f2fe";
    ctx.lineWidth = 2;
    ctx.strokeRect(player.x, player.y, player.w, player.h);
  }
}

function drawLevelBanner() {
  ctx.fillStyle = "rgba(7, 6, 15, 0.8)";
  ctx.fillRect(14, 14, 270, 28);
  ctx.fillStyle = "#d8b4fe";
  ctx.font = "bold 13px system-ui, sans-serif";
  ctx.fillText(LEVELS[currentLevelIndex].name, 22, 33);
}

function draw() {
  drawBackground();

  // Platforms
  drawPlatforms();

  // Heat sources
  drawHeats();

  // Solar penumbras
  drawPenumbras();

  // Player
  drawPlayer();

  // Level banner
  drawLevelBanner();
}

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);

if (bestScore > 0) {
  overlaySubtitle.textContent = `Map hidden heat sources across dark observatory chambers! (Best: ${bestScore})`;
}
}

requestAnimationFrame(loop);

if (bestScore > 0) {
  overlaySubtitle.textContent = `Map hidden heat sources across dark observatory chambers! (Best: ${bestScore})`;
}
