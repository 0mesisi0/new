# Idea and spec: 신조어 줄임말 퀴즈 · 나의 줄임말 나이 / Korean Slang Quiz: What's Your Slang Age?

## 후보 콘셉트 점수

점수 기준은 첫 10초 재미, 독창성, 한국 검색·공유 수요, 단일 HTML 구현 난이도이며 각 1–5점, 만점 20점이다.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 연말정산 막판 체크리스트 (의료비·월세·기부금 등 체크) | tools | 3/2/4/4 = 13 | 대기 중인 `medical-expense-tax-credit-2026`, `monthly-rent-tax-credit-2026`, `hometown-donation-tax-credit-2026` 및 기존 카드·연금 계산기와 주제가 겹친다. 보류한다. |
| 2026 마지막 일력 뜯기 (12월 한 장씩 찢으며 남은 날 세기) | cool | 4/4/3/5 = 16 | 손맛은 좋다. 다만 `new-year-countdown-clock`과 "남은 날" 주제가 가깝다. 12월 중순 이후로 미룬다. |
| **신조어 줄임말 퀴즈 · 나의 줄임말 나이** | **learn** | **5/3/5/5 = 18** | **선택한다.** "신조어 테스트", "줄임말 퀴즈"는 연말 결산철마다 공유되는 검색어다. 결과는 "줄임말 나이 N세"라는 숫자 하나로 나와서 단톡방에 올리기 좋다. 기존 항목이나 대기 스펙 중 말·줄임말을 다룬 것은 없다. |

리서치 #9(신조어 테스트)와 Directions의 learn 안을 바탕으로 한다. 다만 "2026 신조어 순위"는 근거가 얇아서 특정 연도 트렌드라고 주장하지 않는다. 대신 시대별로 오래 쓰여 뜻이 분명한 줄임말 24개를 고른다.

## Meta

- slug `slang-age-quiz`, category `learn`, kind `game`, aspect `9/16`, date `2026-12-01`
- tags: ko `신조어`, `줄임말 퀴즈`; en `korean-slang`, `quiz`
- title: ko `신조어 줄임말 퀴즈 · 나의 줄임말 나이`; en `Korean Slang Quiz: What's Your Slang Age?`
- desc ko: 버카충부터 스불재까지, 줄임말 10개의 뜻을 맞혀 보세요. 맞힌 시대에 따라 나의 '줄임말 나이'가 나와요. 단톡방에 결과를 올려 누가 제일 젊은지 겨뤄 보세요.
- desc en: Guess what 10 Korean slang abbreviations mean, from old-school classics to today's chat lingo, and get your "slang age". Compare with friends.
- howto ko: 화면에 나온 줄임말의 뜻을 보기 4개 중에서 고르세요(숫자키 1~4도 돼요). 답을 고르면 정답과 풀이가 나오고, '다음'(Enter)을 누르면 넘어가요. 10문제가 끝나면 줄임말 나이와 칭호가 나와요.
- howto en: Pick the meaning of each abbreviation from 4 options (keys 1-4 work too). The answer and its full form appear, then tap Next (Enter). After 10 questions you get your slang age and a title.
- about ko: 줄임말 나이는 재미로 계산한 값이며 실제 나이와는 상관없어요. 시대 구분은 대략적인 것이에요. 문제는 매번 섞여서 나와요.
- about en: Slang age is just for fun and has nothing to do with your real age. Era labels are rough. Questions are shuffled every round.

## Pitch

밝은 단톡방 분위기의 화면이다. 줄임말이 커다란 말풍선에 떠 있고, 사용자는 보기 4개 중 뜻을 고른다.

1. 시작 화면에서 탭 한 번으로 바로 1번 문제가 나온다.
2. 맞히면 초록색 팝과 함께 "띵" 소리가 난다. 틀리면 말풍선이 흔들리고 정답이 초록색으로 표시된다. 두 경우 모두 풀이(원래 문장)가 한 줄 나온다.
3. 10문제가 끝나면 "나의 줄임말 나이 23세"가 카운트업 애니메이션으로 찍히고 칭호가 붙는다.
4. 결과 화면에서 [결과 복사]와 [다시 하기]를 누를 수 있다. 아래의 오답 노트에서 10개 단어의 풀이를 다시 볼 수 있다.

## Flow

1. **START**
   - 💬 아이콘, 제목, 부제 "줄임말 10개, 몇 개나 알까?"를 보여 준다.
   - 큰 "퀴즈 시작" 버튼과 최고 기록("최연소 기록: 19세")을 보여 준다. 기록이 없으면 최고 기록 줄은 숨긴다.
   - 우상단에 음소거 토글을 둔다.
2. **QUESTION ×10**
   - 상단에 진행 점 10개와 "3/10"을 표시한다.
   - 가운데 말풍선에 줄임말을 표시한다. ko는 48px 굵게, en은 Hangul 48px 아래에 romanization 16px 회색으로 쓴다.
   - 그 아래에 보기 4개를 둔다. 각 보기는 최소 56px 높이이고 앞에 숫자 배지를 붙인다.
   - 선택하면 즉시 채점한다. 이후 보기는 잠긴다.
     - 정답이면 선택한 보기가 초록색으로 바뀌고 scale 1→1.06→1 (180ms) 애니메이션을 한다. 이모지 파티클 ✨ 6개가 튄다.
     - 오답이면 선택한 보기가 빨간색으로, 정답 보기는 초록색으로 바뀌고 말풍선이 6px 좌우로 흔들린다 (200ms).
   - 풀이 카드가 아래에서 슬라이드업한다. 내용은 "갑분싸 = 갑자기 분위기 싸해짐" 형식이다.
   - 같은 카드 안의 "다음" 버튼(Enter/Space)으로 넘어간다. 마지막 문제의 버튼 문구는 "결과 보기"다.
   - 채점 후 250ms 동안은 입력을 무시한다. 연타로 문제가 넘어가는 것을 막기 위해서다.
3. **RESULT**
   - "나의 줄임말 나이"를 표시하고, 숫자를 52에서 결과값까지 0.9초 동안 카운트다운한다. 마지막에 스탬프처럼 scale 1.8→1로 찍힌다.
   - 그 밑에 칭호와 이모지, "10문제 중 7개 정답"을 표시한다. 시대별 막대 3개(옛날·중간·요즘)는 맞힌 수 / 출제 수로 그린다.
   - 새 최연소 기록이면 "🎉 최연소 기록 갱신!" 배지를 붙인다.
   - 오답 노트는 10개 단어를 ✓/✗와 함께 보여 준다. 각 항목은 "단어 — 풀이" 한 줄이고, 이 영역만 내부 스크롤한다.
   - 하단 고정 바에 [결과 복사] [다시 하기]를 둔다.

## Controls

- **Pointer:** 모든 것은 탭/클릭으로 조작한다. 결과 화면의 오답 노트는 드래그나 휠로 스크롤한다.
- **QUESTION 키:** 1–4는 보기를 선택한다. ArrowUp/ArrowDown은 하이라이트를 이동하고 Enter로 선택한다. 채점 후에는 Enter/Space가 다음으로 넘어간다.
- **START 키:** Enter/Space로 시작한다.
- **RESULT 키:** C는 복사, R 또는 Enter는 다시 하기다.
- **공통 키:** M으로 소리를 토글한다.
- 게임 키에는 모두 `preventDefault`를 건다. 루트 요소는 `touch-action: manipulation`, 오답 노트는 `touch-action: pan-y`로 둔다.

## 문제 풀

- 24개 단어를 시대별 8개씩 둔다. 한 판에 옛날 3개, 중간 3개, 요즘 4개를 뽑아 순서를 섞는다.
- 보기는 정답 1개, 해당 단어 전용 오답 2개, 다른 단어의 정답 뜻 1개(같은 판에 출제되지 않은 단어에서 랜덤)로 구성하고 섞는다.
- 랜덤은 `Math.random`을 쓴다. 매 판 다르다.
- 오답 문구는 일부러 엉뚱하게 만들어 웃기게 한다.

### 옛날 (classic, 대략 ~2014)

| word | rom | 정답 ko (풀이) | 정답 en | 오답1 ko / en | 오답2 ko / en |
|---|---|---|---|---|---|
| 버카충 | beo-ka-chung | 버스카드 충전 | Topping up a bus card | 버스 카메라 충전기 / A bus camera charger | 버터 카라멜 충전 / A butter caramel refill |
| 생파 | saeng-pa | 생일 파티 | Birthday party | 생선 파는 가게 / A fish shop | 생활 파이팅 / "Fighting, daily life!" |
| 지못미 | ji-mot-mi | 지켜주지 못해 미안해 | Sorry I couldn't protect you | 지금 못 가서 미안 / Sorry I can't come now | 지하철 못 탄 미아 / A kid who missed the subway |
| 엄친아 | eom-chin-a | 엄마 친구 아들 (뭐든 잘하는 비교 대상) | Mom's friend's son, the perfect kid you're compared to | 엄청 친한 아이 / A super close kid | 엄지 척 친구 아바타 / A thumbs-up friend avatar |
| 안습 | an-seup | 안구에 습기 차는 (눈물 날 만큼 안타까운) | So sad it makes your eyes wet | 안경 습격 사건 / The glasses ambush | 안 고쳐지는 습관 / A habit you can't fix |
| 솔까말 | sol-kka-mal | 솔직히 까놓고 말해서 | To be brutally honest | 솔방울 까는 말 / Words for cracking pinecones | 솔로가 까먹은 말 / Words a single person forgot |
| 금사빠 | geum-sa-ppa | 금방 사랑에 빠지는 사람 | Someone who falls in love way too fast | 금요일에 사라지는 빠른 퇴근 / The Friday vanishing clock-out | 금붕어 사료 빠짐 / Out of goldfish food |
| 버정 | beo-jeong | 버스 정류장 | Bus stop | 버블 정리 / Tidying bubbles | 버터 정식 / A butter set meal |

### 중간 (mid, 대략 2015~2019)

| word | rom | 정답 ko | 정답 en | 오답1 ko / en | 오답2 ko / en |
|---|---|---|---|---|---|
| 갑분싸 | gap-bun-ssa | 갑자기 분위기 싸해짐 | The mood suddenly goes cold | 갑자기 분식이 싸짐 / Street snacks suddenly got cheap | 갑옷 분해 싸움 / An armor-dismantling fight |
| 소확행 | so-hwak-haeng | 소소하지만 확실한 행복 | Small but certain happiness | 소고기 확실히 행사 중 / Beef is definitely on sale | 소리 확인 행동 / A sound-check routine |
| 워라밸 | wo-ra-bael | 일과 삶의 균형 (워크 라이프 밸런스) | Work-life balance | 워터파크 라면 밸런스 / Water-park ramen balance | 월요일 라디오 밸브 / The Monday radio valve |
| 혼코노 | hon-ko-no | 혼자 코인노래방 가기 | Going to coin karaoke alone | 혼자 코코아 노점 / A solo cocoa stall | 혼날 때 코로 노래 / Humming through your nose while scolded |
| 핑프 | ping-peu | 핑거 프린세스·프린스 (검색 안 하고 물어보는 사람) | Someone who asks instead of searching it themselves | 핑크 프로필 / A pink profile picture | 핑퐁 프로 선수 / A pro ping-pong player |
| 할많하않 | hal-man-ha-an | 할 말은 많지만 하지 않겠다 | I have a lot to say, but I won't | 할인 많은 하루 / A day full of discounts | 할 일 많아 하품만 / Too much to do, just yawning |
| 케바케 | ke-ba-ke | 케이스 바이 케이스 (경우에 따라 다름) | Case by case | 케이크 바꿔 케이크 / Swap the cake for cake | 케첩 바른 케밥 / A kebab with ketchup |
| 롬곡옾눞 | rom-gok-op-nup | '폭풍눈물'을 뒤집어 쓴 말 (펑펑 울다) | "Storm of tears" written upside down: sobbing | 외계어 아침 인사 / An alien good-morning | 로봇 곡 오픈 놀이 / A robot song launch party |

### 요즘 (recent, 대략 2020~)

| word | rom | 정답 ko | 정답 en | 오답1 ko / en | 오답2 ko / en |
|---|---|---|---|---|---|
| 갓생 | gat-saeng | 부지런하고 모범적으로 사는 삶 | A super productive, disciplined life | 갓 잡은 생선 / A freshly caught fish | 갓 구운 생크림빵 / A fresh cream bun |
| 오운완 | o-un-wan | 오늘 운동 완료 | Today's workout: done | 오늘 운세 완벽 / Today's fortune: perfect | 오징어 운반 완료 / Squid delivery complete |
| 킹받네 | king-ban-ne | 엄청 열받네 (킹 + 열받네) | This is SO annoying | 왕관을 받았네 / I got a crown | 킹크랩을 받았네 / I got a king crab |
| 스불재 | seu-bul-jae | 스스로 불러온 재앙 | A disaster I brought on myself | 스키장 불꽃 재미 / Ski-resort fireworks fun | 스티커 불량 재고 / Defective sticker stock |
| 점메추 | jeom-me-chu | 점심 메뉴 추천 (해 줘) | Recommend me a lunch menu | 점수 메기기 추가 / Extra scoring round | 점 메이크업 추천 / Beauty-mark makeup tips |
| 캘박 | kael-bak | 캘린더에 박제 (일정 확정) | Locked into the calendar | 캘리그라피 박물관 / A calligraphy museum | 캘리포니아 박하사탕 / California mint candy |
| 중꺾마 | jung-kkeok-ma | 중요한 건 꺾이지 않는 마음 | What matters is a spirit that won't break | 중국집 꺾기 마감 / Noodle-shop closing time | 중간에 꺾은 마늘 / Garlic snapped in half |
| 군싹 | gun-ssak | 군침이 싹 도네 | That makes my mouth water | 군고구마 새싹 / A roast sweet-potato sprout | 군것질 싹쓸이 / Snack sweep-out |

## 점수 → 줄임말 나이

- R = 요즘 정답 수(0–4), M = 중간 정답 수(0–3), C = 옛날 정답 수(0–3)
- `age = 52 − 7×R − 3×M` 이고 범위는 15–52세다. 옛날 단어를 맞혔다고 나이가 오르거나 내리지는 않는다. 옛날 단어는 C로 배지만 바뀐다.
- 10/10이면 숫자 대신 "측정 불가"를 표시하고 숨은 칭호를 준다. 최고 기록은 15로 저장한다.

| 조건 | ko 칭호 | en title | emoji |
|---|---|---|---|
| 10/10 | 줄임말 사전 그 자체 | A Walking Slang Dictionary | 📖 |
| age ≤ 19 | 요즘 말 원어민 | Native Speaker of Now | 🛹 |
| age ≤ 27 | 단톡방 에이스 | Group Chat Ace | 💬 |
| age ≤ 36 | 눈치로 해석하는 사람 | Master of Context Clues | 🕵️ |
| age ≤ 45 | 번역기가 살짝 필요한 사람 | Could Use a Little Translator | 📡 |
| age > 45 | 줄임말? 그게 뭔데? | Abbreviations? Never Heard of 'Em | 🐢 |

추가 배지는 하나만 붙인다:

- C = 3이고 R ≤ 1이면 "옛날 줄임말 장인 / Old-School Slang Master" 🎞️
- C = 0이고 R = 4이면 "과거는 묻지 마 / Don't Ask About the Past" 🚀

## Visual design

- **팔레트:**
  - 배경은 #fef6e4에서 #f3d2c1로 가는 세로 그라디언트
  - 말풍선은 흰색, 테두리 #172c66 3px, 그림자 4px 4px 0 #172c66 (단톡방 스티커 느낌)
  - 텍스트 #172c66, 정답 #2cb67d, 오답 #ef4565, 포인트 #f582ae
- **글꼴:** system-ui. 줄임말은 굵게 48px로 쓰고, 320px 폭에서는 `clamp(36px, 12vw, 56px)`를 쓴다. 롬곡옾눞처럼 긴 단어도 한 줄에 들어가야 한다.
- **배경 장식:** 은은한 말풍선 이모지(💬🗨️) 8개를 CSS로 천천히 떠다니게 한다. `prefers-reduced-motion`이면 정지한다.
- **RESULT:** 나이 숫자는 96px 굵게 쓴다. 칭호 박스는 말풍선 스타일에 −3° 회전을 준다.
- **넓은 화면:** 최대 480px 중앙 컬럼으로 표시한다. 페이지 자체는 절대 스크롤하지 않는다. `100dvh`를 쓰고 `resize`에 다시 배치한다.
- **prefers-reduced-motion:** 흔들림, 파티클, 카운트다운을 생략하고 결과를 즉시 표시한다.

## Sound (기본 꺼짐)

- 정답: 880Hz에서 1320Hz로 이어지는 사인 2음, 각 70ms, gain 0.08
- 오답: 180Hz 삼각파 120ms, gain 0.06
- 결과 스탬프: 90Hz 사인 80ms 감쇠, gain 0.12
- 첫 사용자 제스처 후에만 AudioContext를 만든다. 음소거 설정은 저장한다.

## 공유 텍스트 (결과 복사)

- `navigator.clipboard.writeText`를 쓰고, 실패하면 숨긴 textarea와 `execCommand('copy')`로 대체한다. 성공/실패 모두 토스트로 알린다.
- ko: `💬 나의 줄임말 나이: {age}세 ({title}) / 10문제 중 {score}개 정답 / 옛날 {C}/3 · 중간 {M}/3 · 요즘 {R}/4 / play.mesisi.net`
- en: `💬 My Korean slang age: {age} ({title}) / {score}/10 correct / Classic {C}/3 · Mid {M}/3 · Recent {R}/4 / play.mesisi.net`
- 10/10이면 `{age}세` 자리에 `측정 불가` / `off the charts`를 넣는다.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 신조어 줄임말 퀴즈 | Korean Slang Quiz |
| startSub | 줄임말 10개, 몇 개나 알까? | 10 abbreviations. How many do you know? |
| startBtn | 퀴즈 시작 | Start quiz |
| tapHint | 탭하거나 Enter를 누르세요 | Tap or press Enter |
| bestLabel | 최연소 기록: {age}세 | Youngest so far: {age} |
| progress | {n}/10 | {n}/10 |
| askKo / askEn | 이 줄임말의 뜻은? | What does this mean? |
| correct | 정답! | Correct! |
| wrong | 아쉬워요 | Not quite |
| fullForm | {word} = {meaning} | {word} = {meaning} |
| next | 다음 | Next |
| seeResult | 결과 보기 | See result |
| resultHead | 나의 줄임말 나이 | My slang age |
| ageUnit | {age}세 | {age} |
| ageMax | 측정 불가 | Off the charts |
| scoreLine | 10문제 중 {score}개 정답 | {score} of 10 correct |
| eraClassic / eraMid / eraRecent | 옛날 / 중간 / 요즘 | Classic / Mid / Recent |
| newBest | 🎉 최연소 기록 갱신! | 🎉 New youngest record! |
| reviewHead | 오답 노트 | Review |
| copy / again | 결과 복사 / 다시 하기 | Copy result / Play again |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| foot | 줄임말 나이는 재미로 계산한 값이에요 | Slang age is just for fun |

en 모드에서는 문제의 줄임말을 Hangul 그대로 쓰고 아래에 `rom`을 표시한다. 보기와 풀이는 영어로 나온다. 오답 노트의 형식은 `{word} ({rom}) — {en meaning}`이다.

## localStorage (try/catch, prefix `sgq:`)

- `sgq:best`: 최연소 나이 정수. 10/10은 15로 저장한다.
- `sgq:sound`: "1" 또는 "0", 기본값 "0"
- `sgq:plays`: 플레이 횟수. UI에는 표시하지 않는다.

개별 답안은 저장하지 않는다.

## Edge cases

- **다시 하기:** 문제, 답, 점수, 애니메이션 타이머를 전부 초기화하고 새로 뽑는다. 소리 설정은 유지한다.
- **오답 출처:** "다른 단어의 정답" 오답은 이번 판에 출제된 단어에서는 뽑지 않는다. 다른 문제를 미리 스포일러하지 않기 위해서다. 같은 문구가 겹치면 다시 뽑는다.
- **연타:** 채점 직후 250ms, 카운트다운 중에는 입력을 무시한다. 카운트다운 중 Enter를 누르면 즉시 최종값으로 건너뛴다.
- **리사이즈:** 진행 중 리사이즈해도 상태를 유지하고 레이아웃만 재계산한다.
- **화면 숨김:** `document.hidden`이면 배경 애니메이션과 카운트다운을 멈춘다.
- **저장소 차단:** localStorage가 막혀도 모두 동작하고, 최고 기록 줄만 숨긴다.
- **언어 판별:** `?lang`이 없으면 `navigator.language`가 `ko`로 시작할 때 ko, 아니면 en을 쓴다. `<html lang>`을 맞춘다.
- **QA 썸네일:** `location.hash === '#demo'`이면 고정 10문제(옛날 3·중간 3·요즘 4)로 R=3, M=2, C=2 결과(age 25, "단톡방 에이스")를 바로 표시한다.

## Must not

- 네트워크를 쓰지 않는다. 외부 폰트·스크립트도 금지한다. 150KB 이하를 유지한다.
- "2026 신조어 순위", "트렌드어워드" 같은 특정 연도 트렌드나 외부 조사를 사칭하지 않는다. 시대 구분은 "대략"으로만 표기한다.
- 실존 인물·방송·연예인·게임에서 나온 유행어(인물 이름이 붙은 사고법, 개그맨 유행어 등)와 상표, 브랜드명을 쓰지 않는다.
- 욕설에서 온 접두어(존-, 쌉- 등), 비하·혐오 표현, 특정 성별·지역·세대를 조롱하는 말은 쓰지 않는다. 칭호의 유머는 자기 자신을 향한다.
- 줄임말 나이를 실제 나이·능력 판정처럼 말하지 않는다.
- 기존 테스트 사이트나 메신저 앱의 UI를 흉내 내지 않는다. 특정 메신저의 색이나 말풍선 모양을 따라 하지 않는다.
- alert, confirm, prompt, window.open, 페이지 이동을 쓰지 않는다. 소리를 자동 재생하지 않는다.
