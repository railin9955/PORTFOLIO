// ===== 헤더: 스크롤하면 배경이 생기고, 내려갈 땐 숨고 올라올 땐 나타남 =====
const header = document.getElementById('header');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > window.innerHeight * 0.85);
  header.classList.toggle('is-hidden', y > lastY && y > 300 && !document.body.classList.contains('menu-open'));
  lastY = y;
}, { passive: true });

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
menuBtn.addEventListener('click', () => document.body.classList.toggle('menu-open'));
document.querySelectorAll('.nav a').forEach(a =>
  a.addEventListener('click', () => document.body.classList.remove('menu-open'))
);

// ===== 스크롤하면 요소가 떠오르는 효과 =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    // 같은 줄에 있는 카드는 조금씩 시간차를 둠
    const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 4) * 0.1}s`;
    el.classList.add('is-visible');
    revealObserver.unobserve(el);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== 숫자 카운트업 =====
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

// ===== 현재 보고 있는 섹션 메뉴에 밑줄 =====
const navLinks = document.querySelectorAll('.nav a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));
