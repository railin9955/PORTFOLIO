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
    const next = stages[i + 1]?.parentElement === s.parentElement ? tops[i + 1] : undefined;  // 같은 묶음 안에서만 덮임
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
const stageSize = new ResizeObserver(measureStages);
document.querySelectorAll('.work, .hobby').forEach(s => stageSize.observe(s));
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

// ===== 페이지 안에서 작동하는 화면 =====
// 가까이 오면 불러오고, 누르기 전에는 스크롤이 화면 안에 갇히지 않게 덮개를 씌워 둠
document.querySelectorAll('.embed').forEach(box => {
  const frame = box.querySelector('iframe');
  const cover = box.querySelector('.embed__cover');
  // inert는 풀린 직후 휠이 바깥 페이지로 새서 쓰지 않음
  const use = (on) => { box.classList.toggle('is-on', on); frame.tabIndex = on ? 0 : -1; };
  use(false);
  cover.addEventListener('click', () => { use(true); frame.focus({ preventScroll: true }); });
  box.querySelector('.embed__done').addEventListener('click', () => { use(false); cover.focus({ preventScroll: true }); });
  // 화면 밖으로 나가면 다시 덮개를 씌움
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) use(false); }).observe(box);
  // 안쪽 페이지가 자기 메뉴 위치를 맞출 때 포트폴리오까지 함께 움직이지 않게 함
  // (불러오는 도중에도 메뉴를 맞추는 페이지가 있어서, 다 열리기 전부터 확인함)
  const patched = new WeakSet();
  const holdScroll = () => {
    try {
      const proto = frame.contentWindow.Element.prototype, original = proto.scrollIntoView;
      if (patched.has(proto)) return;
      patched.add(proto);
      proto.scrollIntoView = function (...args) {
        if (!box.classList.contains('is-on')) return;  // 직접 쓰기 전에는 움직일 필요가 없음
        const y = window.scrollY;
        original.apply(this, args);
        window.scrollTo({ top: y, behavior: 'instant' });
      };
    } catch { /* 다른 주소에서 불러온 화면은 건드리지 않음 */ }
  };
  let watch;
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    holdScroll();
    frame.src = frame.dataset.src;
    watch = setInterval(holdScroll, 4);
  }, { rootMargin: '100% 0px' }).observe(box);
  frame.addEventListener('load', () => {
    if (!frame.src) return;
    clearInterval(watch);
    holdScroll();
    try {
      // 안쪽 페이지의 메뉴가 휴대폰 너비를 넘어 화면이 옆으로 밀리는 것을 막음
      const fix = frame.contentDocument.createElement('style');
      fix.textContent = 'html { overflow-x: clip; } .site-header .header-inner > * { min-width: 0; max-width: 100%; }';
      frame.contentDocument.head.append(fix);
    } catch { /* 다른 주소에서 불러온 화면은 건드리지 않음 */ }
  });
});

// ===== 업데이트 노트 =====
// 마우스: 대표 사진에 커서를 올리는 동안 보임 / 터치·키보드: "업데이트 노트" 버튼으로 열고 닫음
document.querySelectorAll('.noted').forEach(box => {
  const btn = box.querySelector('.notes-btn');
  const card = box.querySelector('.notes__card');
  const set = (on) => {
    if (on && !box.classList.contains('is-noted')) card.scrollTop = 0;
    box.classList.toggle('is-noted', on);
    btn.setAttribute('aria-expanded', on);
  };
  // 사진과 사진 사이의 빈 배경에서는 열리지 않음
  box.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') set(e.target !== box && !box.classList.contains('is-on')); });
  box.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') set(false); });
  let hovered = false;
  btn.addEventListener('pointerdown', e => { hovered = e.pointerType === 'mouse'; });
  btn.addEventListener('click', () => { set(hovered || !box.classList.contains('is-noted')); hovered = false; });
  box.querySelector('.embed__cover')?.addEventListener('click', () => set(false));
  document.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && !box.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  box.addEventListener('focusout', e => { if (e.relatedTarget && !box.contains(e.relatedTarget)) set(false); });
});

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

// ===== 이메일을 누르면 주소 복사 (복사가 막힌 브라우저에서는 메일 앱이 열림) =====
document.querySelectorAll('[data-copy]').forEach(link => {
  const status = document.querySelector('.contact__copied');
  let timer;
  link.addEventListener('click', async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(link.dataset.copy);
      status.textContent = '이메일 주소를 복사했습니다.';
      clearTimeout(timer);
      timer = setTimeout(() => { status.textContent = ''; }, 3000);
    } catch { location.href = link.href; }
  });
});
