const intro = document.getElementById('intro-screen');
const startButton = document.getElementById('start-button');
const nav = document.querySelector('.main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const progressBar = document.getElementById('progress-bar');
const navLinks = [...document.querySelectorAll('.main-nav a')];

// The page is visible even if JavaScript is unavailable. This only handles the intro screen.
startButton.addEventListener('click', () => {
  intro.classList.add('entered');
  document.body.classList.add('world-entered');
  // User gesture allows the browser to attempt audio playback. Audio files are user-supplied.
  loadTrack(0, true);
  setTimeout(() => { intro.remove(); }, 650);
});

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? window.scrollY / max : 0;
  progressBar.style.width = `${progress * 100}%`;
  // Barely-visible background softness during the descent; text and sprites remain crisp.
  const blur = Math.min(0.42, 0.12 + progress * 0.30);
  document.documentElement.style.setProperty('--scroll-blur', `${blur.toFixed(2)}px`);
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Active nav item follows the visible section.
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  ['home', 'about', 'roles', 'projects', 'fun', 'contact'].forEach(id => {
    const section = document.getElementById(id);
    if (section) sectionObserver.observe(section);
  });
}

// Remote screenshots are optional: CSS-built Minecraft scenes remain as visual fallbacks.
document.querySelectorAll('.scene-image').forEach(image => {
  image.addEventListener('error', () => image.classList.add('image-failed'));
});

// If a NameMC 3D render is blocked, show a simple pixel avatar and link to the real skin.
document.querySelectorAll('.skin-render').forEach(image => {
  image.addEventListener('error', () => { image.hidden = true; });
  if (image.complete && image.naturalWidth === 0) image.hidden = true;
});

// Rotate NameMC 3D renders by dragging the left/right character cards.
document.querySelectorAll('.character-card[data-character="wemmbu"], .character-card[data-character="flamefrags"]').forEach(card => {
  const image = card.querySelector('.skin-render');
  if (!image) return;
  let startX = 0;
  let angle = 30;
  let dragging = false;
  let requestTimer;
  const renderAt = nextAngle => {
    const id = card.dataset.character === 'wemmbu' ? '58c66a1b1ddc3eb5' : '1ca170cfe0e72712';
    const url = new URL('https://s.namemc.com/3d/skin/body.png');
    url.search = new URLSearchParams({ id, model: 'classic', theta: String(nextAngle), phi: '21', time: '90', width: '600', height: '800' }).toString();
    image.src = url.toString();
  };
  card.addEventListener('pointerdown', event => { dragging = true; startX = event.clientX; card.setPointerCapture(event.pointerId); });
  card.addEventListener('pointermove', event => {
    if (!dragging) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) < 14) return;
    startX = event.clientX;
    angle = (angle + Math.round(delta / 14) * 12 + 360) % 360;
    clearTimeout(requestTimer);
    requestTimer = setTimeout(() => renderAt(angle), 140);
  });
  const stop = () => { dragging = false; clearTimeout(requestTimer); };
  card.addEventListener('pointerup', stop);
  card.addEventListener('pointercancel', stop);
  card.addEventListener('lostpointercapture', stop);
});

// Mini creative-mode block builder. Choose a block, then place/remove it in the grid.
const buildGrid = document.getElementById('build-grid');
const blockCount = document.getElementById('block-count');
const blockChoices = [...document.querySelectorAll('.block-choice')];
let selectedBlock = 'grass';
const cells = [];
for (let index = 0; index < 80; index++) {
  const cell = document.createElement('button');
  cell.type = 'button';
  cell.className = 'build-slot';
  cell.setAttribute('aria-label', `Build slot ${index + 1}, empty`);
  cell.addEventListener('click', () => {
    if (cell.dataset.block) {
      delete cell.dataset.block;
      cell.classList.remove('filled');
      cell.setAttribute('aria-label', `Build slot ${index + 1}, empty`);
    } else {
      cell.dataset.block = selectedBlock;
      cell.classList.add('filled');
      cell.setAttribute('aria-label', `Build slot ${index + 1}, ${selectedBlock}`);
    }
    updateBlockCount();
  });
  cells.push(cell);
  buildGrid.appendChild(cell);
}
function updateBlockCount() { blockCount.textContent = cells.filter(cell => cell.dataset.block).length; }
function chooseBlock(name) {
  selectedBlock = name;
  blockChoices.forEach(button => button.classList.toggle('selected', button.dataset.block === name));
}
blockChoices.forEach((button, index) => {
  button.addEventListener('click', () => chooseBlock(button.dataset.block));
});
document.addEventListener('keydown', event => {
  if (/^[1-5]$/.test(event.key)) chooseBlock(blockChoices[Number(event.key) - 1].dataset.block);
});
document.getElementById('reset-build').addEventListener('click', () => {
  cells.forEach(cell => { delete cell.dataset.block; cell.classList.remove('filled'); });
  cells.forEach((cell, index) => cell.setAttribute('aria-label', `Build slot ${index + 1}, empty`));
  updateBlockCount();
});


// Music controls. The site includes playlist metadata and controls, not copyrighted recordings.
const audioPlayer = document.getElementById('site-audio');
const trackTitle = document.getElementById('music-track-title');
const trackArtist = document.getElementById('music-track-artist');
const musicStatus = document.getElementById('music-status');
const muteButton = document.getElementById('mute-music');
const nextButton = document.getElementById('next-song');
const volumeSlider = document.getElementById('music-volume');
const volumeValue = document.getElementById('music-volume-value');
const musicPanel = document.querySelector('.music-player');
const playlist = [
  { title: 'All Falls Down', artist: 'Kanye West', src: 'assets/music/01-all-falls-down.mp3' },
  { title: 'Leave You Alone', artist: 'Jeezy & Ne-Yo', src: 'assets/music/02-leave-you-alone.mp3' },
  { title: 'Stay Schemin', artist: 'Rick Ross, French Montana & Drake', src: 'assets/music/03-stay-schemin.mp3' },
  { title: 'Un-Thinkable', artist: 'Alicia Keys', src: 'assets/music/04-un-thinkable.mp3' }
];
let trackIndex = 0;
let isMuted = false;
let attemptedPlayback = false;
audioPlayer.volume = Number(volumeSlider.value);

function showTrack(index) {
  const track = playlist[index];
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  audioPlayer.src = track.src;
  audioPlayer.load();
  musicStatus.textContent = `FILE: ${track.src}`;
}

async function loadTrack(index, autoplay = false) {
  trackIndex = (index + playlist.length) % playlist.length;
  showTrack(trackIndex);
  if (!autoplay) return;
  attemptedPlayback = true;
  try {
    await audioPlayer.play();
    musicStatus.textContent = 'PLAYING';
  } catch (error) {
    musicStatus.textContent = `ADD ${playlist[trackIndex].src} TO THE assets/music FOLDER`;
  }
}

showTrack(trackIndex);
muteButton.addEventListener('click', () => {
  isMuted = !isMuted;
  audioPlayer.muted = isMuted;
  muteButton.textContent = isMuted ? 'UNMUTE MUSIC' : 'MUTE MUSIC';
  musicPanel.classList.toggle('is-muted', isMuted);
  musicStatus.textContent = isMuted ? 'MUSIC MUTED' : (audioPlayer.paused ? 'PRESS VISIT TO START MUSIC' : 'PLAYING');
});
volumeSlider.addEventListener('input', () => {
  audioPlayer.volume = Number(volumeSlider.value);
  volumeValue.textContent = `${Math.round(audioPlayer.volume * 100)}%`;
  if (audioPlayer.volume > 0 && isMuted) {
    isMuted = false;
    audioPlayer.muted = false;
    muteButton.textContent = 'MUTE MUSIC';
    musicPanel.classList.remove('is-muted');
  }
});
nextButton.addEventListener('click', () => loadTrack(trackIndex + 1, true));
audioPlayer.addEventListener('ended', () => loadTrack(trackIndex + 1, true));
audioPlayer.addEventListener('error', () => {
  if (attemptedPlayback) musicStatus.textContent = `MISSING FILE — ADD ${playlist[trackIndex].src}`;
});
