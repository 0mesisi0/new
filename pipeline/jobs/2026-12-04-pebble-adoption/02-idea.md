# Idea and spec: 반려돌 키우기 / Adopt a Pebble

## Concepts scored

첫 10초의 가치, 독창성, 한국 검색·공유 수요, HTML 한 파일 제작 난이도를 각각 1~5점으로 매겼습니다(20점 만점). 검색량은 조회하지 않았으므로 수요 점수는 추정입니다.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 심폐소생술 리듬 연습: 박자에 맞춰 누르는 연습기 | learn | 4/3/4/4 = 15 | 공식 지침 대조와 전문가 검토가 먼저 필요해 보류 |
| 밤기차 백색소음: 바퀴, 바람, 객실 소리 믹서 | radio | 3/3/4/4 = 14 | 장작 백색소음과 쓰임새가 비슷해 보류 |
| **반려돌 키우기** | **weird** | **4/4/4/5 = 17** | **선정**: 바로 문지를 수 있고, 증명서는 공유하기 좋으며, 매일 다시 볼 이유가 있음 |

리서치의 유성우와 미니 트리는 대기 중인 `geminid-wish-catch`, `christmas-tree-lights-puzzle`과 겹쳐 제외했습니다. 이 기획은 쓰다듬기 게임(1, 2번)의 단순한 촉감과 돌 사이트(11번)의 소재에서 출발했습니다.

## Meta

- slug `pebble-adoption`, category `weird`, kind `tool`, aspect `9/16`, date `2026-12-04`
- tags: ko `반려돌`, `힐링`; en `pebble`, `cozy`
- title: ko `반려돌 키우기`; en `Adopt a Pebble`
- desc ko: 흙 묻은 돌멩이를 문질러 씻기고 이름을 지어 주세요. 밥도 산책도 필요 없는 반려돌이 매일 한 줄 근황을 전하고, 입양 증명서도 만들어 줘요.
- desc en: Scrub a muddy pebble clean, name it and take it home. It never eats, moves or replies, but it does come with an adoption certificate.
- howto ko: 돌을 하나 고르고 손가락이나 마우스로 문질러 씻기세요. 키보드는 1~3으로 고르고 스페이스로 씻어요. 이름을 지으면 입양 완료! 내일 다시 오면 새 근황이 있어요.
- howto en: Pick a pebble and rub it clean with your finger or mouse. On a keyboard, pick with 1-3 and scrub with Space. Name it to adopt it, then come back tomorrow for a new update.
- about ko: '돌보기'는 돌을 보는 일이기도 해요. 돌의 이름과 입양일은 이 기기에만 저장됩니다.
- about en: The pebble's name and adoption date are stored only on this device.

## Pitch

아무 반응도 없는 돌을 지극정성으로 돌보는 사이트입니다.

1. 진흙투성이 돌 세 개 중 하나를 고릅니다.
2. 문지르면 진흙이 벗겨지며 숨은 색과 무늬가 드러나고, 마지막에 눈을 뜹니다.
3. 이름을 지어 입양하고 밥, 산책, 훈련, 숨바꼭질을 시킵니다.
4. 입양 증명서를 이미지로 저장합니다.

**핵심 웃음 규칙:** HOME에서 돌은 절대 움직이지 않습니다. 눈만 깜빡이고, 움직이는 것은 늘 주변입니다.

## Flow

1. **PICK**: 저장된 돌이 없을 때의 첫 화면. 돌을 누르면 바로 WASH로 갑니다.
2. **WASH**: 진흙을 92% 지우면 나머지가 0.4초 동안 사라집니다. 돌이 눈을 뜨고 0.9초 뒤 NAME으로 갑니다.
3. **NAME**: 무늬와 성격을 공개하고 이름을 받습니다.
4. **HOME**: 함께한 날, 오늘의 근황, 돌보기 버튼 4개. 저장된 돌이 있으면 여기서 시작합니다.
5. **CARD**: 증명서 미리보기와 저장.

## Controls

| 화면 | 터치·마우스 | 키보드 |
|---|---|---|
| PICK | 돌 누르기 | 1~3 |
| WASH | 누른 채 문지르기 | Space: 가장 가까운 진흙 한 곳 닦기(길게 눌러 반복) |
| NAME | 입력, 버튼 | Enter: 입양 |
| HOME | 버튼, 돌 누르기 | 1~4: 돌보기, P: 쓰다듬기, C: 증명서 |
| CARD | 버튼 | S: 저장, Esc: 닫기 |

- M은 소리를 켜고 끕니다. 이름 입력 중에는 모든 단축키를 끕니다.
- 버튼은 44px 이상이며 포커스 테두리가 보여야 합니다. WASH 영역은 `touch-action: none`입니다.

## Pebble generation

- 돌마다 32비트 seed를 하나 뽑고 mulberry32(seed)를 씁니다. 같은 seed는 늘 같은 돌입니다.
- 추첨 순서: 색, 무늬, 성격, 특기, rx, ry, a2, p2, a3, p3.
- 무늬의 세부 위치는 mulberry32(seed ^ 0x9E3779B9)로 따로 뽑습니다.
- 윤곽: `r(θ) = 1 + a2·cos(2θ + p2) + a3·cos(3θ + p3)`, x에 rx, y에 ry를 곱합니다.
- 범위(논리 폭 360px 기준): rx 100~120, ry 76~96, a2 0~0.06, a3 0~0.04, p2·p3 0~2π.

색은 같은 확률로 뽑습니다.

| ko | en | 색 |
|---|---|---|
| 먹돌 | Ink | #4c5260 |
| 잿돌 | Ash | #8d939c |
| 모래돌 | Sand | #c9ae86 |
| 팥돌 | Red Bean | #9a6660 |
| 이끼돌 | Moss | #75886f |

무늬는 #f4efe4로 그리고 돌 윤곽으로 자릅니다.

| ko | en | 확률 | 그리기 |
|---|---|---|---|
| 깨알무늬 | Sesame | 30% | 1~3px 점 40개 |
| 흰줄무늬 | Ribbon | 25% | 굽은 띠 1개 |
| 층층무늬 | Layered | 20% | 나란한 띠 4개 |
| 십자무늬 | Crossed | 12% | 교차하는 띠 2개 |
| 별가루무늬 | Stardust | 10% | 네 갈래 반짝임 14개 |
| 하트무늬 | Heart | 3% | 이마에 하트 1개 |

| 성격 ko | 성격 en | 특기 ko | 특기 en |
|---|---|---|---|
| 과묵함 | Quiet | 가만히 있기 | Staying put |
| 매우 과묵함 | Very quiet | 비밀 지키기 | Keeping secrets |
| 입이 무거움 | Discreet | 종이 눌러 두기 | Holding down paper |
| 뚝심 있음 | Steadfast | 눈싸움 | Staring contests |
| 속이 단단함 | Solid inside | 끝까지 들어 주기 | Listening to the end |
| 은근히 다정함 | Secretly sweet | 약속 장소에 먼저 와 있기 | Already being there |

## Washing

- 진흙은 오프스크린 캔버스에 그리고 반지름 26px 붓으로 `destination-out` 처리합니다.
- 포인터 이동 사이는 8px 간격으로 보간해 빠르게 문질러도 끊기지 않게 합니다.
- 진행률은 돌 안쪽의 10px 격자점 중 붓이 지나간 비율입니다. `getImageData`는 쓰지 않습니다.
- 붓 자리에서 거품과 흙물 입자가 튑니다(동시 최대 40개).

## Care actions

동작 중에는 돌보기 버튼을 잠급니다. 대사는 버튼마다 세 줄을 차례로 돌려 씁니다.

| 버튼 | 연출 | ko | en |
|---|---|---|---|
| 밥 주기 / Feed | 🍙가 다가와 기다리다 돌아감, 1.8초 | 안 먹어요. 이번 달 식비 0원. / 배가 안 고프대요. 아마도요. / 주먹밥이 민망해하며 돌아갔어요. | Not eating. Food budget: zero. / Not hungry. Probably. / The rice ball left, embarrassed. |
| 산책하기 / Walk | 돌은 그대로, 배경만 옆으로 흐름, 2.5초 | 산책 끝! 오늘 0걸음. / 풍경이 대신 걸어 줬어요. / 목줄이 필요 없는 산책이었어요. | Walk done! Steps today: 0. / The scenery did the walking. / No leash required. |
| 기다려! / Stay! | 초시계가 3초까지 올라감, 3초 | 완벽해요. 아직도 기다려요. / 훈련 성공률 100%. / 이제 움직여도 돼요. …안 움직이네요. | Perfect. Still staying. / Training success rate: 100%. / You can move now. …Nope. |
| 숨바꼭질 / Hide-and-seek | 화면이 어두워졌다 밝아짐, 1.6초 | 찾았다! 아까 그 자리예요. / 숨을 생각이 없었어요. / 너무 당당해서 못 찾을 뻔했어요. | Found you! Same spot. / It never planned to hide. / So bold, you almost missed it. |

돌을 누르면 눈을 깜빡이고 "…" 말풍선이 0.8초 동안 뜹니다.

## Daily update

- 함께한 날 = 오늘과 입양일의 현지 날짜 차이 + 1, 최솟값 1. 두 날짜를 `Date.UTC`로 바꿔 계산합니다.
- 근황 번호 = `((seed >>> 0) + 함께한 날) % 10`.

| ko | en |
|---|---|
| 오늘도 움직이지 않았어요. 컨디션이 좋아요. | Did not move today. Feeling great. |
| 어제와 같은 자세예요. 꾸준함이 대단해요. | Same pose as yesterday. Such discipline. |
| 벽을 보며 생각에 잠겼어요. | Lost in thought, facing the wall. |
| 먼지 한 톨과 친구가 됐어요. | Made friends with a speck of dust. |
| 당신이 없는 동안 집을 지켰어요. | Guarded the house while you were away. |
| 할 말이 있는 것 같았는데 아니었어요. | Seemed about to speak. Was not. |
| 오늘 일정: 가만히 있기. 벌써 끝냈어요. | Today's plan: sit still. Already done. |
| 조금 자란 것 같지만 기분 탓이에요. | Looks a bit bigger. It is not. |
| 당신의 하루가 궁금한 눈빛이에요. | Its eyes are asking about your day. |
| 서두르지 않는 법을 보여 주고 있어요. | Demonstrating how not to rush. |

## Screens

- **공통:** 배경 #f3eadb, 글자 #33302c, 강조 버튼 #b8452a에 흰 글자, 선반 #b98558. 글꼴은 system-ui. 오른쪽 위에 소리 버튼.
- **PICK:** 제목, 한 줄 안내, 진흙 돌 3개. 돌마다 모양이 다르고 무늬는 가려져 있습니다. 아래에 [다른 돌 보기].
- **WASH:** 얕은 물이 담긴 대야 가운데 큰 돌. 위에 진행 막대, 아래에 안내 한 줄.
- **NAME:** 눈 뜬 돌, "모래돌 · 하트무늬" 형식의 종류, 무늬 확률, 성격, 특기, 이름 칸, [이름 추천], [입양하기].
- **HOME:** 위에서부터 이름과 날짜, 선반 방석 위의 돌, 근황 말풍선, 2×2 돌보기 버튼, [증명서]와 [보내 주기].
- **CARD:** 증명서 미리보기, [이미지 저장], [닫기].
- **작은 화면:** 320×480에서는 돌 영역만 줄이고 버튼은 44px을 유지합니다.
- **넓은 화면:** 가운데 최대 480px 열. 높이가 480px 미만인 가로 화면은 왼쪽에 돌, 오른쪽에 조작부를 둡니다.
- **움직임 줄이기:** `prefers-reduced-motion`이면 입자와 배경 이동을 빼고 0.3초 뒤 대사만 보여 줍니다.

## Certificate

- 1080×1350 캔버스, 크림색 종이와 이중 테두리.
- 순서: 제목, 돌 그림, 이름, 종류, 성격, 특기, 입양일, 함께한 날, 서약문, `play.mesisi.net`.
- 오른쪽 아래에 돌 모양 도장을 −8° 기울여 찍습니다.
- `toBlob`과 `<a download="my-pebble.png">`로 저장하고 1초 뒤 URL을 해제합니다.

## Sound (off by default)

- 문지르기: 1.2kHz 대역 통과 노이즈, gain 0.04, 움직이는 동안만.
- 눈 뜨기: 660Hz와 880Hz 사인파 각 90ms, gain 0.06.
- Web Audio는 첫 조작 뒤에 시작하고 화면이 숨겨지면 멈춥니다.

## Strings

성격, 특기, 종류, 돌보기, 근황 문구는 위 표를 그대로 씁니다.

| key | ko | en |
|---|---|---|
| appTitle | 반려돌 키우기 | Adopt a Pebble |
| pickSub | 마음이 가는 돌을 골라 씻겨 주세요 | Pick a pebble and give it a wash |
| pickLabel | {n}번 돌 | Pebble {n} |
| reroll | 다른 돌 보기 | Show me others |
| washHint | 쓱쓱 문질러 주세요 | Rub it clean |
| washKey | 키보드는 스페이스 | Or press Space |
| progress | 씻기 진행률 | Wash progress |
| awake | 눈을 떴어요! | It opened its eyes! |
| kind | {color} · {pattern} | {color} · {pattern} |
| odds | 이 무늬가 나올 확률 {p}% | {p}% chance of this pattern |
| personality / skill | 성격 / 특기 | Personality / Skill |
| nameLabel | 돌 이름 | Pebble's name |
| namePh | 8자까지 | Up to 8 characters |
| suggest | 이름 추천 | Suggest a name |
| suggestions | 돌돌이, 묵묵이, 단단이, 조약이, 바둑이, 자갈이 | Rocky, Pebs, Cobble, Mossy, Dot, Flint |
| adopt | 입양하기 | Adopt |
| defaultName | 돌멩이 | Pebble |
| days | 함께한 지 {n}일째 | Day {n} together |
| today | 오늘의 근황 | Today's update |
| pet | 돌 쓰다듬기 | Pet the pebble |
| card | 증명서 | Certificate |
| release | 보내 주기 | Let it go |
| releaseConfirm | 한 번 더 누르면 자연으로 돌아가요 | Tap again to return it to nature |
| released | 잘 가요. 천천히 굴러가요. | Goodbye. Roll gently. |
| cardTitle | 반려돌 입양 증명서 | Pebble Adoption Certificate |
| cardName / cardKind / cardDate | 이름 / 종류 / 입양일 | Name / Kind / Adopted |
| pledge | 나는 이 돌을 자주 돌보고, 가끔 멍하니 보겠습니다. | I promise to care for this pebble and sometimes just stare at it. |
| save / close | 이미지 저장 / 닫기 | Save image / Close |
| saved | 이미지를 저장했어요 | Image saved |
| saveFail | 저장하지 못했어요. 화면을 캡처해 주세요 | Could not save. Please take a screenshot. |
| noStore | 이 브라우저에서는 돌을 기억할 수 없어요 | This browser cannot remember your pebble |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |

## localStorage (in try/catch, prefix `peb:`)

- `peb:rock`: `{"v":1,"seed":123,"name":"돌돌이","adopted":"2026-12-04"}`
- `peb:sound`: "1" 또는 "0", 기본값 "0"

## Edge cases

- 저장값이 깨졌거나 seed, 이름, 날짜 형식이 틀리면 무시하고 PICK에서 시작합니다.
- 저장이 막혀도 끝까지 진행되며, HOME에서 `noStore`를 한 번 보여 줍니다.
- 이름은 앞뒤 공백을 지우고 `Array.from` 기준 8자로 자릅니다. 한글 조합 중에는 자르지 않고 Enter도 무시합니다. 비어 있으면 `defaultName`을 씁니다.
- 이름은 `textContent`와 `fillText`로만 출력합니다.
- WASH 중 크기가 바뀌면 지운 격자점으로 진흙을 다시 그려 진행률을 유지합니다.
- 두 번째 손가락은 무시하고, `pointercancel`이면 문지르기를 끝냅니다.
- HOME을 켜 둔 채 자정이 지나면 화면이 다시 보일 때 날짜와 근황을 갱신합니다.
- [보내 주기]는 3초 안에 두 번 눌러야 실행되며, 저장된 돌을 지우고 PICK으로 갑니다.
- 화면이 숨겨지면 애니메이션을 멈추고, 프레임 간격은 최대 50ms로 제한합니다.
- `location.hash === '#demo'`이면 모래돌과 하트무늬로 고정한 "돌돌이"의 HOME을 12일째로 보여 줍니다. 저장소는 읽거나 쓰지 않습니다. QA 썸네일 전용입니다.

## Must not

- 네트워크 요청, 외부 글꼴, 외부 이미지를 쓰지 않습니다.
- 영어 이름이나 문구에 "Pet Rock"을 쓰지 않습니다. 기존 돌 상품, 돌 사이트, 쓰다듬기 게임의 이름, 그림, 화면도 따라 하지 않습니다.
- 모두에게 매일 같은 돌을 보여 주는 방식으로 만들지 않습니다.
- HOME에서 돌을 움직이거나 말하게 하지 않습니다.
- 배고픔, 죽음, 연속 출석 벌칙처럼 죄책감을 주는 장치를 넣지 않습니다.
- 실제 동물 입양을 놀리거나 공공기관 증명서처럼 보이게 하지 않습니다.
- 치유 효과, 운세, 원석 효능을 주장하지 않습니다.
- `alert`, `confirm`, `prompt`, `window.open`, 페이지 이동, 소리 자동 재생을 쓰지 않습니다.
