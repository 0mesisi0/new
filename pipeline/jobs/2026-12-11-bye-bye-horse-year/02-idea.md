# Idea and spec: 잘 가, 병오년 말 / Bye-Bye, Year of the Horse

## 후보 비교

점수는 1–5점이며 항목은 순서대로 첫 10초 재미, 독창성, 한국 검색·공유 수요, HTML 한 파일 구현 난이도입니다. 만점은 20점입니다.

| 후보 | 카테고리 | 점수 | 판단 |
|---|---|---|---|
| 내 2026을 한 단어로: 사전풍 신조어 카드 뽑기 | fortune | 4/4/4/5 = 17 | 보류. 연말 결산이라는 소재가 `year-end-receipt`와 겹치고, 결과 카드 구조도 비슷함 |
| 겨울 소품으로 눈사람 두드리기 샌드박스 | games | 5/2/3/4 = 14 | 탈락. 연구 #1 밈을 거의 그대로 옮긴 꼴이고, `page-smash`·`squishy-squeeze`와 느낌이 겹침 |
| **잘 가, 병오년 말: 말이 원하는 곳을 쓰다듬는 60초 힐링 게임** | **cool** | **5/4/4/4 = 17** | **선택**. 화제였던 말 쓰다듬기 게임(연구 #2)을 연말 배웅이라는 소재로 바꿈. 2026 병오년(붉은 말의 해)이 끝나 가는 시기라 지금만 통하는 소재이고, 기존·대기 목록에 말을 다룬 아이템이 없음. 마지막에 2027 정미년 양에게 바통을 넘겨 `sheep-roundup-2027`과도 자연스럽게 이어짐 |

## Meta

- slug `bye-bye-horse-year`, category `cool`, kind `game`, aspect `9/16`, date `2026-12-11`
- tags: ko `병오년`, `말 쓰다듬기`, `힐링게임`; en `year-of-the-horse`, `pet-the-horse`, `cozy-game`
- title: ko `잘 가, 병오년 말 · 말 쓰다듬기 게임`; en `Bye-Bye, Year of the Horse`
- desc ko: 2026 병오년을 함께 달려 준 붉은 조랑말에게 작별 인사를 해요. 말이 원하는 곳(코, 귀, 갈기, 볼)을 60초 동안 살살 쓰다듬어 정을 모으세요.
- desc en: Say goodbye to the little red pony that carried you through 2026. Rub the nose, ears, mane or cheek it asks for and collect as much love as you can in 60 seconds.
- howto ko: 말 머리 위 말풍선에 원하는 부위가 떠요. 그 부위를 손가락이나 마우스로 문지르세요. 너무 빨리 문지르면 말이 '푸르릉' 하고 싫어해요. 키보드는 방향키로 부위를 고르고 스페이스바를 누르고 있으면 쓰다듬어요.
- howto en: A bubble above the pony shows the spot it wants. Rub that spot with your finger or mouse, but not too fast or it snorts. On a keyboard, pick a spot with the arrow keys and hold Space to rub.
- about ko: 2026년은 병오년, 붉은 말의 해였어요. 2027년은 정미년, 양의 해예요. 말과 양은 이 게임을 위해 직접 그린 캐릭터예요.
- about en: 2026 was Byeong-o, the year of the red horse. 2027 is Jeongmi, the year of the sheep. Both animals are original drawings made for this game.

## Pitch

눈이 살짝 내리는 겨울 마구간 앞, 목도리를 두른 통통하고 둥근 붉은 조랑말 머리가 화면 중앙을 크게 채웁니다.

1. 말 머리 위 말풍선에 "코", "왼쪽 귀" 같은 원하는 부위가 아이콘으로 뜹니다.
2. 그 부위를 적당한 속도로 문지르면 하트가 퐁퐁 튀고, 말이 눈을 가늘게 뜨며 만족해합니다.
3. 60초 동안 정(점수)을 모읍니다. 원하는 걸 연달아 맞히면 콤보가 쌓입니다.
4. 시간이 끝나면 말이 고개를 끄덕이고 오른쪽으로 걸어 나가며, 왼쪽에서 2027 아기 양이 고개를 내밉니다. 결과 화면에는 정 점수, 칭호, 말이 남긴 작별 한마디가 나옵니다.

실패가 거의 없는 느긋한 게임입니다. 핵심은 쓰다듬는 손맛과 귀여운 반응입니다.

## Flow

1. **START**
   - 제목, 한 줄 설명, 조랑말이 숨 쉬듯 살짝 위아래로 움직이는 대기 애니메이션을 보여 줍니다.
   - 큰 버튼 "쓰다듬으러 가기"와 최고 점수 "최고 정 {best}"를 표시합니다.
   - 오른쪽 위에 음소거 토글을 둡니다.
   - Enter, Space, 화면 탭 중 하나로 시작합니다.
2. **PLAY (60초)**
   - 위쪽 HUD에는 남은 시간 바, 정 점수, 콤보 "x{n}"을 표시합니다.
   - 말 머리 위 말풍선에 원하는 부위 아이콘(작은 말 머리 실루엣에서 해당 부위만 색칠)과 글자 라벨을 표시합니다.
   - 요청 하나의 제한 시간은 6초이며, 말풍선 테두리가 시계 방향으로 줄어듭니다.
   - 요청을 채우면 하트가 터지고 "히힝♪" 소리가 납니다. 다음 요청은 0.4초 뒤에 나옵니다.
   - 요청 시간이 지나면 말이 귀를 접고 "흥" 하며 1초 동안 시무룩해집니다. 콤보는 0이 되고, 1초 뒤 새 요청이 나옵니다.
   - 처음 3초 동안은 "말풍선에 뜬 곳을 문질러 주세요" 안내가 화면 아래에 깜빡입니다.
3. **FAREWELL (약 3초, 입력 무시)**
   - 말이 고개를 두 번 끄덕이고 오른쪽으로 종종걸음으로 퇴장합니다(발굽 소리).
   - 동시에 왼쪽 아래에서 아기 양이 "메에" 하며 고개를 내밉니다.
   - 위쪽에 "2026 → 2027 바통 터치!"가 떠오릅니다.
4. **RESULT**
   - 카드에 큰 숫자로 정 점수, NEW BEST 배지(해당 시에만), 칭호(이모지+이름), 말의 작별 한마디, 통계 한 줄을 보여 줍니다.
   - 통계 형식은 "들어준 부탁 {n}개 · 최고 콤보 {c}"입니다.
   - 버튼은 [다시 쓰다듬기](크고 주황색), [텍스트 복사] 두 개입니다.
   - 아기 양은 화면 한쪽에 남아 가끔 눈을 깜빡입니다.

## 쓰다듬기 판정

- **부위 6개:** 코, 이마, 왼쪽 귀, 오른쪽 귀, 갈기, 볼. 각 부위는 말 SVG 좌표계 안의 타원 히트박스입니다. 귀는 작으므로 히트박스를 그림보다 20% 크게 잡습니다.
- **속도 측정:** 포인터가 눌린 상태로 움직일 때마다 이동 거리와 dt로 속도 v를 구합니다. 단위는 말 SVG 기준 논리 px/s이며, 화면 크기와 관계없이 같은 감도가 나오도록 화면 px를 논리 px로 환산합니다.
  - v < 40: 진행 없음(꾹 누르고 있기만 한 상태).
  - 40 ≤ v ≤ 900: "좋은 쓰다듬기". 요청 부위라면 진행도에 dt를 더합니다.
  - v > 900: "너무 빨라요". 진행도에서 dt×0.5를 빼고(최소 0), 0.6초 쿨다운을 두고 콧김 파티클과 "푸르릉"을 냅니다.
- **요청 충족:** 요청 부위에서 좋은 쓰다듬기를 누적 1.2초 하면 충족됩니다. 진행 정도는 말풍선 안 작은 하트 게이지로 보여 줍니다.
- **다른 부위:** 문지르면 말이 그쪽을 살짝 쳐다보고 작은 하트 1개가 나오지만 점수는 없습니다. 벌점도 없습니다.
- **점수:** 충족 1회당 10 + min(combo, 5) × 2점입니다. combo는 충족 직후 1 증가합니다.
- **요청 순서:** 시드 PRNG로 뽑되 직전과 같은 부위는 나오지 않게 합니다.
- **난이도:** 20초 이후 요청 제한 시간을 5초, 40초 이후 4초로 줄입니다.
- **키보드:** 방향키로 부위 포커스를 이동합니다. 6개를 시계 방향으로 배열한 순서를 쓰고, 포커스 링은 점선 원입니다. Space를 누르고 있으면 해당 부위에 v=300으로 문지르는 것과 같게 처리합니다. Enter도 Space와 같습니다.

## 칭호 (점수 기준)

| 정 점수 | ko | en | emoji |
|---|---|---|---|
| < 100 | 말 구경꾼 | Horse Watcher | 👀 |
| < 200 | 당근 한 개 친구 | One-Carrot Friend | 🥕 |
| < 300 | 갈기 빗질 장인 | Mane Brushing Pro | 🪮 |
| < 400 | 말이 따르는 사람 | The Horse Follows You | 🐴 |
| ≥ 400 | 병오년 최고의 마부 | Best Groom of 2026 | 🏆 |

숨은 칭호: 한 판 동안 "푸르릉"이 한 번도 나오지 않고 점수가 200 이상이면 "섬세한 손길 / The Gentle Touch" 🤍를 줍니다.

## 작별 한마디 (결과 시 무작위 1개)

| ko | en |
|---|---|
| 올해 같이 달려 줘서 고마웠어. 내년엔 천천히 걸어도 돼. | Thanks for running with me this year. Next year, it's okay to walk. |
| 내 갈기 감촉, 잊지 마. 2027년엔 양털이 기다려. | Remember my mane. Wool is waiting for you in 2027. |
| 바쁘게 뛰었던 날들은 내가 다 싣고 갈게. | I'll carry all your rushed days away with me. |
| 귀 뒤를 긁어 준 사람은 네가 처음이야. | You're the first one who scratched behind my ears. |
| 새해엔 당근처럼 달달한 일만 있길. | May your new year be sweet as a carrot. |
| 히힝! 마지막까지 따뜻한 손이었어. | Neigh! Your hands stayed warm till the end. |

PRNG는 mulberry32를 쓰고, 시드는 `Date.now()`입니다. 게임 시작 시 한 번 정합니다. 요청 순서와 작별 한마디는 이 시드에서 순서대로 뽑습니다.

## Controls

- **포인터(터치·마우스):** 말 위에서 누른 채 문지릅니다. 버튼은 탭이나 클릭으로 누릅니다. 플레이 영역은 `touch-action:none`이며, pointerdown/move에서 `preventDefault`를 호출합니다. 멀티터치는 가장 먼저 닿은 포인터 하나만 씁니다.
- **키:**
  - START: Enter 또는 Space로 시작합니다.
  - PLAY: 방향키로 부위를 고르고, Space나 Enter를 누르고 있으면 쓰다듬습니다.
  - RESULT: R 또는 Enter로 다시 시작하고, C로 텍스트를 복사합니다.
  - 공통: M으로 소리를 켜고 끕니다.
  - 게임에 쓰는 키는 모두 `preventDefault`합니다.
- **커서:** 말 위에서는 CSS로 그린 손 모양 대신 `cursor: grab`을 쓰고, 누르는 동안 `grabbing`으로 바꿉니다.
- **탭 영역:** 모든 버튼은 최소 48px 높이입니다.

## 화면별 디자인

- **팔레트:**
  - 밤하늘 배경: #1f2a44에서 #33415f로 가는 그라디언트
  - 마구간 나무: #8a5a3b
  - 눈: 흰색, 알파 0.7
  - 말 몸: #c8553d(붉은 갈색). 주둥이 #f2c6a0, 갈기 #5a2a1e
  - 목도리: #f4b942와 #e9ecef 줄무늬
  - 하트: #ff6b8a, 버튼: #ff8a3d, 텍스트: #fdf6ec
- **말:**
  - 인라인 SVG 한 개로, 화면 높이의 약 55%를 차지합니다.
  - 귀, 눈, 갈기, 콧구멍은 각각 `<g>`로 묶어 CSS transform으로 움직입니다.
  - 상태는 idle, happy, sulky, snort 네 가지입니다.
    - idle: 2.5초 주기로 숨쉬기(scaleY 1→1.015)를 하고, 4~7초 간격으로 눈을 깜빡입니다.
    - happy: 눈을 ^^ 곡선으로 바꾸고, 볼에 홍조를 넣고, 귀를 뒤로 살짝 젖힙니다.
    - sulky: 귀를 접고 눈썹을 내립니다.
    - snort: 콧구멍에서 흰 김 파티클이 나오고 머리가 3px 흔들립니다.
  - 쓰다듬는 동안 해당 부위가 포인터 방향으로 2~4px 끌려오고, 말이 눈을 반쯤 감습니다.
- **아기 양(2027):** 흰 구름 모양 털과 회색 얼굴의 원형 SVG입니다. FAREWELL과 RESULT에만 나옵니다.
- **눈:** 배경 canvas에 파티클 약 50개를 사인 드리프트로 그립니다. DPR 상한은 2이고, 숨김 상태에서는 멈춥니다.
- **연출:**
  - 요청을 충족하면 하트 파티클 8~12개가 퍼지고, 점수 숫자가 scale 1.3→1로 팝합니다. 콤보 3 이상이면 HUD에 반짝임이 들어갑니다.
  - 결과 카드는 아래에서 슬라이드 업하고, 칭호 이모지가 통통 튑니다.
- **레이아웃:**
  - 세로 9/16 기준으로 위에서부터 HUD, 말풍선, 말, 안내 줄 순서로 놓습니다.
  - 가로로 넓은 창에서는 가운데 최대 너비 520px 칼럼을 쓰고, 눈은 전체 화면에 내립니다.
  - 320px 너비에서는 HUD 글자를 14px로 줄입니다. 말풍선 라벨은 줄바꿈을 허용합니다.
  - `resize`가 일어나면 SVG viewBox는 그대로 두고 컨테이너 크기만 다시 계산합니다. 속도 환산 비율도 다시 구합니다.
- **prefers-reduced-motion:** 숨쉬기와 흔들림, 퇴장 걷기 애니메이션을 끕니다. 퇴장은 0.5초 페이드로 대신합니다. 눈 파티클은 15개로 줄이고, 하트 파티클은 4개로 줄입니다.

## Sound (기본 꺼짐, Web Audio 합성)

- 쓰다듬기: 저역 통과한 화이트 노이즈를 좋은 쓰다듬기 중에만 깔고, gain 0.03으로 속도에 비례하게 합니다.
- 충족 "히힝♪": 사인 600Hz→900Hz를 0.15초 동안 올립니다. gain 0.08입니다.
- 콧김 "푸르릉": 밴드패스 노이즈 0.25초에 LFO 30Hz 트레몰로를 겁니다. gain 0.06입니다.
- 시무룩 "흥": 사인 300Hz→200Hz, 0.12초입니다.
- 발굽: 짧은 클릭 4번을 180ms 간격으로 냅니다.
- 양 "메에": 톱니파 420Hz에 비브라토 7Hz를 걸고, 0.4초입니다. gain 0.05입니다.
- AudioContext는 첫 사용자 제스처 뒤에만 생성하거나 resume합니다. 음소거 설정은 저장합니다.

## 텍스트 복사

- 텍스트 형식:
  - ko: `🐴 병오년 말에게 작별 인사 완료! 정 {score} · {emoji} {title} / "{farewell}" / play.mesisi.net`
  - en: `🐴 Said goodbye to the Year of the Horse! Love {score} · {emoji} {title} / "{farewell}" / play.mesisi.net`
- `navigator.clipboard.writeText`를 쓰고, 실패하면 숨긴 textarea와 `execCommand('copy')`로 대체합니다.
- 성공이나 실패는 토스트로 알립니다.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 잘 가, 병오년 말 | Bye-Bye, Year of the Horse |
| startSub | 올해를 함께 달린 말에게 60초 동안 쓰다듬기 작별 인사를 해 주세요 | Give the pony that ran through 2026 with you a 60-second goodbye rub |
| startBtn | 쓰다듬으러 가기 | Go pet the pony |
| tapHint | 탭하거나 Enter를 누르세요 | Tap or press Enter |
| best | 최고 정 {n} | Best love {n} |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| hudTime | {s}초 | {s}s |
| hudScore | 정 {n} | Love {n} |
| hudCombo | 콤보 x{n} | Combo x{n} |
| guide | 말풍선에 뜬 곳을 문질러 주세요 | Rub the spot shown in the bubble |
| keyGuide | 방향키로 고르고 스페이스바를 누르고 있기 | Arrows to pick, hold Space to rub |
| partNose | 코 | Nose |
| partForehead | 이마 | Forehead |
| partEarL | 왼쪽 귀 | Left ear |
| partEarR | 오른쪽 귀 | Right ear |
| partMane | 갈기 | Mane |
| partCheek | 볼 | Cheek |
| tooFast | 푸르릉! 살살 해 주세요 | Snort! Gently, please |
| happy | 히힝♪ | Neigh♪ |
| sulk | 흥… | Hmph… |
| baton | 2026 → 2027 바통 터치! | 2026 → 2027, pass the baton! |
| lambHi | 메에~ 내년엔 내 차례! | Baa~ My turn next year! |
| resultHead | 작별 인사 완료 | Goodbye said |
| scoreLabel | 모은 정 | Love collected |
| newBest | 최고 기록! | NEW BEST! |
| stats | 들어준 부탁 {n}개 · 최고 콤보 {c} | {n} wishes granted · Best combo {c} |
| farewellHead | 말이 남긴 한마디 | The pony's last words |
| again | 다시 쓰다듬기 | Pet again |
| copy | 텍스트 복사 | Copy text |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| paused | 잠깐 쉬는 중… 돌아오면 이어서 해요 | Paused… continue when you're back |

칭호와 작별 한마디 문구는 위 표를 그대로 씁니다.

## localStorage (try/catch 안에서, 접두사 `byh:`)

- `byh:best`: 최고 점수(정수)
- `byh:sound`: "1" 또는 "0". 기본값은 "0"입니다.
- `byh:plays`: 플레이 횟수. UI에는 표시하지 않습니다.

## Edge cases

- 탭이 숨김 상태가 되면 타이머와 루프를 멈추고 "paused" 오버레이를 띄웁니다. 돌아오면 첫 프레임 dt를 0으로 둡니다. dt 상한은 평소에도 50ms입니다.
- 포인터가 말 밖으로 나가거나, `pointercancel` 또는 `lostpointercapture`가 발생하면 쓰다듬기를 끊습니다. 소음 사운드도 끕니다. `setPointerCapture`를 씁니다.
- 한 손가락으로 이 부위에서 저 부위로 문질러 가면 진행도는 현재 포인터가 있는 부위에만 적용합니다.
- 요청을 충족한 직후 0.4초 전환 중의 입력은 판정하지 않습니다. 하트 반응만 냅니다.
- 시간이 끝나는 순간 쓰다듬는 중이면 그 진행분은 버립니다. 0.1초 차이로 충족되는 경우를 막기 위해서입니다.
- FAREWELL 동안 입력을 무시합니다. RESULT에 진입한 뒤 300ms 동안 다시 하기 입력을 무시해, 연타로 바로 재시작되지 않게 합니다.
- 다시 하기는 점수, 콤보, 요청, 타이머, 말 상태, 파티클, 양 표시를 모두 초기화합니다. 소리 설정과 최고 점수는 유지합니다.
- localStorage가 막혀 있으면 최고 점수 없이 그대로 동작합니다(0으로 표시).
- `location.hash === '#demo'`이면 점수 312, 최고 콤보 9, 충족 21개, 작별 한마디 첫 줄로 RESULT 화면에 바로 진입합니다. QA 썸네일 전용입니다.
- QA 헤드리스 플레이에서 입력이 없어도 60초 뒤 정상적으로 결과에 도달해야 하고, JS 오류가 없어야 합니다.

## Must not

- 네트워크를 쓰지 않습니다. 외부 폰트, 이미지, 래스터 파일도 쓰지 않습니다(kind가 game이므로 SVG, CSS, canvas, 이모지만 씁니다). 크기는 150KB 이하로 유지합니다.
- 연구 #2의 원본 게임, 그리고 우마무스메 같은 기존 작품의 캐릭터, 그림체, 이름, UI, 효과음을 흉내 내지 않습니다. 말은 의인화하지 않은 오리지널 카툰 조랑말로 그립니다.
- 실제 경마, 마사회, 브랜드, 실존 인물을 언급하거나 묘사하지 않습니다. 도박이나 베팅 요소도 넣지 않습니다.
- 말을 때리거나 아프게 하는 상호작용을 넣지 않습니다. 너무 세게 하면 "살살"이라는 반응만 줍니다.
- 띠나 운세를 실제 예언처럼 말하지 않습니다. 작별 한마디는 덕담 수준으로 유지합니다.
- 실패 화면이나 벌칙 문구를 넣지 않습니다. 최저 칭호도 다정한 톤으로 씁니다.
- alert, confirm, prompt, window.open, 페이지 이동을 쓰지 않습니다. 소리를 자동 재생하지 않습니다. 페이지 스크롤과 확대도 일어나지 않게 합니다.
