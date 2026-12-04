# Idea and spec: 모스부호 번역기 · 등대 신호 / Morse Code Translator & Lighthouse

## Concepts scored

첫 10초의 가치 / 독창성 / 한국 검색·공유 수요 / HTML 파일 하나로 만들기 쉬운 정도를 각각 1~5점으로 매겼습니다(20점 만점). 수요 점수는 검색량을 측정한 값이 아니라 기획자의 판단입니다.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **모스부호 번역기 · 등대 신호** | **tech** | **5/3/5/5 = 18** | **선택**: 글자를 넣으면 바로 등대가 깜빡이고, 부호를 친구에게 보내 해독하게 할 수 있음 |
| 밤기차 창가 소리 | radio | 4/3/4/4 = 15 | 보류: 합성음만으로 기차 소리의 질감을 내기 어려움 |
| 드문 정답 잠수 퀴즈 | games | 4/3/3/3 = 13 | 보류: 희귀도를 편집자가 정해야 하고 문제를 계속 만들어야 함 |

오늘 조사의 유성우와 동물 쓰다듬기 방향은 대기 중인 `geminid-wish-catch`, `seal-pup-pat`과 소재가 겹쳐 제외했습니다. 모스부호는 조사 목록에 없던 상시 소재입니다.

## Meta

- slug `morse-code-lighthouse`, category `tech`, kind `tool`, aspect `9/16`, date `2026-12-05`
- tags: ko `모스부호`, `번역기`; en `morse code`, `translator`
- title: ko `모스부호 번역기 · 등대 신호`; en `Morse Code Translator & Lighthouse`
- desc ko: 한글이나 영문을 입력하면 밤바다 등대가 모스부호로 깜빡여요. 점과 선을 복사해 친구에게 비밀 메시지로 보내고, 받은 부호도 해독해 보세요.
- desc en: Type a message and a lighthouse blinks it in Morse code. Copy the dots and dashes, send them to a friend, and decode the reply.
- howto ko: 메시지를 입력하고 '비추기'를 누르면 등대가 신호를 보내요. '복사'로 부호를 보내고, 받은 부호는 '부호 → 글자' 탭에 붙여 넣으세요.
- howto en: Type a message and press Shine to send it by lighthouse. Press Copy to share the code, and paste any code you receive into the Code → Text tab.
- about ko: 한글 모스부호는 글자를 자음과 모음으로 풀어서 보내요. 선은 점보다 3배 길어요. 이 페이지는 놀이와 학습용이며, 실제 구조 요청에는 쓸 수 없어요. 입력한 메시지는 기기 밖으로 나가지 않아요.
- about en: Korean Morse code sends each syllable as separate consonants and vowels. A dash lasts three times as long as a dot. This page is for fun and learning, not for real emergencies. Your messages never leave this device.

## Pitch

눈 내리는 밤바다에 작은 등대가 서 있습니다.

1. 페이지를 열면 등대가 "안녕"(영문은 "HELLO")을 소리 없이 한 번 비춥니다.
2. 메시지를 바꾸면 자모별 부호 카드가 즉시 바뀝니다.
3. 신호가 나가는 동안 해당 카드가 켜져, 어떤 깜빡임이 어떤 글자인지 보입니다.
4. 복사한 부호를 친구가 같은 페이지에 붙여 넣으면 원래 메시지가 나타납니다.

## Flow

별도의 시작 화면 없이 바로 도구가 열립니다.

1. **ENCODE(기본):** 입력 → 부호 카드 갱신 → 비추기 또는 복사
2. **DECODE:** 붙여 넣기 또는 키패드 입력 → 해독 결과 갱신 → 비추기

- 입력이나 탭을 바꾸면 재생 중인 신호를 멈춥니다.
- 첫 자동 신호는 페이지를 열 때 한 번만 나오며, 사용자가 무엇이든 조작하면 멈춥니다.

## Controls

- **포인터:** 모든 버튼은 44px 이상입니다. 카드 줄은 가로로 밀어서 봅니다.
- **메시지 칸에서 Enter:** 비추기. 한글 조합 중(`event.isComposing`)에는 무시합니다.
- **입력 칸이나 버튼에 포커스가 없을 때:** Space는 비추기/멈추기, C는 복사, M은 소리 전환입니다.
- **Ctrl, Alt, Meta 조합:** 브라우저 단축키를 막지 않습니다.

## Screens

### 공통

- **위쪽 장면:** 높이는 `clamp(120px, 34dvh, 320px)`입니다. 밤바다, 등대, 눈을 SVG와 CSS로 그립니다.
- **오른쪽 위:** 소리 버튼과 속도 버튼
- **아래쪽 패널:** 탭 두 개와 현재 탭의 내용
- **넓은 화면:** 패널은 최대 480px로 가운데 정렬하고, 장면은 창 전체 너비를 채웁니다.

### ENCODE

1. 한 줄 메시지 칸(최대 40자)
2. 자모별 카드 줄: 위에는 글자, 아래에는 점과 선
3. [비추기/멈추기] [복사]
4. 필요한 경우에만 나타나는 안내 한 줄

### DECODE

1. 부호 입력용 `textarea`(최대 1,500자)
2. 키패드: [·] [−] [글자 띄기] [단어 띄기] [지우기]
3. 해독 결과 한 줄(넘치면 내부 스크롤)
4. [한글/영문] 전환과 [비추기/멈추기]

## Morse data

| 종류 | 부호 |
|---|---|
| 자음 | ㄱ `.-..` ㄴ `..-.` ㄷ `-...` ㄹ `...-` ㅁ `--` ㅂ `.--` ㅅ `--.` ㅇ `-.-` ㅈ `.--.` ㅊ `-.-.` ㅋ `-..-` ㅌ `--..` ㅍ `---` ㅎ `.---` |
| 모음 | ㅏ `.` ㅑ `..` ㅓ `-` ㅕ `...` ㅗ `.-` ㅛ `-.` ㅜ `....` ㅠ `.-.` ㅡ `-..` ㅣ `..-` ㅐ `--.-` ㅔ `-.--` |
| 영문 A–M | A `.-` B `-...` C `-.-.` D `-..` E `.` F `..-.` G `--.` H `....` I `..` J `.---` K `-.-` L `.-..` M `--` |
| 영문 N–Z | N `-.` O `---` P `.--.` Q `--.-` R `.-.` S `...` T `-` U `..-` V `...-` W `.--` X `-..-` Y `-.--` Z `--..` |
| 숫자 | 0 `-----` 1 `.----` 2 `..---` 3 `...--` 4 `....-` 5 `.....` 6 `-....` 7 `--...` 8 `---..` 9 `----.` |
| 문장부호 | 마침표 `.-.-.-` 쉼표 `--..--` ? `..--..` ! `-.-.--` |

### 겹자모 풀어 쓰기

아래 방식은 이 도구의 규칙입니다. 확인한 출처에는 겹자모 처리법이 없었습니다.

- **된소리:** 같은 자음 두 번(ㄲ = ㄱㄱ)
- **모음:** ㅒ=ㅑㅣ, ㅖ=ㅕㅣ, ㅘ=ㅗㅏ, ㅙ=ㅗㅐ, ㅚ=ㅗㅣ, ㅝ=ㅜㅓ, ㅞ=ㅜㅔ, ㅟ=ㅜㅣ, ㅢ=ㅡㅣ
- **겹받침:** 두 자음으로 분리(ㄺ = ㄹㄱ)

## Encoding

- 입력을 NFC로 정규화하고 영문은 대문자로 바꿉니다.
- 자모와 영문자 사이는 공백 한 칸, 단어 사이는 ` / `로 구분합니다.
- 이웃한 두 글자 중 하나라도 한글 음절이면 그 사이는 공백 두 칸으로 구분합니다. 이 구분이 있어야 "아까"와 "악가"를 다르게 해독할 수 있습니다.
- 지원하지 않는 문자는 건너뛰고 안내를 표시합니다.

## Decoding

1. 한글이나 영문자가 들어 있는 줄은 무시합니다. 공유문 전체를 붙여 넣어도 해독하기 위해서입니다.
2. `·`, `•`는 점으로, `−`, `–`, `—`, `_`는 선으로 바꿉니다.
3. `/`와 줄바꿈으로 단어를 나눕니다.
4. 영문 모드에서는 공백 수와 관계없이 글자를 나눕니다.
5. 한글 모드에서는 공백 두 칸 이상을 음절 경계로 보고, 각 묶음을 자모로 바꿔 조합합니다.
6. 모든 묶음에 부호가 하나씩만 있으면 한 묶음으로 합친 뒤 조합합니다.
7. 모르는 부호는 `□`로 표시합니다.

한글 조합 순서는 **초성 + 가장 긴 모음 + 가장 긴 받침**입니다. 받침 바로 뒤에 모음이 오면 안 되며, 이 경우 더 짧은 받침이나 받침 없음으로 되돌아갑니다. 조합할 수 없는 자모는 그대로 보여 줍니다.

### 확인용 예시

| 입력 | 부호 |
|---|---|
| 안녕 | `-.- . ..-.  ..-. ... -.-` |
| 학교 | `.--- . .-..  .-.. -.` |
| 아까 | `-.- .  .-.. .-.. .` |
| 눈 와 | `..-. .... ..-. / -.- .- .` |
| HI | `.... ..` |

- 위 예시는 모두 맞는 언어 모드에서 원문으로 돌아와야 합니다.
- "아까"의 공백 두 칸이 한 칸으로 줄면 "악가"로 읽히는 것이 정상입니다.

## Signal timing

- 점은 1단위, 선은 3단위입니다.
- 같은 글자 안의 간격은 1단위, 글자와 음절 사이는 3단위, 단어 사이는 7단위입니다.
- 1단위는 보통 200ms, 천천히 320ms입니다. **200ms보다 빠르게 만들지 않습니다.** 점이 이어져도 초당 2.5번만 깜빡이게 하기 위해서입니다.
- 재생 위치는 시작 시각을 기준으로 계산해 타이머 오차가 쌓이지 않게 합니다.

## Visual design

- **색:** 하늘 #101a33 → #26375f, 바다 #0c1428, 패널 #f7f3e8, 글자 #1e2536, 불빛 #ffd772, 강조 #d9483b
- **등대:** 빨간 줄무늬가 있는 단순한 원통형입니다. 꺼진 상태에도 등실에 은은한 빛을 남겨 썸네일이 비어 보이지 않게 합니다.
- **신호:** 등실과 좁은 빛줄기만 60ms 동안 부드럽게 켜고 끕니다. 화면 전체는 번쩍이지 않습니다.
- **현재 카드:** 노란 배경과 굵은 테두리로 표시하고, 보이는 위치까지 카드 줄을 움직입니다.
- **눈:** 최대 30개이며 천천히 내립니다.
- **prefers-reduced-motion:** 자동 신호, 눈, 빛줄기를 끕니다. 사용자가 비추기를 누르면 320ms 속도로 등실 밝기와 카드만 바꿉니다.

## Sound (off by default)

- 600Hz 사인파이며 gain은 0.06입니다. 시작과 끝에 8ms 페이드를 넣습니다.
- 사용자 조작 뒤에만 Web Audio를 시작합니다.
- 소리를 끄거나 재생을 멈추면 즉시 무음으로 바꿉니다.

## Copy

`navigator.clipboard.writeText`를 쓰고, 실패하면 숨긴 `textarea`와 `execCommand('copy')`를 시도합니다.

ko:

```text
🔦 등대가 보낸 비밀 메시지
{code}
해독하기: play.mesisi.net/ko/morse-code-lighthouse/
```

en:

```text
🔦 A secret message from the lighthouse
{code}
Decode it: play.mesisi.net/en/morse-code-lighthouse/
```

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 모스부호 번역기 | Morse Code Translator |
| tabEncode / tabDecode | 글자 → 부호 / 부호 → 글자 | Text → Code / Code → Text |
| defaultMessage | 안녕 | HELLO |
| messageLabel | 보낼 메시지 | Your message |
| messagePh | 이름이나 짧은 말을 써 보세요 | Type a name or short message |
| codeLabel | 받은 모스부호 | Morse code to decode |
| codePh | 부호를 붙여 넣거나 아래 버튼으로 입력하세요 | Paste code or use the buttons below |
| play / stop | 비추기 / 멈추기 | Shine / Stop |
| copy | 복사 | Copy |
| copied / copyFail | 복사했어요. 친구에게 보내 보세요 / 복사하지 못했어요 | Copied. Send it to a friend! / Could not copy |
| dot / dash | 점 / 선 | Dot / Dash |
| letterGap / wordGap | 글자 띄기 / 단어 띄기 | Letter gap / Word gap |
| erase | 지우기 | Delete |
| korean / english | 한글 / 영문 | Korean / English |
| result | 해독 결과 | Decoded message |
| resultEmpty | 여기에 메시지가 나타나요 | Your message will appear here |
| speedNormal / speedSlow | 속도: 보통 / 속도: 천천히 | Speed: normal / Speed: slow |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Turn sound on / Turn sound off |
| skipped | 모스부호로 바꿀 수 없는 문자는 뺐어요 | Unsupported characters were skipped |
| mixed | 한글과 영문을 섞으면 해독할 때 한쪽이 다르게 읽혀요 | Mixed Korean and English cannot be decoded together |
| unknown | □는 알 수 없는 부호예요 | □ marks an unknown code |

## localStorage (in try/catch, prefix `mcl:`)

- `mcl:sound`: "1" 또는 "0", 기본값 "0"
- `mcl:speed`: "normal" 또는 "slow", 기본값 "normal"

메시지와 부호는 저장하지 않습니다.

## Edge cases

- 입력이 비었거나 지원하는 문자가 없으면 비추기와 복사를 비활성화합니다.
- 탭을 바꿔도 각 탭의 입력은 유지합니다.
- DECODE의 기본 언어는 페이지 언어를 따릅니다. 언어를 전환하면 결과를 즉시 다시 계산합니다.
- 키패드는 커서 위치에 입력하며, 모바일 키보드를 새로 띄우지 않습니다.
- 화면 크기가 바뀌어도 재생을 처음부터 다시 시작하지 않습니다.
- 페이지가 숨겨지면 신호와 소리를 멈추고, 돌아와도 자동으로 재개하지 않습니다.
- 320×480에서도 모든 버튼이 보여야 하며, 페이지 자체는 스크롤하지 않습니다.
- localStorage가 막혀도 모든 기능이 동작해야 합니다.

## Must not

- 네트워크 요청, 외부 글꼴, 외부 이미지를 쓰지 않습니다.
- 카메라 플래시나 기기 권한을 요청하지 않습니다.
- 실제 구조 신호 도구로 소개하거나 SOS 전용 버튼을 만들지 않습니다.
- 화면 전체를 깜빡이거나 초당 3회를 넘겨 깜빡이지 않습니다.
- 실제 등대, 기관 로고, 기존 번역기 사이트의 모양을 따라 하지 않습니다.
- 사용자 입력을 `innerHTML`로 넣지 않습니다. `textContent`를 씁니다.
- alert, confirm, prompt, window.open, 페이지 이동, 소리 자동 재생을 쓰지 않습니다.

## Sources

2026-12-05에 확인했습니다. 한글 부호 26개는 두 문서에서 일치했으며, 정부 고시 원문과는 대조하지 않았습니다.

- [SKATS (Wikipedia)](https://en.wikipedia.org/wiki/SKATS): 한글 부호
- [모스 부호 (한국어 위키백과)](https://ko.wikipedia.org/wiki/모스_부호): 한글, 영문, 숫자, 문장부호, 신호 간격
