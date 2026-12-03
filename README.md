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
3. 숫자 카드는 `data-count="6"` 처럼 숫자만 바꾸면 카운트업 애니메이션이 따라옵니다.
4. 포인트 색은 `css/style.css` 맨 위 `--accent` 값 하나만 바꾸면 전체에 적용됩니다.
5. 프로젝트 썸네일에 사진을 쓰려면 `assets/`에 이미지를 넣고 `style.css`의 `.thumb--a` 등을 주석 예시처럼 바꾸세요.
6. 이력서 PDF는 `assets/resume.pdf` 이름으로 넣으면 Contact의 버튼과 연결됩니다.

## 첫 화면 배경 영상 바꾸기

- 지금 들어 있는 `assets/hero.mp4`는 색 조명이 천천히 움직이는 12초짜리 반복 영상입니다.
- 다른 영상을 쓰려면 파일 이름을 `hero.mp4`로 맞춰서 `assets/`에 덮어쓰면 됩니다.
  - 무료 영상: Pexels Videos, Pixabay Videos, Mixkit 등 (상업적 이용 가능 여부는 각 사이트 라이선스 확인)
  - 권장: 1280×720 또는 1920×1080, 10~20초, **10MB 이하** (GitHub는 100MB가 넘는 파일을 올릴 수 없고, 크면 로딩이 느려져요)
  - 소리는 재생되지 않습니다. 브라우저가 소리 없는 영상만 자동재생을 허용하기 때문이에요.
- `assets/hero-poster.jpg`는 영상이 뜨기 전에 잠깐 보이는 정지 화면입니다. 영상을 바꾸면 그 영상의 한 장면으로 바꿔 주세요.
- 글자가 잘 안 보이면 `css/style.css`의 `.hero__overlay` 색을 더 진하게(rgba 마지막 숫자를 크게) 하세요.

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
