// 포트폴리오 안에서 보이는 편집기의 강조색을 포트폴리오의 블루로 맞춤
// 색은 css/style.css 의 --replay-accent(라이트), --blue-300(다크)에서 가져와요. 전용 링크에서는 그 링크의 색을 따라가요.
{
  const pen = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  let host = null;
  try { if (parent !== window && parent.document.querySelector('.stage--replay')) host = parent; } catch { /* 따로 열었을 때 */ }
  const pick = (name, fallback) => {
    if (!host) return fallback;
    const probe = host.document.createElement('i');
    probe.style.color = `var(${name}, ${fallback})`;
    host.document.body.append(probe);
    pen.fillStyle = host.getComputedStyle(probe).color;
    probe.remove();
    pen.fillRect(0, 0, 1, 1);
    return '#' + [...pen.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v.toString(16).padStart(2, '0')).join('');
  };
  const apply = () => {
    const light = pick('--replay-accent', '#1565c0'), dark = pick('--blue-300', '#64b5f6');
    if (UID.light.red === light && UID.dark.red === dark) return;
    UID.light.red = light; UID.dark.red = dark;
    ucApply();
  };
  apply();
  // 컨트롤 패널에서 색을 바꾸면 바로 따라감
  host?.addEventListener('resize', apply);
  addEventListener('pagehide', () => host?.removeEventListener('resize', apply));
}
