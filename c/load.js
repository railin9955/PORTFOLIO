// ===== 전용 링크: 메인 index.html을 그대로 불러와 색만 바꿔 보여 줌 =====
// 내용은 메인 index.html 하나만 고치면 모든 전용 링크에 함께 반영돼요.
(async () => {
  const theme = document.getElementById('theme').outerHTML;
  try {
    const res = await fetch('../../index.html', { cache: 'no-cache' });
    if (!res.ok) throw new Error(res.status);
    const html = (await res.text())
      // 이 폴더 기준으로 상대 경로를 맞춤 (#메뉴, https:, mailto: 는 그대로)
      .replace(/(\s(?:src|href|poster|data-src)=")(?!#|\/|[a-z]+:)/g, '$1../../')
      .replace('</head>', () => `<meta name="robots" content="noindex, nofollow" />
  <link rel="stylesheet" href="../../css/theme.css?v=20261226a" />
  ${theme}
</head>`);
    document.open();
    document.write(html);
    document.close();
  } catch {
    document.body.textContent = '페이지를 불러오지 못했습니다. 새로고침해 주세요.';
  }
})();
