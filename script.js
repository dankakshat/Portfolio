/* Edit this object to personalize the site. Leave a URL as '#' to hide its destination. */
const portfolio = {
  name: 'AKSHAT AWASTHI',
  handle: '@dankakshat',
  skills: ['Python', 'C++', 'NumPy', 'pandas', 'Matplotlib', 'Data Structures & Algorithms', 'Data analysis', 'Machine learning foundations', 'Statistics & probability'],
  projects: [
    { title: 'Aurora Camera', description: 'A privacy-first Camera2 Android app with permission-gated live preview, rear/front switching, tap focus, zoom, JPEG capture, MediaStore saving, a thumbnail gallery, and a live capability panel.', tags: ['Kotlin', 'Jetpack Compose', 'Camera2', 'Android'], url: 'https://github.com/dankakshat/AURORA-cam', stage: 'BUILT · ANDROID' },
    { title: 'Amika', description: 'A lightweight, interactive AI companion featuring Live2D Cubism 4 avatar animation, real-time Web Audio lip sync, dynamic emotion expressions, voice chat, and fast Gemini-driven conversation.', tags: ['Python', 'FastAPI', 'Live2D', 'Gemini AI'], url: 'https://github.com/dankakshat/Amika', stage: 'BUILT · AI COMPANION' },
    { title: 'XDP Firewall Engine', description: 'An eBPF/XDP intrusion mitigation and SOAR engine in Python featuring in-kernel packet filtering, SYN flood detection, automated YAML incident playbooks, a CLI controller, and a live Flask telemetry dashboard.', tags: ['Python', 'eBPF / XDP', 'Linux Kernel', 'Flask'], url: 'https://github.com/dankakshat/Linux-based-high-speed-firewall-System', stage: 'BUILT · LINUX / eBPF' },
    { title: 'Mashup Studio', description: 'An AI audio fusion studio combining Demucs neural stem separation, librosa beat-grid tempo alignment, harmonic key matching, and Spotify Pedalboard mastering to automatically blend songs into cohesive mashups.', tags: ['Python', 'Demucs AI', 'librosa', 'Audio ML'], url: 'https://github.com/dankakshat/Mashup-Studio-v1', stage: 'BUILT · AUDIO ML' }
  ],
  social: [
    { label: 'Email', url: 'mailto:akshatorignal@gmail.com' },
    { label: 'GitHub', url: 'https://github.com/dankakshat' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dankakshat/' },
    { label: 'Instagram', url: 'https://instagram.com/dankakshat' }
  ],
  pillars: [
    {
      title: 'Foundations',
      copy: 'Python, C++, data structures, probability, and algorithmic clarity before hype.',
      icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="32,8 56,50 8,50"/><polygon points="32,20 46,44 18,44"/><circle cx="32" cy="36" r="3" fill="currentColor"/></svg>'
    },
    {
      title: 'Data & Evaluation',
      copy: 'Measuring what actually works with disciplined baselines and honest error analysis.',
      icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M8 44 C18 44 20 18 32 18 C44 18 46 44 56 44"/><circle cx="32" cy="18" r="3.5" fill="currentColor"/></svg>'
    },
    {
      title: 'Systems Craft',
      copy: 'From Android Camera2 and eBPF kernel filters to live FastAPI & ML audio pipelines.',
      icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="32" cy="32" r="19"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(-24 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(24 32 32)"/><circle cx="32" cy="32" r="4" fill="currentColor"/></svg>'
    },
    {
      title: 'Shipped Builds',
      copy: 'Real repositories with clean UX, reproducible setup, and clearly stated limits.',
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M32 6 L37 26 L58 32 L37 38 L32 58 L27 38 L6 32 L27 26 Z"/></svg>'
    }
  ]
};

document.title = `${portfolio.name} — Portfolio`;
document.querySelector('h1').textContent = portfolio.name;
document.querySelector('.handle').textContent = portfolio.handle;
document.querySelector('.avatar-initials').textContent = portfolio.name.split(' ').map(word => word[0]).slice(0, 2).join('').toUpperCase();
document.querySelector('footer span').innerHTML = `© <span id="year"></span> ${portfolio.name}`;
document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#skill-list').innerHTML = portfolio.skills.map(skill => `<span class="skill">${skill}</span>`).join('');
const projectList = document.querySelector('#project-list');
projectList.innerHTML = portfolio.projects.map((project, index) => `
  <article class="project-card" style="--card-index:${index};--spread:${(index - 1.5)};--odd:${index % 2};--sign:${index < 2 ? -1 : 1}">
    <button class="project-card-toggle" type="button" aria-label="Reveal ${project.title}">
      <span class="project-card-inner">
        <span class="project-face project-front" aria-hidden="true">
          <span class="card-suit">✦</span>
          <span class="card-mark">ARCHIVE / 0${index + 1}</span>
          <strong>${project.title}</strong>
          <span class="card-suit bottom">✦</span>
        </span>
        <span class="project-face project-back">
          <span class="project-number">${project.stage || `ARCHIVE / 0${index + 1}`}</span>
          <h3>${project.title}</h3><p>${project.description}</p>
          <span class="project-tags">${project.tags.map(tag => `<span>${tag}</span>`).join('')}</span>
        </span>
      </span>
    </button>
    ${project.url !== '#' ? `<a class="card-link" href="${project.url}" target="_blank" rel="noreferrer">View on GitHub ↗</a>` : '<span class="card-link card-link-muted">Repository coming soon</span>'}
  </article>`).join('');
projectList.querySelectorAll('.project-card-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const card = toggle.closest('.project-card');
    projectList.querySelectorAll('.project-card.is-flipped').forEach(c => { if (c !== card) c.classList.remove('is-flipped'); });
    card.classList.toggle('is-flipped');
  });
});

if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  projectList.classList.add('deck-dealt');
} else {
  projectList.classList.add('deck-ready');
  const deckObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting || projectList.classList.contains('deck-dealt')) return;
    projectList.classList.add('deck-shuffling');
    setTimeout(() => {
      projectList.classList.remove('deck-shuffling');
      projectList.classList.add('deck-dealt');
    }, 3200);
    deckObserver.unobserve(projectList);
  }), { threshold: .18 });
  deckObserver.observe(projectList);
}
document.querySelector('#social-links').innerHTML = portfolio.social.map(link => `<a href="${link.url}" ${link.url.startsWith('http') ? 'target="_blank" rel="noreferrer"' : ''}>${link.label} ↗</a>`).join('');

const audio = document.querySelector('#ambient-audio');
const toggle = document.querySelector('.sound-toggle');
const label = document.querySelector('.sound-label');
let audioRequested = false;
async function toggleAudio() {
  if (audio.paused) {
    try { await audio.play(); audioRequested = true; toggle.setAttribute('aria-pressed', 'true'); toggle.setAttribute('aria-label', 'Mute ambient music'); label.textContent = 'Sound on'; }
    catch (_) { label.textContent = 'Add ambient.mp3'; }
  } else { audio.pause(); toggle.setAttribute('aria-pressed', 'false'); toggle.setAttribute('aria-label', 'Play ambient music'); label.textContent = 'Sound off'; }
}
toggle.addEventListener('click', toggleAudio);
document.addEventListener('pointerdown', event => {
  if (!audioRequested && !event.target.closest('.sound-toggle')) toggleAudio();
}, { once: true });

const canvas = document.querySelector('#snow');
const ctx = canvas.getContext('2d');
let flakes = [];
function resizeSnow() { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; canvas.style.width = `${innerWidth}px`; canvas.style.height = `${innerHeight}px`; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); flakes = Array.from({ length: Math.min(135, Math.floor(innerWidth / 9)) }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 1.9 + .45, speed: Math.random() * .55 + .2, drift: Math.random() * .6 - .3 })); }
function snow() { ctx.clearRect(0, 0, innerWidth, innerHeight); ctx.fillStyle = 'rgba(255,250,255,.78)'; flakes.forEach(flake => { flake.y += flake.speed; flake.x += flake.drift + Math.sin(flake.y * .008) * .15; if (flake.y > innerHeight + 4) { flake.y = -4; flake.x = Math.random() * innerWidth; } if (flake.x > innerWidth + 4) flake.x = -4; if (flake.x < -4) flake.x = innerWidth + 4; ctx.beginPath(); ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2); ctx.fill(); }); requestAnimationFrame(snow); }
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { resizeSnow(); addEventListener('resize', resizeSnow); snow(); }

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(section => observer.observe(section));

const relicTrack = document.querySelector('#showcase');
const relicSticky = document.querySelector('.relic-sticky');
const relicArc = document.querySelector('#relic-arc');
if (relicArc) {
  relicArc.innerHTML = portfolio.pillars.map((pillar, index) => `
    <article class="pillar-card" style="--pillar-index:${index};">
      <div class="pillar-card-head">${pillar.title}</div>
      <div class="pillar-card-body">
        <p>${pillar.copy}</p>
        <div class="pillar-glyph" aria-hidden="true">${pillar.icon}</div>
      </div>
    </article>`).join('');
}

if (relicTrack && relicSticky && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const range = (p, start, end) => clamp((p - start) / (end - start));
  const easeInOut = t => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const lerp = (a, b, t) => a + (b - a) * t;
  const pillarCards = [...document.querySelectorAll('.pillar-card')];
  let rafId = 0;

  function renderRelicStage() {
    rafId = 0;
    const rect = relicTrack.getBoundingClientRect();
    const travel = Math.max(1, relicTrack.offsetHeight - innerHeight);
    const enterT = clamp(1 - rect.top / Math.max(1, innerHeight));
    const p = clamp(-rect.top / travel);

    const flipT = easeInOut(range(p, 0, .36));
    const dropT = easeInOut(range(p, .02, .36));
    const baseScale = innerHeight < 820 ? .88 : .96;
    const targetY = innerHeight * (innerHeight < 820 ? .285 : .265);

    const rx = p > 0 ? lerp(18, 350, flipT) : lerp(-12, 18, enterT);
    const ry = p > 0 ? lerp(-22, 360, flipT) : lerp(-44, -22, enterT);
    const rz = p > 0 ? Math.sin(flipT * Math.PI) * 24 - 18 * (1 - flipT) : lerp(-24, -18, enterT);
    const monS = p > 0 ? lerp(.94, baseScale, dropT) + Math.sin(flipT * Math.PI) * .08 : lerp(.86, .94, enterT);
    const monY = p > 0 ? lerp(-14, targetY, dropT) : lerp(-20, -14, enterT);

    const openT = easeOut(range(p, .34, .43));
    const core = openT * (1 - range(p, .95, 1));
    const lid = lerp(90, 184, openT);

    const introSpan = range(p, .10, .37);
    const introO = clamp(Math.min(range(p, .10, .18), 1 - range(p, .29, .37)));
    const introX = (.5 - introSpan) * innerWidth * .42;
    const introY = Math.pow(introSpan - .5, 2) * 80;
    const introR = (.5 - introSpan) * 14;

    const outroT = easeOut(range(p, .78, .90));
    const outroO = outroT * (1 - range(p, .96, 1));
    const outroY = lerp(55, 0, outroT);
    const outroS = lerp(.90, 1.02, outroT);

    const s = relicSticky.style;
    s.setProperty('--rx', `${rx.toFixed(2)}deg`);
    s.setProperty('--ry', `${ry.toFixed(2)}deg`);
    s.setProperty('--rz', `${rz.toFixed(2)}deg`);
    s.setProperty('--mon-s', monS.toFixed(3));
    s.setProperty('--mon-y', `${monY.toFixed(1)}px`);
    s.setProperty('--mon-o', (p > .97 ? 1 - range(p, .97, 1) * .15 : 1).toFixed(3));
    s.setProperty('--lid', `${lid.toFixed(2)}deg`);
    s.setProperty('--core', core.toFixed(3));
    s.setProperty('--hint-hide', range(p, .04, .14).toFixed(3));
    s.setProperty('--intro-x', `${introX.toFixed(1)}px`);
    s.setProperty('--intro-y', `${introY.toFixed(1)}px`);
    s.setProperty('--intro-r', `${introR.toFixed(2)}deg`);
    s.setProperty('--intro-o', introO.toFixed(3));
    s.setProperty('--outro-y', `${outroY.toFixed(1)}px`);
    s.setProperty('--outro-s', outroS.toFixed(3));
    s.setProperty('--outro-o', outroO.toFixed(3));

    const span = Math.max(innerWidth * .66, 520);
    const curveDrop = innerWidth < 720 ? 90 : 145;
    const curveTilt = innerWidth < 720 ? 15 : 22;
    pillarCards.forEach((card, i) => {
      const u = clamp((p - (.36 + i * .07)) / .26);
      const dx = (.5 - u) * 2 * span;
      const norm = dx / span;
      const cy = norm * norm * curveDrop;
      const cr = norm * curveTilt;
      const cry = norm * -14;
      const cs = 1.03 - Math.abs(norm) * .1;
      const co = clamp(Math.min(u * 5, (1 - u) * 5));
      card.style.setProperty('--cx', `${dx.toFixed(1)}px`);
      card.style.setProperty('--cy', `${cy.toFixed(1)}px`);
      card.style.setProperty('--cr', `${cr.toFixed(2)}deg`);
      card.style.setProperty('--cry', `${cry.toFixed(2)}deg`);
      card.style.setProperty('--cs', cs.toFixed(3));
      card.style.setProperty('--co', co.toFixed(3));
    });
  }

  function scheduleRelicUpdate() {
    if (!rafId) rafId = requestAnimationFrame(renderRelicStage);
  }
  addEventListener('scroll', scheduleRelicUpdate, { passive: true });
  addEventListener('resize', scheduleRelicUpdate, { passive: true });
  renderRelicStage();
}
