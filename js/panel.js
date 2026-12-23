// ===== 개발용 컨트롤 패널 (?dev 로만 열림) =====
// 슬라이더 하나가 style.css :root 의 조절 값 하나와 연결돼 있어요.
// 마음에 드는 값은 "CSS 복사"로 가져와 style.css에 붙여 넣으면 사이트에 적용돼요.
{
  const root = document.documentElement;
  const script = document.currentScript;
  const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  // [변수, 이름, 최소, 최대, 간격, 단위]
  const GROUPS = {
    '첫 화면': [
      ['--hero-h', '높이', 60, 100, 1, '%'],
      ['--hero-title', '제목 최대 크기', 48, 128, 1, 'px'],
      ['--hero-dim', '영상 어둡기', 0, .8, .01, ''],
      ['--hero-zoom', '등장 확대', 1, 1.3, .01, '배'],
    ],
    '프로젝트 무대': [
      ['--stage-h', '무대 높이', 70, 120, 1, '%'],
      ['--stage-title', '제목 최대 크기', 40, 110, 1, 'px'],
      ['--stage-shrink', '덮일 때 축소', 0, .3, .01, ''],
      ['--stage-dim', '덮일 때 흐려짐', 0, 1, .05, ''],
    ],
    '휴대폰과 앱 화면': [
      ['--phone-w', '휴대폰 최대 너비', 160, 360, 2, 'px'],
      ['--fan-angle', '펼침 각도', 0, 24, 1, '°'],
      ['--fan-gap', '펼침 간격', 0, 110, 1, '%'],
      ['--panel-w', '코코포 패널 최대 너비', 240, 480, 4, 'px'],
    ],
    '홍보 영상': [
      ['--promo-w', '최대 너비', 480, 1240, 10, 'px'],
      ['--promo-gap', '위 간격 (PC)', 24, 200, 4, 'px'],
    ],
    '불편과 개선': [
      ['--why-size', '개선 문장 크기', 15, 28, 1, 'px'],
      ['--why-gap', '두 문장 사이', 4, 40, 1, 'px'],
      ['--why-dim', '불편 문장 진하기', .7, 1, .01, ''],
    ],
    '페이지 안 작동 화면': [
      ['--embed-h', '최대 높이', 420, 960, 10, 'px'],
      ['--embed-zoom', '화면 배율 (PC)', .6, 1, .01, '배'],
      ['--embed-gap', '두 화면 사이 (PC)', 48, 240, 4, 'px'],
    ],
    '배경색 (블루 50~900)': [
      ['--c-planner', '스터디 플래너', 0, 9, 1, 'color', '--on-planner'],
      ['--c-vibe', '바이브 코딩', 0, 9, 1, 'color', '--on-vibe'],
      ['--c-tax', '연말정산', 0, 4, 1, 'color', '--on-tax'],
      ['--c-contact', 'Contact', 0, 9, 1, 'color', '--on-contact'],
    ],
    '글자와 간격': [
      ['--body-size', '본문 크기', 14, 21, .5, 'px'],
      ['--section-title', '섹션 제목 최대 크기', 30, 84, 1, 'px'],
      ['--tracking', '제목 자간', -.08, .04, .005, 'em'],
      ['--section-gap', '섹션 여백', 64, 240, 4, 'px'],
      ['--max-w', '본문 최대 너비', 960, 1600, 10, 'px'],
    ],
    '움직임': [
      ['--reveal-y', '떠오르는 거리', 0, 120, 2, 'px'],
      ['--reveal-dur', '떠오르는 시간', .1, 2, .05, '초'],
      ['--reveal-step', '순서 간격', 0, .4, .01, '초'],
    ],
    'Skills 흐르는 글자': [
      ['--marquee-size', '글자 최대 크기', 40, 140, 2, 'px'],
      ['--marquee-dur', '한 바퀴 시간', 8, 80, 1, '초'],
      ['--glow-gap', '빛나는 간격', .2, 5, .1, '초'],
    ],
  };
  const PARAMS = Object.values(GROUPS).flat();
  const css = getComputedStyle(root);
  const read = ([k, , , , , unit]) => {
    const v = css.getPropertyValue(k).trim();
    if (unit !== 'color') return Number(v);
    return STEPS.findIndex(s => css.getPropertyValue(`--blue-${s}`).trim().toLowerCase() === v.toLowerCase());
  };
  const BASE = Object.fromEntries(PARAMS.map(p => [p[0], read(p)]));
  const BUILTIN = {
    '기본': {},
    '차분하게': { '--hero-dim': .45, '--hero-zoom': 1, '--stage-shrink': 0, '--stage-dim': .2, '--fan-angle': 0, '--fan-gap': 88, '--phone-w': 240, '--reveal-y': 12, '--reveal-dur': .6, '--marquee-dur': 50, '--c-vibe': 9, '--c-contact': 9 },
    '역동적으로': { '--hero-title': 112, '--hero-zoom': 1.2, '--stage-title': 92, '--stage-shrink': .16, '--stage-dim': .7, '--fan-angle': 16, '--fan-gap': 72, '--reveal-y': 80, '--marquee-dur': 18, '--glow-gap': 1, '--c-planner': 3 },
  };
  // 저장소를 못 쓰는 환경에서도 패널은 동작함
  const KEY = 'portfolio-panel';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const store = load();
  let saved = store.presets || {};
  let now = { ...BASE, ...store.now };
  let before = false;
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify({ presets: saved, now })); return true; } catch { return false; } };

  function write(values) {
    PARAMS.forEach(([k, , , , , unit, on]) => {
      const v = values[k];
      if (v === BASE[k]) { root.style.removeProperty(k); if (on) root.style.removeProperty(on); return; }
      root.style.setProperty(k, unit === 'color' ? `var(--blue-${STEPS[v]})` : v);
      // 배경이 밝으면(50~600) 진한 글자, 어두우면(700~900) 흰 글자
      if (on) root.style.setProperty(on, v < 7 ? 'var(--text)' : '#fff');
    });
    window.dispatchEvent(new Event('resize'));
  }

  const host = document.createElement('div');
  host.style.cssText = 'position:fixed;z-index:9999;inset:0;pointer-events:none';
  const ui = host.attachShadow({ mode: 'open' });
  ui.innerHTML = `<style>
    *{box-sizing:border-box;font-family:"Pretendard Variable",system-ui,sans-serif;word-break:keep-all}
    iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff;pointer-events:auto}
    [hidden]{display:none!important}
    aside{position:absolute;right:16px;bottom:16px;width:min(320px,calc(100vw - 32px));max-height:min(720px,calc(100% - 100px));display:flex;flex-direction:column;background:#fff;color:#0b1b33;border-radius:14px;box-shadow:0 0 0 1px #dbe6f3,0 24px 60px -12px rgba(7,26,58,.5);pointer-events:auto;font-size:14px;overflow:hidden}
    header{display:flex;align-items:center;justify-content:space-between;padding:8px 8px 8px 16px;font-weight:700}
    .top{padding:0 16px 14px;display:grid;grid-template-columns:minmax(0,1fr);gap:10px;border-bottom:1px solid #dbe6f3}
    .seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;background:#E3F2FD;border-radius:9px;padding:3px}
    button{min-height:36px;border:0;border-radius:7px;padding:0 12px;background:#E3F2FD;color:#0D47A1;font-size:14px;font-weight:600;cursor:pointer}
    .seg button{background:none}.seg button[aria-pressed=true]{background:#0D47A1;color:#fff}
    button:hover{box-shadow:inset 0 0 0 1.5px #1565C0}
    :focus-visible{outline:2px solid #1E88E5;outline-offset:2px}
    .chips{display:flex;flex-wrap:wrap;gap:6px}.chips span{display:flex}
    .chips .del{padding:0 10px;margin-left:2px}
    form{display:flex;gap:6px}input[type=text]{flex:1;min-width:0;height:36px;border:1px solid #90CAF9;border-radius:7px;padding:0 10px;font-size:16px;color:inherit;background:#fff}
    .body{overflow-y:auto;overscroll-behavior:contain;padding:0 16px 8px}
    summary{padding:12px 0;font-weight:700;cursor:pointer}details{border-bottom:1px solid #dbe6f3}details:last-child{border:0}
    label{display:grid;grid-template-columns:1fr auto;gap:2px 8px;padding-bottom:10px}
    output{font-variant-numeric:tabular-nums;color:#1565C0;font-weight:600;display:flex;align-items:center;gap:6px}
    output i{width:14px;height:14px;border-radius:4px;box-shadow:0 0 0 1px rgba(7,26,58,.2)}
    input[type=range]{grid-column:1/-1;width:100%;height:24px;margin:0;accent-color:#1565C0}
    footer{display:flex;gap:6px;padding:10px 16px;border-top:1px solid #dbe6f3}footer button{flex:1}
    .msg{min-height:0;color:#44546b;font-size:13px}.msg:empty{display:none}
    textarea{width:100%;height:120px;font:13px/1.5 monospace;border:1px solid #90CAF9;border-radius:7px;color:inherit;background:#fff}
    aside.min>:not(header){display:none}
  </style>
  <iframe title="기존 사이트" hidden></iframe>
  <aside aria-label="개발용 컨트롤 패널">
    <header>컨트롤 패널 <button id="min" aria-expanded="true">접기</button></header>
    <div class="top">
      <div class="seg" id="site" role="group" aria-label="사이트 전후 비교"><button data-old="1" aria-pressed="false">기존 사이트</button><button data-old="" aria-pressed="true">리뉴얼</button></div>
      <div class="seg" id="ab" role="group" aria-label="조절 전후 비교"><button data-b="1" aria-pressed="false">조절 전</button><button data-b="" aria-pressed="true">조절 후</button></div>
      <div class="chips" id="chips"></div>
      <form><input type="text" id="name" maxlength="20" placeholder="프리셋 이름" aria-label="프리셋 이름"><button>저장</button></form>
      <div class="msg" role="status"></div>
      <textarea hidden readonly aria-label="CSS 값"></textarea>
    </div>
    <div class="body"></div>
    <footer><button id="reset">초기화</button><button id="replay">다시 재생</button><button id="copy">CSS 복사</button></footer>
  </aside>`;
  const $ = s => ui.querySelector(s);
  const say = t => { $('.msg').textContent = t; clearTimeout(say.t); say.t = setTimeout(() => $('.msg').textContent = '', 4000); };

  // 슬라이더
  const inputs = {};
  Object.entries(GROUPS).forEach(([title, list], gi) => {
    const d = document.createElement('details'); d.open = gi < 3;
    const s = document.createElement('summary'); s.textContent = title; d.append(s);
    list.forEach(p => {
      const [k, name, min, max, step] = p;
      const l = document.createElement('label'), out = document.createElement('output'), i = document.createElement('input');
      Object.assign(i, { type: 'range', min, max, step, id: k.slice(2) });
      i.addEventListener('input', () => { setBefore(false); now[k] = Number(i.value); show(); write(now); persist(); });
      l.append(name, out, i); d.append(l); inputs[k] = { i, out, p };
    });
    $('.body').append(d);
  });
  function show() {
    Object.entries(inputs).forEach(([k, { i, out, p }]) => {
      i.value = now[k];
      if (p[5] === 'color') {
        const c = document.createElement('i'); c.style.background = css.getPropertyValue(`--blue-${STEPS[now[k]]}`);
        out.replaceChildren(c, String(STEPS[now[k]]));
        i.setAttribute('aria-valuetext', `블루 ${STEPS[now[k]]}`);
      } else out.textContent = `${now[k]}${p[5]}`;
    });
  }
  function setBefore(v) {
    before = v;
    ui.querySelectorAll('#ab button').forEach(b => b.setAttribute('aria-pressed', String(Boolean(b.dataset.b) === v)));
    write(v ? BASE : now);
  }
  $('#ab').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setBefore(Boolean(b.dataset.b)); });

  // 기존 사이트와 비교 (미리보기에만 있음)
  const old = script?.dataset.old;
  if (!old) $('#site').hidden = true;
  $('#site').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const on = Boolean(b.dataset.old), f = $('iframe');
    if (on && !f.src) f.src = old;
    f.hidden = !on;
    root.style.overflow = on ? 'hidden' : '';
    ui.querySelectorAll('#site button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  });

  // 프리셋
  function chips() {
    $('#chips').replaceChildren(...[...Object.entries(BUILTIN).map(x => [...x, false]), ...Object.entries(saved).map(x => [...x, true])].map(([name, v, mine]) => {
      const w = document.createElement('span'), b = document.createElement('button');
      b.type = 'button'; b.textContent = name;
      b.addEventListener('click', () => { now = { ...BASE, ...v }; show(); setBefore(false); persist(); });
      w.append(b);
      if (mine) {
        const x = document.createElement('button'); x.type = 'button'; x.className = 'del'; x.textContent = '×'; x.setAttribute('aria-label', `${name} 삭제`);
        x.addEventListener('click', () => { delete saved[name]; persist(); chips(); });
        w.append(x);
      }
      return w;
    }));
  }
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#name').value.trim();
    if (!n) return say('프리셋 이름을 적어 주세요.');
    if (Object.hasOwn(BUILTIN, n)) return say('기본 프리셋과 다른 이름을 적어 주세요.');
    saved = { ...saved, [n]: { ...now } };
    $('#name').value = ''; chips();
    say(persist() ? `"${n}" 프리셋을 저장했어요.` : '이 브라우저에서는 창을 닫으면 프리셋이 사라져요.');
  });

  $('#reset').addEventListener('click', () => { now = { ...BASE }; show(); setBefore(false); persist(); });
  $('#replay').addEventListener('click', () => {
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.remove('is-visible'); void el.offsetWidth;
      el.classList.add('is-visible');
    });
    document.querySelectorAll('.hero *, .index').forEach(el => el.getAnimations().forEach(a => { a.cancel(); a.play(); }));
  });
  $('#copy').addEventListener('click', async () => {
    const t = PARAMS.map(([k, , , , , u, on]) => u === 'color'
      ? `  ${k}: var(--blue-${STEPS[now[k]]});\n  ${on}: ${now[k] < 7 ? 'var(--text)' : '#fff'};`
      : `  ${k}: ${now[k]};`).join('\n');
    try { await navigator.clipboard.writeText(t); say('복사했어요. style.css 맨 위 :root 안의 값과 바꿔 주세요.'); }
    catch { const a = $('textarea'); a.hidden = false; a.value = t; a.select(); say('아래 값을 직접 복사해 주세요.'); }
  });
  $('#min').addEventListener('click', e => {
    const m = $('aside').classList.toggle('min');
    e.target.textContent = m ? '펼치기' : '접기'; e.target.setAttribute('aria-expanded', String(!m));
  });
  if (innerWidth < 769) $('#min').click();

  document.body.append(host);
  chips(); show(); write(now);
}
