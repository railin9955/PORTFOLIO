# 개인 포트폴리오 사이트

HTML · CSS · JavaScript만으로 만든 한 페이지 포트폴리오입니다. 빌드 도구 없이 GitHub Pages에 바로 올릴 수 있어요.

## 폴더 구조

```
portfolio/
├── index.html      ← 내용(이름, 문장, 프로젝트, 경력)은 여기서 수정
├── css/style.css   ← 색·글자 크기·레이아웃
├── js/main.js      ← 스크롤 애니메이션, 숫자 카운트, 모바일 메뉴
└── assets/         ← 이미지, 이력서 PDF 넣는 곳
```

## 내 정보로 바꾸기

1. `index.html`에서 `홍길동`, `HGD`, `hello@example.com`, `your-id`를 본인 정보로 바꿉니다.
2. `20XX` 로 된 날짜, 프로젝트 03 설명, 회사명을 채웁니다.
3. 큰 숫자(2020, 4, 3, 1)는 `index.html`의 `<dl class="figures">` 안에서 바로 고칩니다.
4. 포인트 색은 `css/style.css` 맨 위 `--accent` 값 하나만 바꾸면 전체에 적용됩니다.
5. 프로젝트 화면 이미지는 `assets/planner/screen-*.jpg`, `assets/cocopo/panel.jpg`를 같은 이름으로 덮어쓰면 바뀝니다.
6. 이력서 PDF를 `assets/resume.pdf` 이름으로 넣고, `index.html` Contact의 주석을 풀면 버튼이 나타납니다.

## 개발용 컨트롤 패널

주소 끝에 `?dev`를 붙이면(`index.html?dev`) 크기, 색, 간격, 움직임을 슬라이더로 바로 바꿔 볼 수 있어요. 방문자에게는 보이지 않고, 바꾼 값은 내 브라우저에만 저장됩니다. 사이트에 적용하려면 **CSS 복사**를 누르고 `css/style.css` 맨 위 `:root`의 값과 바꿔 주세요.

## 업데이트 노트

대표 사진에 커서를 올리면 보이는 노트는 `index.html`의 `<section class="notes">` 안에 있습니다. 새 소식은 `<li>` 하나를 복사해 맨 위에 넣고 날짜와 문장을 고치세요. 휴대폰에서는 **업데이트 노트** 버튼으로 열립니다.

## 리플북 편집기 체험판

`replay/`는 실제 편집기(RE-AD-PLAY 저장소)를 불러와 항상 "등대지기의 마지막 편지" 예시로 시작하는 화면입니다. 강조색은 `css/style.css`의 `--replay-accent`를 따릅니다. 저장 공간이 따로라서 편집기에서 작업하던 책은 나오지 않습니다. 편집기를 고치면 자동으로 반영되고, `index.html`을 컴퓨터에서 바로 열면 이 화면만 나오지 않아요.

## 전용 링크 (색만 다른 페이지)

`c/무작위키/` 폴더 하나가 전용 링크 하나입니다. 내용은 메인 `index.html`에서 그대로 가져오므로 메인만 고치면 모든 링크에 함께 반영돼요.

- **색 바꾸기:** 주소 끝에 `?dev`를 붙여 조절하고, **CSS 복사**한 값을 그 폴더 `index.html`의 `:root` 값과 바꿉니다.
- **새 링크:** `c/` 안의 폴더 하나를 새 무작위 이름으로 복사한 뒤 색을 바꿉니다.
- **링크 닫기:** 해당 폴더를 지웁니다.
- 공개 저장소이므로 파일, 폴더 이름, 커밋 메시지에 어디에 보내는 링크인지 적지 마세요.

## 첫 화면 배경 영상 바꾸기

- 지금 들어 있는 `assets/hero.mp4`는 색 조명이 천천히 움직이는 12초짜리 반복 영상입니다.
- 다른 영상을 쓰려면 파일 이름을 `hero.mp4`로 맞춰서 `assets/`에 덮어쓰면 됩니다.
  - 무료 영상: Pexels Videos, Pixabay Videos, Mixkit 등 (상업적 이용 가능 여부는 각 사이트 라이선스 확인)
  - 권장: 1280×720 또는 1920×1080, 10~20초, **10MB 이하** (GitHub는 100MB가 넘는 파일을 올릴 수 없고, 크면 로딩이 느려져요)
  - 소리는 재생되지 않습니다. 브라우저가 소리 없는 영상만 자동재생을 허용하기 때문이에요.
- `assets/hero-poster.jpg`는 영상이 뜨기 전에 잠깐 보이는 정지 화면입니다. 영상을 바꾸면 그 영상의 한 장면으로 바꿔 주세요.
- 글자가 잘 안 보이면 `css/style.css`의 `--hero-dim` 값을 크게 하세요.

## GitHub Pages로 배포하기

1. GitHub에서 새 저장소를 만듭니다. 이름을 **`내아이디.github.io`** 로 하면 주소가 `https://내아이디.github.io` 가 됩니다.
2. 이 폴더 안의 파일들을 저장소에 올립니다. (웹에서 **Add file → Upload files**로 끌어다 놓아도 됩니다.)

   ```bash
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/내아이디/내아이디.github.io.git
   git push -u origin main
   ```

3. 저장소 **Settings → Pages** 에서 Source를 **Deploy from a branch**, Branch를 **main / (root)** 로 저장합니다.
4. 1~2분 뒤 `https://내아이디.github.io` 로 접속하면 사이트가 열립니다.

## 로컬에서 미리 보기

`index.html`을 브라우저로 더블클릭해서 열면 됩니다.
