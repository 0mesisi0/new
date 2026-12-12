# Idea and spec: 곶감 핑계 뽑기 · 지각 문자 말장난 / Pun Excuse Picker

## Concepts scored

점수는 1–5점이며, 처음 10초 안의 가치, 독창성, 한국 검색·공유 수요, 단일 HTML 파일로 만들기 쉬운 정도를 매겼습니다. 최대 20점입니다.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **곶감 핑계 뽑기: "미안, 이제 ○○" 말장난 지각 문자** | **random** | **5/4/4/5 = 18** | **선정.** 곶감 챌린지 밈(조사 #4)을 바로 활용합니다. 결과물이 그대로 보낼 수 있는 문자라 공유가 쉽습니다. 기존 항목과 대기 스펙 중에 지각 핑계나 말장난을 소재로 한 것은 없습니다. |
| 2027 다이어리 첫 장 스티커 꾸미기 | cool | 4/3/4/3 = 14 | 다꾸 수요(조사 #8)는 있습니다. 다만 `sequin-pillow-doodle`, `room-landmark-card`와 꾸미기 손맛이 겹치고 스티커 아트 작업량이 많습니다. 1월 초에 다시 검토합니다. |
| 회사에 와졌어: 몸이 알아서 출근하는 자동 출근 시뮬레이터 | weird | 3/4/3/4 = 14 | 밈(조사 #5) 수명이 짧고, `clock-out`·`monday-alarm`과 출근 소재가 겹칩니다. 보류합니다. |

## Meta

- slug `pun-excuse-picker`, category `random`, kind `tool`, aspect `9/16`, date `2026-12-13`
- tags: ko `지각핑계`, `곶감챌린지`, `말장난`; en `excuse`, `pun`, `running-late`
- title: ko `곶감 핑계 뽑기 · 지각 문자 말장난`; en `Pun Excuse Picker`
- desc ko: 약속에 늦었다면 "미안, 이제 곶감"처럼 말장난 핑계를 하나 뽑아 보내세요. 24가지 핑계 도감도 채워 보세요.
- desc en: Running late? Draw a groan-worthy pun excuse like "Pear with me, almost there," copy it, and send it. Collect all 24.
- howto ko: '핑계 뽑기'를 누르거나 스페이스바를 누르면 핑계가 나와요. '복사'를 눌러 친구에게 보내고, '도감'에서 모은 핑계를 확인하세요.
- howto en: Tap "Draw an excuse" or press Space. Hit "Copy" to send it to a friend, and open "Collection" to see the ones you've found.
- about ko: "곧 감"을 "곶감"으로 바꿔 쓰는 곶감 챌린지에서 시작했어요. 핑계는 모두 직접 지은 말장난이고, 지각은 핑계로 사라지지 않아요. 진짜 늦을 땐 미리 연락하세요.
- about en: Inspired by a Korean pun meme where "곧 감" (on my way) becomes "곶감" (dried persimmon). Every excuse here is an original pun. Puns don't make you less late, so text early.

## Pitch

따뜻한 귤색 배경 한가운데 휴대폰 모양 카드가 놓여 있습니다. 실제 메신저와 비슷해 보이지 않도록 둥근 말풍선 두 개만 둡니다.

1. '핑계 뽑기'를 누르면 내 말풍선에 타이핑 점 세 개가 뜹니다. 말풍선 옆 이모지 릴이 약 1.2초 동안 빠르게 돌다가 멈춥니다.
2. 말풍선에 "미안, 이제 곶감 🟠" 같은 핑계가 한 글자씩 찍힙니다.
3. 0.5초 뒤 친구의 답장 말풍선이 뜹니다(예: "ㅋㅋㅋ 빨리 와").
4. 아래 해석 카드에 말장난의 뜻과 등급 배지(보통, 희귀, 전설)가 나옵니다.
5. 처음 뽑은 핑계는 도감에 등록되고 "NEW!" 스티커가 붙습니다.

## Flow

1. **START**
   - 제목, 한 줄 설명, 큰 '핑계 뽑기' 버튼이 있습니다.
   - 아래에 도감 진행도 "도감 3/24"와 '도감' 버튼을 둡니다.
   - 오른쪽 위에 음소거 토글(🔇/🔊)을 둡니다.
   - 휴대폰 카드에는 예시 말풍선 "미안, 이제…"를 흐리게 보여 줍니다.
2. **DRAW (약 1.6초)**
   - 버튼을 누르면 입력을 막습니다.
   - 0–1.2초: 이모지 릴이 돌아갑니다. 처음 80 ms 간격에서 시작해 ease-out으로 느려집니다.
   - 1.2초: 멈추면서 팝 효과(scale 1.3에서 1)가 나옵니다.
   - 1.2–1.6초: 문장이 한 글자씩 찍힙니다(글자당 약 25 ms, 최대 0.6초).
3. **RESULT**
   - 친구 답장 말풍선은 0.5초 뒤에 나타납니다.
   - 해석 카드에는 등급 배지, 해석 문장, 처음 뽑았을 때만 붙는 "NEW!"가 들어갑니다.
   - 아래쪽 고정 바: [복사] [한 번 더] [도감]
   - 전설 등급이면 별 파티클 30개가 터지고 배지가 반짝입니다.
4. **COLLECTION (오버레이)**
   - 4열 그리드로 24칸을 보여 줍니다.
   - 모은 칸에는 이모지와 짧은 제목이 나옵니다. 아직 못 모은 칸에는 "?"와 회색 등급 테두리만 보입니다.
   - 모은 칸을 누르면 해당 핑계와 해석이 작은 카드로 뜹니다.
   - 닫기 버튼(✕)과 Esc로 닫습니다.
   - 24개를 모두 모으면 상단에 "🏅 핑계 장인 인증" 배너가 뜹니다.

## Controls

- **Pointer:** 모든 버튼은 탭이나 클릭으로 동작합니다. 도감 칸도 탭할 수 있습니다.
- **Keys:**
  - Space 또는 Enter: 뽑기 / 한 번 더
  - C: 복사
  - D: 도감 열기·닫기
  - Esc: 오버레이 닫기
  - M: 음소거 토글
  - 뽑는 중에는 모든 입력을 무시합니다.
- **Touch and layout:**
  - 버튼은 높이 48 px 이상입니다.
  - 메인 영역은 `touch-action: manipulation`, 도감 그리드는 `touch-action: pan-y`로 내부 스크롤만 허용합니다.
  - 페이지 자체는 스크롤되지 않습니다.

## Draw logic

- 등급 가중치는 보통 70%, 희귀 25%, 전설 5%입니다. 먼저 등급을 고르고, 그 등급 안에서 균등하게 하나를 고릅니다.
- 같은 언어에서 직전 3회에 나온 핑계는 제외하고 다시 뽑습니다. 해당 등급 안에 후보가 없으면 제외 조건을 무시합니다.
- 난수는 `Math.random`을 씁니다. 결과를 재현할 필요가 없으므로 시드는 쓰지 않습니다.
- 도감은 언어별로 따로 저장합니다(id `ko-01`…, `en-01`…). ko와 en 핑계는 번역 관계가 아니라 각각 따로 지은 말장난입니다.
- 이모지 릴은 해당 언어 풀의 이모지 24개를 섞어서 돌리고, 마지막 프레임을 뽑힌 이모지로 맞춥니다.

## Excuse pool: ko (24)

| id | rarity | emoji | 말풍선 | 해석 |
|---|---|---|---|---|
| ko-01 | 전설 | 🟠 | 미안, 이제 곶감 | 곧 감. 출발은 아직이라는 뜻일 수도 있어요 |
| ko-02 | 전설 | 🐑 | 미안, 양해 좀 부탁해 | 2027 정미년, 양띠 해의 공식 핑계 |
| ko-03 | 전설 | 🐴 | 미안, 말도 안 되게 늦었어 | 2026 말띠 해의 마지막 핑계 |
| ko-04 | 희귀 | 🦀 | 미안, 대게 미안해 | 되게 미안하다는 뜻. 대게는 안 사 감 |
| ko-05 | 희귀 | 🦆 | 미안, 길이 완전 오리무중이야 | 길을 잃었다는 뜻. 오리는 무죄 |
| ko-06 | 희귀 | 🥛 | 미안, 우유부단해서 옷을 못 골랐어 | 거울 앞에서 20분 |
| ko-07 | 희귀 | 🥞 | 미안, 호떡지떡 나가는 중 | 허둥지둥. 입천장 조심 |
| ko-08 | 희귀 | 🍌 | 미안, 기다려 준 너한테 바나나 | 반하나. 이걸로 퉁치려는 중 |
| ko-09 | 희귀 | 🍠 | 미안, 버스가 고구마 백 개 먹은 속도야 | 답답한 교통 상황 |
| ko-10 | 보통 | 🍆 | 미안, 지금 가지 | 간다니까. 정말로 |
| ko-11 | 보통 | 🍐 | 미안, 배가 아파서 | 배가 아픈 건지 배를 먹은 건지 |
| ko-12 | 보통 | 🍵 | 미안, 차가 너무 막혀 | 차 마시다 늦은 건 비밀 |
| ko-13 | 보통 | 🍙 | 미안, 김 서려서 앞이 안 보여 | 안경에 김. 주먹밥 아님 |
| ko-14 | 보통 | 🌰 | 미안, 밤새 고민하다 잠들었어 | 밤 까다가 밤샘 |
| ko-15 | 보통 | ❄️ | 미안, 눈이 안 떠졌어 | 눈(目)이 문제였어요. 눈(雪) 탓 아님 |
| ko-16 | 보통 | 🍊 | 미안, 지금 귤러가는 중 | 굴러가는 중. 최대 속도 |
| ko-17 | 보통 | 🥬 | 미안, 완전 파김치 됐어 | 너무 지쳐서 축 늘어짐 |
| ko-18 | 보통 | 🍎 | 미안, 진심으로 사과할게 | 진짜 사과 하나 들고 가는 중 |
| ko-19 | 보통 | 🫘 | 미안, 심장이 콩닥콩닥, 뛰어가는 중 | 늦어서 뛰는 심장 |
| ko-20 | 보통 | 🐻 | 미안, 곰곰이 생각해 보니 약속이 오늘이었네 | 곰도 놀란 날짜 착각 |
| ko-21 | 보통 | 🌙 | 미안, 지금 달려가는 중 | 달까지 갈 기세로 |
| ko-22 | 보통 | 🍯 | 미안, 꿀잠을 자 버렸어 | 너무 달콤했던 알람 끄기 |
| ko-23 | 보통 | 🍡 | 미안, 머리가 떡져서 감는 중 | 떡은 없음. 샴푸만 있음 |
| ko-24 | 보통 | 🐢 | 미안, 거북이처럼 꾸준히 가는 중 | 느리지만 포기는 안 함 |

도감 칸의 짧은 제목은 이모지 다음 단어로 정합니다: 곶감, 양, 말, 대게, 오리, 우유, 호떡, 바나나, 고구마, 가지, 배, 차, 김, 밤, 눈, 귤, 파, 사과, 콩, 곰, 달, 꿀, 떡, 거북이.

## Excuse pool: en (24)

| id | rarity | emoji | bubble | meaning |
|---|---|---|---|---|
| en-01 | legendary | 🐑 | Sorry, ewe won't believe it, I overslept | You. Also: 2027 is the year of the sheep |
| en-02 | legendary | 🐴 | Hay, I'm on the way! | Hey. Goodbye, year of the horse |
| en-03 | legendary | 🦉 | Owl be there soon, promise | I'll. Owls are not known for punctuality |
| en-04 | rare | 🦀 | Don't be crabby, I'm close | Crabby = grumpy. Please don't pinch |
| en-05 | rare | 🍩 | Donut be mad, I'm coming | Don't. A donut is not included |
| en-06 | rare | 🧀 | I know it's cheesy, but the bus left without me | Cheesy = corny, like this excuse |
| en-07 | rare | ❄️ | Snow way I'm on time today | No way. Blame the weather |
| en-08 | rare | 🐟 | Something's fishy with my alarm | Suspicious. The alarm denies it |
| en-09 | rare | 🍊 | Orange you glad I'm coming at all? | Aren't you. Bold strategy |
| en-10 | common | 🍐 | Pear with me, almost there | Bear with me |
| en-11 | common | 🥬 | Lettuce just say I'm running late | Let us |
| en-12 | common | 🍋 | I'm late. Lemon explain later | Let me |
| en-13 | common | 🍞 | I'm loafing toward you as fast as I can | Loafing = moving lazily. Not ideal |
| en-14 | common | 🫛 | Peas forgive me, five minutes out | Please |
| en-15 | common | 🥚 | I'm eggs-tremely sorry | Extremely |
| en-16 | common | 🍵 | Sorry, I'm tea-rribly late | Terribly |
| en-17 | common | 🌰 | I'm nuts, I totally forgot the time | Nuts = crazy |
| en-18 | common | 🍇 | Grape news: only ten minutes late | Great news (debatable) |
| en-19 | common | 🥐 | I'm on a roll, almost there | On a streak. Also a pastry |
| en-20 | common | 🍓 | Berry sorry, running late | Very |
| en-21 | common | 🐌 | Shell-o! A little slow today | Hello. Shell included |
| en-22 | common | 🥔 | This couch potato just left the couch | Progress is progress |
| en-23 | common | 🍯 | Honey, I'll be there in five | Sweet talk to buy time |
| en-24 | common | 🐻 | Bear with me, nearly there | The classic. Bear agrees |

## Friend replies (random, avoiding the previous one)

| ko | en |
|---|---|
| ㅋㅋㅋ 빨리 와 | lol just hurry |
| 아 진짜 ㅋㅋ 용서함 | Fine. Forgiven. Barely. |
| 그 말장난 때문에 5분 더 기다려 줌 | That pun bought you five more minutes |
| …일단 뛰어 | ...run. |
| 도착하면 커피 사 | You're buying the coffee |
| 이건 좀 웃겼다 인정 | Okay, that one was funny |
| 한 번만 더 하면 집에 감 | One more pun and I'm leaving |

## Screens and visual design

- **Palette**
  - 배경: #fff4e6에서 #ffe1c2로 가는 그라디언트. 귤색 동그라미 6개가 느리게 떠다닙니다.
  - 휴대폰 카드: 바탕 #ffffff, radius 28 px, 그림자는 soft
  - 내 말풍선: #2b3a67, 흰 글씨, 오른쪽 정렬
  - 친구 말풍선: #f1ece4, 글씨 #2a2a2a, 왼쪽 정렬
  - 강조색: #ff7a1a (버튼)
  - 등급색: 보통 #8a8f98, 희귀 #3b82f6, 전설은 #f5b700 금색에 반짝임
- **휴대폰 카드:** 화면 중앙에 두고 max-width min(92vw, 420px)로 맞춥니다.
  - 상단 바에는 "친구 🙂" 한 줄만 둡니다. 실제 메신저 UI 요소(프로필 사진, 읽음 숫자, 노란색 테마)는 넣지 않습니다.
  - 그 아래 말풍선 영역이 있습니다.
- **이모지 릴:** 내 말풍선 왼쪽의 64 px 원 안에서 돌아갑니다. 결과가 나오면 원 테두리가 등급색으로 바뀝니다.
- **해석 카드:** 휴대폰 카드 아래에 둡니다. 등급 배지(알약 모양), 해석 문장 16 px, "NEW!" 스티커(−8° 회전, 빨강)가 들어갑니다.
- **하단 고정 바:** 버튼 3개를 같은 너비로 둡니다. 주 버튼은 '한 번 더'입니다.
- **320 px 폭:** 여백은 12 px, 말풍선 글씨는 15 px이고 줄바꿈을 허용합니다. 이모지 원은 52 px로 줄입니다.
- **넓은 화면:** 최대 480 px 너비의 중앙 칼럼으로 배치하고, 배경 동그라미는 전체 창에 띄웁니다.
- **prefers-reduced-motion:** 릴을 돌리지 않고 결과를 바로 보여 줍니다. 타이핑 효과, 파티클, 배경 동그라미 움직임은 모두 끕니다.
- **`#demo`:** ko-01을 결과 화면으로 바로 띄우고, 도감 5칸이 채워진 상태로 둡니다. QA 썸네일 전용입니다.

## Sound (기본 꺼짐)

- 릴 틱: 릴이 바뀔 때마다 20 ms, 약 1.5 kHz, gain 0.03
- 멈춤 팝: 사인파 600 Hz에서 900 Hz로 60 ms, gain 0.08
- 전설: 3음 아르페지오(C6, E6, G6), 음당 80 ms, gain 0.06
- 첫 사용자 동작 이후에만 Web Audio를 만듭니다. 음소거 설정은 저장합니다.

## Copy

- 복사 텍스트는 ko `{말풍선} {emoji}`, en `{bubble} {emoji}`입니다. 예: "미안, 이제 곶감 🟠"
- 출처 표기는 넣지 않습니다. 친구에게 그대로 보내는 문자이기 때문입니다.
- `navigator.clipboard.writeText`를 먼저 쓰고, 실패하면 숨긴 textarea와 `execCommand('copy')`로 대체합니다.
- 결과는 토스트로 1.6초 동안 보여 줍니다.
- 이미지 저장은 넣지 않습니다. 결과가 문자 한 줄이라 텍스트 복사로 충분합니다.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 곶감 핑계 뽑기 | Pun Excuse Picker |
| startSub | 늦었다면 말장난으로 시간을 벌어 보세요 | Running late? Buy time with a pun. |
| placeholderBubble | 미안, 이제… | Sorry, I'm… |
| chatName | 친구 🙂 | Friend 🙂 |
| drawBtn | 핑계 뽑기 | Draw an excuse |
| againBtn | 한 번 더 | Another one |
| copyBtn | 복사 | Copy |
| collectionBtn | 도감 | Collection |
| progress | 도감 {n}/24 | Collection {n}/24 |
| meaningLabel | 해석 | What it means |
| rarityCommon / rarityRare / rarityLegend | 보통 / 희귀 / 전설 | Common / Rare / Legendary |
| newTag | NEW! | NEW! |
| copied / copyFail | 복사했어요. 이제 보내세요 / 복사하지 못했어요. 길게 눌러 직접 복사해 주세요 | Copied. Go send it / Could not copy. Long-press to copy it yourself. |
| collectionTitle | 핑계 도감 | Excuse Collection |
| locked | 아직 못 뽑은 핑계 | Not found yet |
| complete | 🏅 핑계 장인 인증. 24개를 모두 모았어요 | 🏅 Certified Excuse Master: all 24 found |
| close | 닫기 | Close |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| foot | 핑계는 재미로만. 진짜 늦을 땐 미리 연락하기 | Puns are for fun. Text early when you're really late. |

## localStorage (try/catch, prefix `pep:`)

- `pep:seen:ko`, `pep:seen:en`: 모은 id의 JSON 배열
- `pep:sound`: "1" 또는 "0", 기본값 "0"
- `pep:count`: 총 뽑기 횟수(UI에는 보여 주지 않음)

저장값을 파싱하다 실패하거나 알 수 없는 id가 있으면 그 항목만 버리고 계속 진행합니다.

## Edge cases

- 뽑는 중에 연타하거나 키를 반복 입력해도 무시합니다. 버튼은 결과가 나온 뒤 200 ms가 지나야 다시 활성화됩니다.
- 뽑는 중에 창 크기가 바뀌면 레이아웃만 다시 계산합니다. 애니메이션은 진행 상태를 이어 갑니다.
- `document.hidden`이면 애니메이션을 멈추고, 돌아오면 delta를 50 ms로 제한합니다. 릴이 멈춰 있던 상태라면 바로 결과로 넘어갑니다.
- 도감을 모두 모은 뒤에도 뽑기는 그대로 되고, "NEW!"만 붙지 않습니다.
- localStorage가 막혀 있으면 도감은 세션 메모리로만 유지하고, 나머지는 정상 동작합니다.
- 클립보드 API가 없고 대체 방식도 실패하면 copyFail 토스트를 띄우고 말풍선 텍스트를 선택 가능한 상태로 둡니다(`user-select: text`).
- lang이 ko나 en이 아니면 `navigator.language`를 따르고, 그것도 아니면 en을 씁니다. `<html lang>`도 같은 값으로 맞춥니다.

## Must not

- 네트워크 요청은 어떤 형태로도 하지 않습니다. 파일 크기는 80 KB 이하로 유지합니다.
- 실제 메신저 앱(카카오톡 등)의 노란색 테마, 아이콘, 레이아웃, 읽음 표시를 흉내 내지 않습니다.
- 곶감 챌린지 원작자의 게시물, 이미지, 캡처를 가져오지 않습니다. 밈은 about 문장에서 말로만 언급합니다.
- 브랜드, 실존 인물, 특정 직업·지역·성별·집단을 놀리는 핑계는 넣지 않습니다. 남을 탓하거나 거짓 사고·질병·사망을 지어내는 핑계도 넣지 않습니다. 배 아픔 정도의 가벼운 수준까지만 허용합니다.
- 상사나 회사에 보내는 사과문 템플릿처럼 보이게 만들지 않습니다. 이 도구는 친구 사이 농담용입니다.
- alert, confirm, prompt, window.open, 페이지 이동은 쓰지 않습니다. 소리는 자동 재생하지 않습니다.
