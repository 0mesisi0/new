# Idea and spec: 내 방 명소 인증샷 메이커 / My Room Landmark Photo Maker

## 후보 콘셉트 점수

점수 기준(각 1–5): 첫 10초 재미, 독창성, 한국 검색·공유 수요, HTML 한 파일로 만들 수 있는지. 만점 20점.

| 콘셉트 | 카테고리 | 점수 | 판정 |
|---|---|---|---|
| 새벽 3시 서버 알람: 쏟아지는 장애 알림을 우선순위대로 끄는 한 판 게임 (리서치 4번 응용) | games | 4/4/2/4 = 14 | 개발자 공감은 크지만 한국 일반 검색 수요가 약함. 보류 |
| 연말정산 D-day 체크리스트 (리서치 Directions info) | info | 3/2/4/4 = 13 | 대기열의 세액공제 계산기 4종과 소재(연말정산)가 겹치고, 세법 수치를 확인해야 하는 위험이 있음. 제외 |
| **내 방 명소 인증샷 메이커**: 사진이나 그려진 배경 위에 "내 방"을 명소처럼 소개하는 장소 카드를 얹는 합성 도구 (리서치 6번 응용) | **weird** | **5/4/4/4 = 17** | **선택**: 결과물이 바로 인스타 스토리·단톡방에 올릴 이미지. 기존 아이템과 대기열 어디에도 "장소 카드/가짜 명소" 소재가 없음 |

## Meta

- slug `room-landmark-card`, category `weird`, kind `tool`, aspect `9/16`, date `2026-11-29`
- tags: ko `인증샷`, `내방`; en `photo-maker`, `my-room`
- title: ko `내 방 명소 인증샷 메이커`; en `My Room Landmark Photo Maker`
- desc ko: 이불 속, 냉장고 앞, 전기장판 위… 우리 집 구석을 별점 4.9 명소처럼 소개하는 장소 카드를 사진에 얹어 보세요. 이미지로 저장해서 바로 자랑할 수 있어요.
- desc en: Turn the corner of your room into a five-star landmark. Put a silly place card with ratings and reviews on your photo, then save it as an image.
- howto ko: '사진 고르기'로 내 사진을 넣거나 기본 배경 중 하나를 고르세요. 장소 이름을 적고 별점 막대를 움직인 뒤, 🎲를 누르면 카테고리·영업시간·리뷰가 새로 나와요. 사진은 끌어서 위치를 맞출 수 있어요. 다 되면 '이미지 저장'을 누르세요. (단축키: R 🎲, S 저장, C 복사, B 배경, T 테마, P 카드 위치)
- howto en: Pick your own photo or one of the drawn backdrops. Type a place name, set the stars, and tap 🎲 for a new category, hours and review. Drag the photo to frame it, then tap Save image. (Keys: R roll, S save, C copy, B backdrop, T theme, P card position)
- about ko: 사진은 이 기기 안에서만 그려지고 어디에도 올라가지 않아요. 저장한 이미지에는 촬영 위치 같은 사진 정보(EXIF)가 남지 않아요. 모든 별점과 리뷰는 재미로 만든 가짜예요.
- about en: Your photo is drawn only on this device and is never uploaded. Saved images carry no photo metadata (EXIF) such as location. All ratings and reviews are made up for fun.

## Pitch

어두운 밤색 배경 위에 4:5 비율의 사진 프레임이 하나 있고, 그 아래쪽에 장소 카드가 떠 있습니다. 카드에는 "이불 속 무릉도원 ★4.9 (2,481) · 칩거 명소 / 영업 중 · 알람 울릴 때까지 / 침대에서 도보 3초"가 적혀 있습니다.

1. 처음 열면 기본 배경과 무작위 카드가 이미 완성된 상태로 보입니다. 첫 10초 안에 결과물을 볼 수 있습니다.
2. 🎲를 누를 때마다 카드 문구가 통통 튀며 바뀝니다.
3. 내 사진을 넣으면 그 사진이 바로 "명소"가 됩니다.
4. '이미지 저장'을 누르면 1080×1350 PNG로 저장됩니다.

## Flow

화면은 하나(EDITOR)입니다. 시작 화면과 게임오버 화면은 없습니다. kind가 tool이라 규칙 6이 적용되지 않습니다.

1. **첫 진입**
   - 배경 0번(이불)과 무작위 카드를 그립니다.
   - 카드는 아래에서 위로 24px 올라오면서 opacity가 0→1로 바뀝니다(300 ms).
   - 이름 입력칸은 `rlc:name`이 있으면 그 값으로, 없으면 프리셋 이름으로 채웁니다.
2. **편집**
   - 컨트롤 패널에서 항목을 바꾸면 미리보기 canvas를 즉시 다시 그립니다(rAF로 한 프레임에 한 번만).
3. **🎲 굴리기**
   - 카테고리, 영업 상태, 거리, 리뷰 문구, 태그 2개, 리뷰 수를 다시 뽑습니다. 각 풀에서 직전 값과 다른 것을 뽑습니다.
   - 이름은 사용자가 직접 입력한 적이 없을 때만(`nameTouched=false`) 같이 바꿉니다.
   - 카드가 scale 0.96→1.04→1로 튀는 애니메이션(220 ms)을 재생합니다.
4. **저장/복사**
   - 결과는 토스트로 알립니다.

## Layout

- **세로 화면(폭 < 760px):**
  - 위쪽: 미리보기 영역. 남은 높이의 약 62%이고, 4:5 비율 canvas를 contain으로 맞춥니다.
  - 아래쪽: 컨트롤 패널. 내부에서만 세로 스크롤(`overflow-y:auto`, `touch-action:pan-y`)하고, 페이지 자체는 절대 스크롤되지 않습니다.
  - 맨 아래: 고정 버튼 바 [🎲] [이미지 저장] [텍스트 복사].
- **가로/넓은 화면(폭 ≥ 760px):**
  - 왼쪽에 미리보기(최대 높이 92vh), 오른쪽에 컨트롤 패널(폭 340px)을 둡니다.
  - 버튼 바는 패널 아래에 붙입니다.
- **320px 폭:** 좌우 여백 12px, 버튼 3개를 한 줄에 두고 글자 15px.

컨트롤 패널 항목(위에서 아래 순서):

1. **배경:** [📷 사진 고르기] 버튼, 기본 배경 5개 썸네일 칩(각 56×56, 선택된 칩은 주황 테두리).
   - 사진을 넣으면 맨 앞에 "내 사진" 칩이 생깁니다.
2. **장소 이름:** `<input type="text" maxlength="16">`.
   - 오른쪽에 작은 🎲 버튼(이름만 다시 뽑기)이 있습니다.
3. **별점:** `<input type="range" min="1" max="5" step="0.1">`와 현재 값 표시 "★ 4.9".
4. **카드:** [밝게/어둡게] 토글, [아래/위] 위치 토글.
5. **안내 문구:** "사진은 기기 밖으로 나가지 않아요".

## Controls

- **포인터:**
  - 모든 버튼은 탭이나 클릭으로 동작합니다.
  - 미리보기에서 사진을 끌면(pointerdown, move, up) 사진이 움직입니다. 사진이 프레임보다 큰 방향으로만 움직이고, 빈 곳이 보이지 않게 clamp합니다.
  - 기본 배경일 때는 끌어도 아무 일도 없습니다.
- **키보드:** 이름 입력칸에 포커스가 있을 때는 단축키를 무시합니다(Enter는 blur).
  - R 🎲, S 저장, C 복사, B 다음 배경, T 테마, P 카드 위치
  - ArrowLeft/ArrowRight: 별점 −0.1/+0.1
- **터치:** 미리보기 canvas에 `touch-action:none`, 패널에 `pan-y`를 줍니다. 모든 버튼은 최소 44px입니다.
- **포커스:** 모든 컨트롤은 Tab으로 이동할 수 있고, 포커스 링이 보여야 합니다. canvas에는 `role="img"`와 aria-label(현재 카드 텍스트)을 줍니다.

## Canvas 구성 (논리 크기 1080×1350, 미리보기는 축소 표시, DPR 최대 2)

### 배경

- **내 사진:** cover로 맞추고, 사용자가 끈 만큼 offset을 줍니다. 처음에는 가운데에 둡니다.
- **기본 배경 5종:** 이미지 파일 없이 canvas 도형과 이모지로 그립니다. 각 배경에 연결된 기본 이름 인덱스가 있습니다.

| # | ko | en | 그림 | 기본 이름 인덱스 |
|---|---|---|---|---|
| 0 | 이불 | Blanket | 분홍→살구 그라디언트, 사인파 모양 이불 주름 4겹, 베개, 💤 | 0 |
| 1 | 냉장고 앞 | Fridge | 어두운 방, 열린 냉장고 직사각형에서 나오는 노란 빛(radial gradient), 선반 3줄, 🥚🧃🍮 | 1 |
| 2 | 전기장판 | Heated pad | 주황 격자무늬 직사각형, 위쪽에 아지랑이 곡선 3개, 🧦 | 3 |
| 3 | 창가 | Window | 남색 밤하늘, 창틀 십자, 눈송이 30개(고정 시드), 화분 🪴 | 8 |
| 4 | 소파 | Couch | 올리브 소파 실루엣, 쿠션 2개, 리모컨 📺 | 4 |

- 기본 배경 위에는 위쪽부터 투명→검정 25% 비네팅을 얹어 카드 글자가 잘 읽히게 합니다.

### 장소 카드

- **위치와 모양:**
  - 좌우 여백 48, 폭 984, 모서리 radius 36, 그림자 blur 40 alpha 0.25.
  - 카드 위치가 '아래'면 아래 여백 56, '위'면 위 여백 56.
  - 밝은 테마는 배경 #ffffff alpha 0.95, 글자 #1d2130. 어두운 테마는 배경 #1f2430 alpha 0.93, 글자 #f3f4f7.
- **1행:**
  - 왼쪽에 120×120 둥근 사각형(radius 28, #ff7a45)과 그 안에 카테고리 이모지(64px)를 둡니다.
  - 오른쪽에 작은 라벨 "📍 내 방 명소 / 📍 My Room Landmark"(26px, 회색 #7a8090)를 둡니다.
  - 그 아래에 장소 이름(bold 56px, 최대 2줄)을 둡니다. 2줄을 넘으면 44px로 줄이고, 그래도 넘으면 말줄임 "…"을 붙입니다.
  - 한국어는 글자 단위로, 영어는 단어 단위로 줄바꿈합니다.
- **2행:**
  - "4.9" bold 40px, 별 5개(#ffb400, 소수점 부분은 clip으로 부분 채움, 빈 별은 #d5d8de), "(2,481)" 회색, " · 칩거 명소" 순서로 놓습니다.
- **3행:**
  - 상태 앞부분(예: "영업 중")은 bold #2e9e6a, 임시 휴업은 #e0453d로 칠합니다.
  - 뒷부분(" · 알람 울릴 때까지")은 일반 글자입니다.
  - 줄을 바꿔 "🚶 침대에서 도보 3초"를 씁니다(32px).
- **4행:**
  - 리뷰 상자: 밝은 테마는 #f3f4f7, 어두운 테마는 #2a3040이고 radius 20입니다.
  - 안에 "“한번 들어가면 못 나와요”" 34px와 그 아래 "방문자 리뷰 · 나 / Visitor review · me" 24px 회색을 둡니다.
- **5행:**
  - 태그 칩 2개: radius 999, 테두리 #ff7a45, 글자 26px.
- **카드 높이:** 내용에 맞게 계산합니다(약 520~600).
- **워터마크:** 카드 반대쪽 모서리에 "play.mesisi.net"(24px, 흰색 alpha 0.7, 그림자 있음)을 넣습니다.

## 문구 풀 (ko / en)

장소 이름 (10):

| # | ko | en |
|---|---|---|
| 0 | 이불 속 무릉도원 | Blanket Paradise |
| 1 | 냉장고 앞 야식 성지 | Midnight Fridge Shrine |
| 2 | 방구석 1열 | Front Row, My Room |
| 3 | 전기장판 온천 | Heated Pad Hot Spring |
| 4 | 소파 깊은 곳 | The Depths of the Couch |
| 5 | 책상 위 서류 산맥 | Paper Mountains of My Desk |
| 6 | 빨래 건조대 숲 | Laundry Rack Forest |
| 7 | 현관 신발 광장 | Shoe Plaza by the Door |
| 8 | 창가 햇살 맛집 | Sunny Window Spot |
| 9 | 귤 상자 옆 쉼터 | Rest Stop by the Tangerine Box |

카테고리 (6, 이모지 포함):

| ko | en | emoji |
|---|---|---|
| 칩거 명소 | Hideout | 🛌 |
| 야식 맛집 | Late-night eats | 🍜 |
| 낮잠 전문 | Nap specialist | 😴 |
| 온천·찜질 | Hot spring | ♨️ |
| 전망 명소 | Scenic view | 🪟 |
| 문화유산 | Heritage site | 🏛️ |

영업 상태 (5). 앞부분은 상태색, 뒷부분은 일반 글자입니다.

| ko | en | 색 |
|---|---|---|
| 영업 중 · 알람 울릴 때까지 | Open · until the alarm rings | 초록 |
| 곧 영업 종료 · 월요일 오전 7시 | Closing soon · Monday 7 AM | 주황 #ff7a45 |
| 24시간 영업 · 주말 한정 | Open 24 hours · weekends only | 초록 |
| 임시 휴업 · 이불 정리 중 | Temporarily closed · making the bed | 빨강 |
| 영업 중 · 배달 음식 도착 전까지 | Open · until the delivery arrives | 초록 |

거리 (5):

| ko | en |
|---|---|
| 침대에서 도보 3초 | 3 seconds' walk from bed |
| 내 위치에서 0m | 0 m from you |
| 소파에서 굴러서 한 바퀴 | One roll from the couch |
| 화장실 경유 12걸음 | 12 steps via the bathroom |
| 냉장고에서 도보 5초 | 5 seconds' walk from the fridge |

리뷰 (10):

| ko | en |
|---|---|
| 한번 들어가면 못 나와요 | Once you're in, you never leave. |
| 사장님이 맨날 누워 계세요 | The owner is always lying down. |
| 와이파이 최고, 주차는 불가 | Great Wi-Fi. No parking. |
| 재방문 의사 365일 | Would revisit 365 days a year. |
| 월요일 아침엔 탈출이 어려워요 | Hard to escape on Monday mornings. |
| 뷰는 천장뿐인데 별 다섯 개 | The only view is the ceiling. Five stars. |
| 귤 껍질은 셀프 수거입니다 | Tangerine peels are self-service. |
| 따뜻해서 시간 가는 줄 몰랐어요 | So warm I lost track of time. |
| 예약 없이 가도 늘 자리 있어요 | Always a seat, no booking needed. |
| 조용하고 아늑해요, 단 고양이가 자리 주인 | Quiet and cozy. The cat owns the best seat. |

태그 (8, 서로 다른 2개를 뽑음):

| ko | en |
|---|---|
| #따뜻해요 | #cozy |
| #혼자가기좋은 | #solo-friendly |
| #뷰맛집 | #great-view |
| #조용해요 | #quiet |
| #와이파이빵빵 | #fast-wifi |
| #재방문각 | #coming-back |
| #간식무한 | #endless-snacks |
| #이불필수 | #blanket-required |

리뷰 수는 120–9,999 사이 정수를 무작위로 뽑고 `toLocaleString(lang)`으로 표시합니다. 별점 초기값은 4.6–5.0 사이에서 무작위로 뽑습니다(0.1 단위). 처음 진입할 때와 이름 🎲를 누를 때만 뽑고, 전체 🎲는 별점을 바꾸지 않습니다.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 내 방 명소 인증샷 메이커 | My Room Landmark Photo Maker |
| cardLabel | 📍 내 방 명소 | 📍 My Room Landmark |
| bgLabel | 배경 | Backdrop |
| pickPhoto | 📷 사진 고르기 | 📷 Choose photo |
| myPhoto | 내 사진 | My photo |
| bg0–bg4 | 이불 / 냉장고 앞 / 전기장판 / 창가 / 소파 | Blanket / Fridge / Heated pad / Window / Couch |
| nameLabel | 장소 이름 | Place name |
| namePh | 예: 이불 속 무릉도원 | e.g. Blanket Paradise |
| rollName | 이름 다시 뽑기 | New name |
| ratingLabel | 별점 | Rating |
| themeLight / themeDark | 밝게 / 어둡게 | Light / Dark |
| posBottom / posTop | 카드 아래 / 카드 위 | Card bottom / Card top |
| roll | 🎲 다른 문구 | 🎲 Shuffle |
| save | 이미지 저장 | Save image |
| copy | 텍스트 복사 | Copy text |
| reviewBy | 방문자 리뷰 · 나 | Visitor review · me |
| dragHint | 사진을 끌어서 위치를 맞춰요 | Drag the photo to frame it |
| privacy | 사진은 기기 밖으로 나가지 않아요 | Your photo never leaves this device |
| fakeNote | 별점과 리뷰는 재미로 만든 가짜예요 | Ratings and reviews are made up for fun |
| saved | 이미지를 저장했어요 | Image saved |
| saveFail | 저장에 실패했어요. 화면을 캡처해 주세요 | Could not save. Please take a screenshot. |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| photoFail | 이 사진은 열 수 없어요. JPG나 PNG로 다시 시도해 주세요 | Could not open this photo. Try a JPG or PNG. |
| emptyName | 이름 없는 명소 | Nameless Landmark |
| canvasAria | 장소 카드 미리보기: {name}, 별점 {rating} | Place card preview: {name}, rated {rating} |

공유 텍스트:

- ko: `📍 {name} ★{rating} ({reviews}) · {category}\n{status}\n“{review}”\n{tag1} {tag2}\nplay.mesisi.net`
- en: 같은 줄 구성으로 영어 문자열을 씁니다.

## 이미지 처리

- **입력:** 숨긴 `<input type="file" accept="image/*">`를 '사진 고르기' 버튼으로 엽니다.
  - `URL.createObjectURL`로 `Image`에 로드하고, 로드가 끝나면 URL을 revoke합니다.
  - 큰 사진은 긴 변 2048px로 줄인 offscreen canvas에 한 번 그려서 보관합니다(메모리 절약).
  - 방향은 브라우저 기본 `image-orientation: from-image`에 맡기고, EXIF는 파싱하지 않습니다.
- **실패:** `onerror`가 나거나 type이 `image/`로 시작하지 않으면 `photoFail` 토스트를 띄우고 이전 배경을 유지합니다.
- **저장:**
  - 1080×1350 offscreen canvas에 같은 그리기 함수(scale 1)로 그립니다.
  - `toBlob('image/png')`로 만든 뒤 `<a download="room-landmark.png">`를 클릭하고, 1초 후 URL을 revoke합니다.
  - 실패하면 `saveFail` 토스트를 띄웁니다.
  - canvas로 다시 그리므로 EXIF와 GPS 정보는 남지 않습니다.
- **복사:** `navigator.clipboard.writeText`를 쓰고, 실패하면 숨긴 textarea와 `execCommand('copy')`로 대체합니다. 결과는 토스트로 알립니다.
- **사용자 입력 텍스트:** canvas `fillText`와 input value로만 다룹니다. `innerHTML`에 넣지 않습니다.

## localStorage (try/catch, prefix `rlc:`)

- `rlc:name`: 사용자가 직접 입력한 마지막 장소 이름. 직접 입력했을 때만 저장합니다.
- `rlc:theme`: "light" 또는 "dark", 기본값 "light"
- `rlc:pos`: "bottom" 또는 "top", 기본값 "bottom"
- `rlc:bg`: 마지막 기본 배경 번호 0–4
- `rlc:count`: 저장 횟수(UI에 표시하지 않음)

사진, 사진 offset, 리뷰 문구는 저장하지 않습니다.

## Visual design

- **UI 팔레트:**
  - 앱 배경은 #14182a→#1f2540 그라디언트입니다.
  - 패널은 #1b2036, 글자는 #eef0f6, 보조 글자는 #9aa1b5입니다.
  - 주 버튼 '이미지 저장'은 #ff7a45 바탕에 흰 글자입니다.
  - 🎲 버튼은 테두리 버튼입니다.
- **글꼴:** system-ui 스택만 씁니다. 숫자는 `font-variant-numeric: tabular-nums`로 맞춥니다.
- **피드백:**
  - 🎲: 카드가 튀고, 별이 하나씩 0.05초 간격으로 반짝입니다(scale 1.2→1).
  - 저장 성공: 미리보기 위에 흰 플래시(opacity 0.6→0, 180 ms, 카메라 셔터 느낌)를 띄웁니다.
  - 토스트는 하단 버튼 바 위에 1.8초 동안 표시합니다.
- **prefers-reduced-motion:** 카드 튀기, 별 반짝임, 플래시를 끄고 즉시 다시 그리기만 합니다.
- **소리:** 없습니다. tool이라 생략합니다.

## Edge cases

- 이름을 비우면 카드에는 `emptyName`을 그리고, 입력칸은 빈 채로 둡니다.
- 이모지나 아주 긴 단어(공백 없는 영어 30자 등)도 2줄 안에서 글자 단위로 강제 줄바꿈하고 말줄임표를 붙입니다. 카드 밖으로 넘치면 안 됩니다.
- 사진이 아주 가로로 긴(파노라마) 경우: cover 후 가로로만 끌 수 있습니다. 1×1px 같은 아주 작은 사진도 깨지지 않고 확대만 됩니다.
- 사진을 넣은 뒤 기본 배경 칩을 누르면 기본 배경으로 바뀝니다. '내 사진' 칩을 다시 누르면 사진과 offset이 그대로 복원됩니다(세션 메모리에만 보관).
- 창 크기가 바뀌면 레이아웃과 미리보기 canvas 크기를 다시 계산합니다. 사진 offset은 1080×1350 논리 좌표로 보관하므로 유지됩니다.
- 언어를 바꿔 다시 열면 문구 풀 인덱스로 같은 칸의 다른 언어 문자열을 그립니다. 사용자가 입력한 이름은 그대로 둡니다.
- localStorage가 막혀 있어도 모든 기능이 동작합니다.
- `document.hidden`이면 진행 중인 애니메이션 rAF를 멈춥니다.
- `location.hash === '#demo'`이면 QA 썸네일용 고정 상태로 엽니다: 배경 0, 이름 0, 별점 4.9, 리뷰 수 2481, 카테고리 0, 상태 0, 거리 0, 리뷰 0, 태그 [0,2], 밝은 테마, 카드 아래, 애니메이션 없음.

## Must not

- 실제 지도 서비스나 앱(구글 지도, 네이버 지도, 카카오맵 등)의 로고, 이름, 핀 모양, 색 조합, 카드 레이아웃을 흉내 내지 않습니다. 빨간 물방울 핀과 특정 서비스의 파랑·초록 브랜드색은 쓰지 않습니다. 디자인은 위의 주황 둥근 사각형 아이콘 카드로 고정합니다.
- 실제 주소, 실제 가게나 브랜드 이름, 실제 인물을 풀에 넣지 않습니다.
- Geolocation API, EXIF 파싱, 카메라 `getUserMedia`를 쓰지 않습니다. 파일 선택만 허용합니다.
- 네트워크를 전혀 쓰지 않습니다. 업로드, `fetch`, 외부 폰트, CDN이 모두 금지입니다. 파일 크기는 150 KB 이하로 유지합니다.
- 리뷰 문구로 특정 집단, 직업, 지역, 가족 구성원을 놀리지 않습니다. 유머는 "내 방, 나 자신"에 한정합니다.
- 노키즈존·성인·음주 관련 태그나 문구를 넣지 않습니다.
- alert, confirm, prompt, window.open, 페이지 이동을 쓰지 않습니다.
- 사진이나 사진에서 파생한 데이터를 localStorage에 저장하지 않습니다.
