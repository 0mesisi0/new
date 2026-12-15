# Idea and spec: 오늘의 맞춤법 퀴즈 / Daily Spelling Quiz

## Concepts scored

각 항목 1~5점: 첫 10초의 가치, 독창성, 한국 검색·공유 수요, HTML 파일 하나로 만들기 쉬운 정도. 만점 20. 점수는 기획자 판단이며 검색량을 실측한 값이 아니다.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **오늘의 맞춤법 퀴즈**: 보내기 직전의 문자에서 맞는 말을 고르는 하루 10문제 | **learn** | **4/3/5/5 = 17** | **선정**. 계절이 지나도 찾을 주제이고, 리서치 3번의 '매일 같은 판, 결과 공유' 형식과 맞음 |
| 쇳가루 자석 그림: 자석을 끌면 쇳가루가 흩어졌다가 무늬로 모이는 토이 | cool | 5/4/2/5 = 16 | 리서치 2·4번과 맞지만 검색 수요가 약함. 보류 |
| 이중주차 밀기: 중립 기어로 세워 둔 차를 밀어 내 차를 빼는 일일 퍼즐 | games | 4/4/3/4 = 15 | 판 생성과 풀이 검증이 필요하고 games 비중이 이미 큼. 보류 |

기존 항목과 대기 중인 기획 목록에 맞춤법을 소재로 한 것은 없다.

## Meta

- slug `daily-spelling-quiz`, category `learn`, kind `game`, aspect `9/16`, date `2026-12-16`
- tags: ko `맞춤법`, `퀴즈`, `매일`; en `spelling`, `quiz`, `daily`
- title: ko `오늘의 맞춤법 퀴즈`; en `Daily Spelling Quiz`
- desc ko: 돼요? 되요? 보내기 직전의 문자에서 맞는 말을 고르세요. 매일 새로 섞이는 10문제를 풀고 결과를 친구와 비교해 보세요.
- desc en: Its or it's? Pick the right word before the text goes out. Ten questions a day, a one-line reason for each, and a result row to share.
- howto ko: 빈칸에 들어갈 말을 두 개 중에서 고르세요(숫자키 1, 2도 돼요). 답을 고르면 이유가 한 줄로 나와요. 시간제한은 없어요. 오늘의 10문제를 마치면 연습 문제를 계속 풀 수 있어요.
- howto en: Choose which of two words fits the blank (keys 1 and 2 work too). A one-line reason follows each answer. There is no time limit. After today's ten, keep going in practice mode.
- about ko: 같은 날짜에는 누구나 같은 문제를 풀어요. 날짜는 기기 시계를 따르고, 기록은 이 기기에만 저장돼요.
- about en: Everyone gets the same questions on the same date. The date follows your device clock, and your record stays on this device. The Korean and English versions use different questions.

## Pitch

문자를 보내려는 순간 손이 멈춘다. "내일 봬요"일까, "내일 뵈요"일까?

1. 화면에 빈칸이 있는 문자 초안이 뜬다.
2. 두 단어 중 하나를 고르면 빈칸이 채워지며 말풍선이 날아간다.
3. 맞으면 초록 도장이 찍힌다. 틀리면 빨간 펜이 틀린 말을 긋고 맞는 말을 적는다.
4. 이유는 한 줄로만 설명한다.
5. 10문제 뒤에는 점수, 칭호, ⭕❌ 한 줄, 틀린 문제 모음이 나온다.

## Flow

1. **START**: 제목, 날짜, 한 줄 설명, 시작 버튼. 오늘 문제를 이미 풀었다면 오늘 점수와 [결과 보기] [연습하기]를 보여 준다.
2. **QUESTION ×10**: 진행 표시, 문자 초안, 보기 2개.
3. **FEEDBACK**: 같은 화면에서 정답과 이유를 보여 준다. 자동으로 넘어가지 않고 [다음]을 눌러야 넘어간다. 입력은 답한 뒤 180 ms 동안 무시한다.
4. **RESULT**: 점수, 칭호, ⭕❌ 줄, 연속 일수, 틀린 문제 모음, 버튼.
5. **PRACTICE**: 전체 문제에서 무작위 10개. 오늘 기록과 연속 일수에는 영향이 없고 연습 최고 점수만 저장한다.

## Daily selection

- `day` = 기기 현지 날짜의 `Date.UTC(y, m, d) / 86400000`.
- `N` = 문제 수 / 10. 한국어는 4, 영어는 3.
- `cycle = floor(day / N)`, `slot = day mod N`(음수면 N을 더함).
- 문제 목록을 `mulberry32(FNV-1a(lang + "|" + cycle))`로 섞고 `slot × 10`부터 10개를 쓴다. 한 주기 안에서는 문제가 겹치지 않는다.
- 보기의 좌우 순서는 `FNV-1a(lang + "|" + day + "|" + 문제 id)`의 홀짝으로 정한다.
- 연습은 `Math.random`을 쓴다.

## Controls

- **Pointer:** 모든 버튼을 탭하거나 클릭한다. 버튼 높이는 최소 56 px.
- **Keys on questions:** `1`/ArrowLeft는 왼쪽, `2`/ArrowRight는 오른쪽 보기.
- **Keys on feedback:** Enter, Space 또는 ArrowRight로 다음 문제.
- **Keys on the result:** C는 복사, P 또는 Enter는 연습.
- **Other keys:** 시작 화면에서 Enter로 시작. M은 소리 전환.
- 버튼에 포커스가 있을 때 Enter와 Space가 두 번 처리되지 않게 한다.

## Questions: ko (40)

`___`는 빈칸이다. 공개 전에 40문제 모두 표준국어대사전과 한글 맞춤법으로 다시 확인한다. 아래 내용은 사전과 대조하지 않은 초안이다.

| id | 문장 | 정답 | 오답 | 이유 |
|---|---|---|---|---|
| k01 | 저 이제 가도 ___? | 돼요 | 되요 | '되어요'가 줄면 '돼요'예요. |
| k02 | 준비가 ___ 알려 주세요. | 되면 | 돼면 | '되어면'이 안 되니 '되면'이에요. |
| k03 | 오늘은 점심을 ___ 먹었어요. | 안 | 않 | '아니'가 줄면 '안'이에요. |
| k04 | 별로 춥지 ___. | 않아요 | 안아요 | '-지' 뒤에는 '않다'가 와요. |
| k05 | 이게 ___ 떡이야! | 웬 | 왠 | '어찌 된'이라는 뜻은 '웬'이에요. |
| k06 | ___ 좋은 일이 생길 것 같아. | 왠지 | 웬지 | '왜인지'가 줄어 '왠지'예요. |
| k07 | 지금 바로 ___! | 갈게 | 갈께 | 소리는 [께]여도 '-ㄹ게'로 적어요. |
| k08 | 그럼 내일 ___! | 봬요 | 뵈요 | '뵈어요'가 줄면 '봬요'예요. |
| k09 | 우리 정말 ___ 만나네. | 오랜만에 | 오랫만에 | '오래간만'의 준말은 '오랜만'이에요. |
| k10 | 감기 얼른 ___! | 나아 | 낳아 | 병은 '낫다', 아기는 '낳다'예요. |
| k11 | 우리는 취향이 서로 ___. | 달라요 | 틀려요 | 같지 않으면 '다르다'예요. |
| k12 | 오늘이 ___이지? | 며칠 | 몇일 | 날짜를 물을 때도 '며칠'로 적어요. |
| k13 | 눈이 ___ 녹았네. | 금세 | 금새 | '금시에'가 줄어 '금세'예요. |
| k14 | 정말 ___ 일이야. | 어이없는 | 어의없는 | '어이가 없다'에서 온 말이에요. |
| k15 | ___는 내가 할게. | 설거지 | 설겆이 | 소리대로 '설거지'로 적어요. |
| k16 | 이번에 맡은 ___이 커. | 역할 | 역활 | '나눌 할(割)'을 써서 '역할'이에요. |
| k17 | 참 ___ 일도 다 있네. | 희한한 | 희안한 | '드물 한(罕)'을 써서 '희한'이에요. |
| k18 | 나 늦잠 잤어, ___! | 어떡해 | 어떻해 | '어떻게 해'가 줄면 '어떡해'예요. |
| k19 | 이거 ___ 열어요? | 어떻게 | 어떡해 | 뒤의 동작을 꾸밀 때는 '어떻게'예요. |
| k20 | 친구___ 하는 말이야. | 로서 | 로써 | 자격이나 입장은 '로서'예요. |
| k21 | 대화___ 풀어 보자. | 로써 | 로서 | 수단이나 방법은 '로써'예요. |
| k22 | 무엇을 먹___ 난 좋아. | 든지 | 던지 | 선택을 말할 때는 '-든지'예요. |
| k23 | 어제 어찌나 춥___ 손이 얼었어. | 던지 | 든지 | 지난 일을 떠올릴 때는 '-던지'예요. |
| k24 | 퀴즈 정답을 다 ___! | 맞혔어 | 맞췄어 | 정답은 '맞히다'를 써요. |
| k25 | 동생에게 수학을 ___. | 가르쳤어 | 가리켰어 | 지식은 '가르치다', 방향은 '가리키다'예요. |
| k26 | 비밀번호를 ___. | 잊어버렸어 | 잃어버렸어 | 기억은 '잊다', 물건은 '잃다'예요. |
| k27 | 우체국에서 편지를 ___. | 부쳤어 | 붙였어 | 물건을 보낼 때는 '부치다'예요. |
| k28 | 봉투에 우표를 ___. | 붙였어 | 부쳤어 | 떨어지지 않게 하면 '붙이다'예요. |
| k29 | 좋은 일만 있길 ___. | 바라요 | 바래요 | 소망은 '바라다', 색이 옅어지면 '바래다'예요. |
| k30 | ___가 너무 높아. | 베개 | 배게 | '베다'에 '-개'가 붙은 말이에요. |
| k31 | 저녁은 김치___ 어때? | 찌개 | 찌게 | 음식 이름은 '찌개'로 적어요. |
| k32 | 점심은 ___ 먹자. | 육개장 | 육계장 | '개장'에서 온 말이라 '육개장'이에요. |
| k33 | 손을 ___ 씻었어. | 깨끗이 | 깨끗히 | '깨끗이'처럼 ㅅ 받침 뒤에는 '-이'가 와요. |
| k34 | 하나하나 ___ 확인했어. | 일일이 | 일일히 | 끝소리가 [이]라서 '일일이'예요. |
| k35 | ___ 안 와도 괜찮아. | 굳이 | 구지 | [구지]로 소리 나도 '굳이'로 적어요. |
| k36 | 추위를 ___ 나왔어. | 무릅쓰고 | 무릎쓰고 | 견뎌 낸다는 뜻은 '무릅쓰다'예요. |
| k37 | 그건 내가 할 ___. | 거야 | 꺼야 | '것이야'를 줄인 말이라 '거야'예요. |
| k38 | 이쪽은 제 친구___. | 예요 | 에요 | 받침 없는 말 뒤에는 '예요'가 와요. |
| k39 | ___ 저녁에 전화할게. | 이따가 | 있다가 | '조금 지난 뒤에'는 '이따가'예요. |
| k40 | 첫눈 오는 날의 ___. | 설렘 | 설레임 | '설레다'의 명사형은 '설렘'이에요. |

## Questions: en (30)

미국식과 영국식에서 답이 달라지는 단어는 넣지 않는다.

| id | sentence | correct | wrong | reason |
|---|---|---|---|---|
| e01 | The cat hurt ___ paw. | its | it's | "It's" always means "it is" or "it has". |
| e02 | ___ going to snow. | It's | Its | "It is" shortens to "it's". |
| e03 | ___ late again! | You're | Your | "You are" shortens to "you're". |
| e04 | Is this ___ scarf? | your | you're | "Your" shows who owns it. |
| e05 | They forgot ___ keys. | their | there | "Their" means belonging to them. |
| e06 | ___ almost here. | They're | Their | "They are" shortens to "they're". |
| e07 | I'm taller ___ you. | than | then | Use "than" to compare. |
| e08 | Eat first, ___ call me. | then | than | "Then" is about what comes next. |
| e09 | Don't ___ your ticket. | lose | loose | "Loose" is the opposite of tight. |
| e10 | How will this ___ us? | affect | effect | "Affect" is usually the verb. |
| e11 | It had no ___ on me. | effect | affect | "Effect" is usually the noun. |
| e12 | I should ___ called. | have | of | "Should've" is short for "should have". |
| e13 | See you ___! | tomorrow | tommorow | One m, two r's. |
| e14 | I'll ___ be there. | definitely | definately | It has "finite" inside. |
| e15 | Keep them ___. | separate | seperate | There is "a rat" in "separate". |
| e16 | Did you ___ my text? | receive | recieve | After c, it is "ei" here. |
| e17 | That's so ___! | weird | wierd | "Weird" breaks the "i before e" rule. |
| e18 | Sorry, I'm ___ tired. | too | to | "Too" means "very" or "also". |
| e19 | ___ coat is this? | Whose | Who's | "Who's" means "who is" or "who has". |
| e20 | ___ coming tonight? | Who's | Whose | "Who is" shortens to "who's". |
| e21 | Please ___ my apology. | accept | except | "Except" means "but not". |
| e22 | It happened by ___. | accident | accidant | It ends in "-dent". |
| e23 | I need some ___. | advice | advise | "Advice" is the noun. |
| e24 | Take a deep ___. | breath | breathe | "Breathe" is the verb. |
| e25 | It was ___ a good idea. | probably | probaly | Say all three parts: prob-ab-ly. |
| e26 | What a nice ___! | surprise | suprise | There is an r before the p. |
| e27 | It's ___ to bring snacks. | necessary | neccessary | One c, two s's. |
| e28 | I ate ___ of cake. | a lot | alot | "A lot" is always two words. |
| e29 | We walked ___ the bakery. | past | passed | "Past" goes with another verb here. |
| e30 | I love your new ___. | calendar | calender | It ends in "-dar". |

## Title tiers

| 점수 | ko | en | emoji |
|---|---|---|---|
| 10 | 걸어 다니는 국어사전 | Walking Dictionary | 🏆 |
| 8~9 | 믿고 맡기는 빨간 펜 | Trusted Red Pen | 🖍️ |
| 5~7 | 보내기 전에 한 번 더 보는 사람 | Careful Re-Reader | 🔍 |
| 2~4 | 자동 완성과 친한 사이 | Friends with Autocorrect | 📱 |
| 0~1 | 내일이 더 기대되는 사람 | Tomorrow's Comeback | 🌱 |

## Screens and visual design

- **Palette:** 배경 #f6f1e7, 글자 #24303f, 말풍선 #dfe9f5, 주 버튼 #24303f, 정답 #2f7d5b, 오답 #c8443a, 보조 글자 #5f6873. 특정 메신저를 떠올리게 하는 노란색 말풍선은 쓰지 않는다.
- **배경:** 연한 원고지 격자를 CSS로 그린다.
- **START:** 빈칸이 깜박이는 말풍선 예시, 34 px 제목, 날짜, 시작 버튼. 오른쪽 위에 소리 버튼.
- **QUESTION:** 위에 점 10개와 "3/10", 가운데에 24 px 문장이 담긴 큰 말풍선, 아래에 보기 2개를 나란히 둔다. 보기 글자는 22 px이고 앞에 작은 숫자 1, 2를 붙인다.
- **FEEDBACK:** 정답은 말풍선이 8 px 떠오르고 "딩동" 도장이 찍힌다. 오답은 틀린 말에 빨간 줄이 그어지고 위에 정답이 나타난다. 보기 아래에 이유와 [다음]을 놓고, 나타나도 레이아웃이 밀리지 않게 자리를 미리 잡는다.
- **RESULT:** 64 px 점수, 칭호, ⭕❌ 줄, 연속 일수, 틀린 문제 모음, 아래에 고정된 버튼 줄. 틀린 문제 모음만 내부 스크롤한다.
- **작은 화면:** 320×480에서 옆 여백 16 px, 문장 20 px. 보기가 한 줄에 안 들어가면 위아래로 쌓는다.
- **넓은 화면:** 가운데 정렬, 최대 폭 480 px.
- **접근성:** 정답과 오답을 색뿐 아니라 기호와 글자로도 구분한다. 피드백 영역은 `aria-live="polite"`.
- **prefers-reduced-motion:** 이동, 흔들림, 깜박임 없이 바로 최종 상태를 보여 준다.

## Sound (off by default)

- 정답: 660 Hz와 880 Hz 사인파를 각각 90 ms, gain 0.06.
- 오답: 220 Hz 삼각파 120 ms, gain 0.05.
- Web Audio는 사용자 입력 뒤에만 시작하고 설정을 저장한다.

## Copy

- `navigator.clipboard.writeText`를 쓰고, 실패하면 숨긴 textarea와 `execCommand('copy')`로 대신한다.
- 공유 글에는 문제나 정답을 넣지 않는다.
- ko: `오늘의 맞춤법 퀴즈 {date}` / `{score}/10 {emoji} {title}` / `{marks}` / `play.mesisi.net`
- en: `Daily Spelling Quiz {date}` / `{score}/10 {emoji} {title}` / `{marks}` / `play.mesisi.net`
- 연습 결과에는 복사 버튼을 보여 주지 않는다.

## Strings

문제, 이유, 칭호, 공유 글은 위 표와 목록을 그대로 쓴다.

| key | ko | en |
|---|---|---|
| appTitle | 오늘의 맞춤법 퀴즈 | Daily Spelling Quiz |
| startSub | 보내기 전에 딱 한 번만 더. 맞는 말을 골라 보세요 | One last check before you hit send. Pick the right word. |
| sample | 내일 [  ]요! | See you [  ]! |
| startBtn | 오늘의 10문제 시작 | Start today's 10 |
| doneToday | 오늘 점수 {score}/10 | Today's score: {score}/10 |
| viewResult | 결과 보기 | View result |
| practice | 연습하기 | Practice |
| practiceTag | 연습 | Practice |
| progress | {n}/10 | {n}/10 |
| prompt | 빈칸에 맞는 말은? | Which word fits? |
| correct | 딩동! 맞았어요 | Correct! |
| wrong | 아쉬워요. 정답은 '{answer}' | Not quite. It's "{answer}". |
| next | 다음 | Next |
| toResult | 결과 보기 | See result |
| score | 10문제 중 {score}개 정답 | {score} out of 10 |
| streak | {n}일 연속 도전 중 | Day streak: {n} |
| practiceBest | 연습 최고 {score}/10 | Practice best: {score}/10 |
| reviewHead | 다시 볼 문제 | Worth another look |
| perfect | 틀린 문제가 없어요! | Nothing to review. Perfect! |
| comeBack | 내일 새로운 10문제가 나와요 | Ten more questions tomorrow |
| copy | 결과 복사 | Copy result |
| copied | 복사했어요 | Copied |
| copyFail | 복사하지 못했어요. 화면을 캡처해 주세요 | Could not copy. Please take a screenshot. |
| practiceAgain | 연습 한 판 더 | Practice again |
| home | 처음으로 | Home |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |

## localStorage (in try/catch, prefix `dsq:`)

- `dsq:today:{lang}`: `{day, answers}`. `answers`는 정답 1, 오답 0의 배열이며, 문제를 풀 때마다 저장해 이어 풀 수 있게 한다.
- `dsq:streak:{lang}`: `{last, count}`. 10문제를 마친 날에만 갱신한다. `last`가 어제면 1을 더하고, 오늘이면 그대로 두고, 그 밖에는 1로 바꾼다.
- `dsq:best:{lang}`: 연습 최고 점수
- `dsq:sound`: "1" 또는 "0", 기본값 "0"

## Edge cases

- 풀다가 닫으면 같은 날에는 다음 문제부터 이어진다. 이미 답한 문제는 바꿀 수 없다.
- 풀이 중 자정이 지나면 시작할 때의 `day`로 끝까지 진행하고 그 날짜로 저장한다.
- 저장된 값이 깨졌거나 길이가 10을 넘으면 버리고 새로 시작한다.
- localStorage가 막혀도 끝까지 풀 수 있다. 이때는 이어 풀기와 연속 일수만 동작하지 않는다.
- 크기를 바꿔도 현재 문제와 피드백 상태를 유지한다.
- 빠르게 두 번 눌러도 답은 한 번만 기록되고 문제를 건너뛰지 않는다.
- 빈칸 앞뒤의 띄어쓰기는 표에 적힌 그대로 보여 준다(k20, k21, k22, k23, k31, k38은 앞말에 붙는다).
- `location.hash === '#demo'`면 3번째 문제의 정답 피드백 화면을 저장 없이 보여 준다. QA 썸네일 전용이다.
- 자체 검사: 시작할 때 `console.assert`로 문제 수가 10의 배수인지, id가 겹치지 않는지, 한 주기의 문제가 서로 겹치지 않는지 확인한다.

## Must not

- 네트워크 요청, 외부 글꼴, 래스터 이미지를 쓰지 않는다.
- 실제 메신저의 이름, 색, 말풍선 모양, 읽음 표시를 흉내 내지 않는다.
- 국립국어원이나 공인 시험과 관련이 있는 것처럼 쓰지 않는다. 급수나 IQ 같은 평가도 하지 않는다.
- 틀린 사람을 놀리지 않는다. 학력, 나이, 지역, 사투리, 외국인을 농담거리로 삼지 않는다.
- 둘 다 표준어로 인정되거나 문맥에 따라 둘 다 맞는 문제는 넣지 않는다. 확인 중에 그런 문제가 나오면 교체해 한국어 40개, 영어 30개를 유지한다.
- 시간제한이나 연속 일수가 끊겼다는 압박 문구를 넣지 않는다.
- alert, confirm, prompt, window.open, 페이지 이동, 소리 자동 재생을 쓰지 않는다.
