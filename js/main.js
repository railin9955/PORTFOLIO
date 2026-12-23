// ===== 헤더: 항상 상단 고정, 첫 화면 글자가 닿기 직전에 흰 배경이 생김 =====
const header = document.getElementById('header');
const heroContent = document.querySelector('.hero__content');
const updateHeader = () => header.classList.toggle('is-scrolled', heroContent.getBoundingClientRect().top < header.offsetHeight);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// ===== 히어로 영상: 스크롤에 따라 흐려짐 + 화면 밖이면 재생 멈춤(배터리 절약) =====
const hero = document.querySelector('.hero');
const heroVideo = document.querySelector('.hero__video');
window.addEventListener('scroll', () => {
  const p = Math.min(window.scrollY / hero.offsetHeight, 1);
  hero.style.setProperty('--hero-progress', p.toFixed(3));
}, { passive: true });
if (heroVideo) {
  new IntersectionObserver(([entry]) => {
    entry.isIntersecting ? heroVideo.play().catch(() => {}) : heroVideo.pause();
  }).observe(hero);
  // 움직임 줄이기 설정을 켠 사용자에게는 정지 화면만 보여줌
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
  }
}

// ===== Skills 흘러가는 글자: 하나씩 차례로 흰색 페이드 =====
// 목록이 두 번 반복되므로, 같은 단어는 같은 순번(--i)을 받아 함께 빛남 → 이음새 없이 반복
const skillSpans = document.querySelectorAll('.marquee__track span');
const skillCount = skillSpans.length / 2;
skillSpans.forEach((s, i) => s.style.setProperty('--i', i % skillCount));
document.querySelector('.marquee')?.style.setProperty('--glow-dur', `${skillCount}s`);

// ===== 모바일 메뉴 =====
const menuBtn = document.getElementById('menuBtn');
function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
}
menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// ===== 프로젝트 무대: 화면에 붙어 있다가 다음 무대에 덮이면 살짝 작아짐 =====
const stages = [...document.querySelectorAll('.stage')];
const fan = document.querySelector('[data-fan]');
const still = window.matchMedia('(prefers-reduced-motion: reduce)');

// 화면보다 긴 무대는 끝까지 읽은 뒤에 붙도록 위치를 계산
function measureStages() {
  stages.forEach(s => s.style.setProperty('--top', `${Math.min(0, window.innerHeight - s.offsetHeight)}px`));
  updateStages();
}
let stageTick = 0;
function updateStages() {
  stageTick = 0;
  const vh = window.innerHeight;
  const tops = stages.map(s => s.getBoundingClientRect().top);
  stages.forEach((s, i) => {
    const next = tops[i + 1];
    const cover = next === undefined ? 0 : Math.min(Math.max(1 - next / vh, 0), 1);
    s.style.setProperty('--cover', cover.toFixed(3));
  });
  // 휴대폰 세 대가 무대에 들어오면서 부채처럼 펼쳐짐
  if (fan) {
    const p = still.matches ? 1 : Math.min(Math.max((vh - fan.getBoundingClientRect().top) / (vh * .75), 0), 1);
    fan.style.setProperty('--fan', (1 - Math.pow(1 - p, 3)).toFixed(3));
  }
}
window.addEventListener('scroll', () => { stageTick ||= requestAnimationFrame(updateStages); }, { passive: true });
new ResizeObserver(measureStages).observe(document.querySelector('.work'));
window.addEventListener('resize', measureStages);

// 키보드로 이동할 때 덮여 있는 무대의 버튼이 가려지지 않게 함
stages.forEach(s => s.addEventListener('focusin', e => {
  if (e.target.matches(':focus-visible') && Number(s.style.getPropertyValue('--cover')) > .3) s.previousElementSibling.scrollIntoView();
}));

// ===== 홍보 영상: 절반쯤 보이면 자동재생, 벗어나거나 다음 무대에 덮이면 멈춤 =====
const promo = document.querySelector('.promo video');
if (promo) {
  const soundBtn = document.querySelector('.promo__sound');
  const setMuted = (muted) => { promo.muted = muted; soundBtn.textContent = muted ? '소리 켜기' : '소리 끄기'; };
  // 움직임 줄이기 설정이거나 브라우저가 자동재생을 막으면 재생 버튼을 보여 줌
  const manual = () => { promo.controls = true; soundBtn.hidden = true; };
  soundBtn.addEventListener('click', () => { setMuted(!promo.muted); promo.play().catch(manual); });
  if (still.matches) manual();
  let playing = false;
  const updatePromo = () => {
    const r = promo.getBoundingClientRect();
    const next = promo.closest('.stage').nextElementSibling.getBoundingClientRect().top;  // 다음 무대의 위쪽 끝
    const seen = Math.min(r.bottom, window.innerHeight, next) - Math.max(r.top, 0);
    const show = seen > r.height * .4;
    if (show === playing) return;
    playing = show;
    if (!show) promo.pause();
    else if (!still.matches) promo.play().catch(e => { if (e.name === 'NotAllowedError') manual(); });
  };
  window.addEventListener('scroll', updatePromo, { passive: true });
  window.addEventListener('resize', updatePromo);
  updatePromo();
}

// ===== 스크롤하면 요소가 떠오르는 효과 =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => {
  // 같은 묶음 안에서는 조금씩 시간차를 둠
  const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
  el.style.setProperty('--n', Math.min(siblings.indexOf(el), 4));
  revealObserver.observe(el);
});

// ===== 현재 보고 있는 섹션 메뉴에 밑줄 =====
const navLinks = document.querySelectorAll('.nav a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main > section[id]').forEach(s => sectionObserver.observe(s));
