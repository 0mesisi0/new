# Idea and spec: 비밀번호 몇 초 만에 뚫릴까? / How Fast Can It Be Cracked?

Agent: Claude (opus). Design notes are merged in (palette, layout, motion).

## Concepts scored

Scores are 1–5 for: fun in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. Maximum 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 서버실 야간 당직: alarms pop up on a rack of servers at 3 a.m. and you tap them in the right order before the next one starts (inspired by research #4) | games | 4/3/2/4 = 13 | The office on-call joke is fun, but Korean search demand is weak and the rack visuals would take a lot of work |
| 겨울 바다 파도 라디오: a synthesized mixer of winter-sea waves, wind and a distant ferry horn | radio | 3/2/3/5 = 13 | Easy to build, but there are already four radio items and this one does nothing new |
| **비밀번호 몇 초 만에 뚫릴까?** | **tech** | **5/4/4/4 = 17** | **Picked**: typing shows a result right away ("GPU가 0.002초 만에 뚫어요"). It has a Korean hook nobody else has (it catches passwords typed in Latin letters on a Korean keyboard, like `dkssud` = 안녕). People search "비밀번호 강도 테스트" all year round. There has been no tech item since 2026-11-25. |

## Meta

- slug `password-crack-time`, category `tech`, kind `tool`, aspect `3/4`, date `2026-11-29`
- tags: ko `비밀번호`, `보안`; en `password`, `security`
- title: ko `비밀번호 강도 테스트: 몇 초 만에 뚫릴까?`; en `Password Strength Test: How Fast Can It Be Cracked?`
- desc ko: 비밀번호를 입력하면 해커가 뚫는 데 걸리는 시간을 바로 보여 줘요. 한/영 전환 안 하고 친 'dkssud' 같은 함정도 잡아내요. 입력은 이 기기 밖으로 나가지 않아요.
- desc en: Type a password and see roughly how long an attacker would need to crack it, with the weak spots highlighted. Nothing you type leaves this device.
- howto ko: '검사하기' 칸에 비밀번호를 입력하면 금고 잠금장치와 예상 해독 시간이 바로 바뀌어요. 아래 색깔 조각이 어느 부분이 약한지 알려 줘요. '만들기' 탭에서는 이 기기 안에서 무작위 비밀번호를 만들어 복사할 수 있어요. 실제로 쓰는 비밀번호는 넣지 않는 걸 추천해요.
- howto en: Type in the Check box. The vault bolts and the estimated crack time update as you type, and the colored chips below show which parts are weak. The Generate tab makes a random password on this device that you can copy. We recommend not typing a password you actually use.
- about ko: 시간은 공격 방식별 대략적인 추정치예요. 실제 해킹 도구는 더 영리할 수 있어요. 입력한 내용은 저장하거나 전송하지 않아요. 한글 자판 상태로 친 영어 비밀번호는 생각보다 흔하고, 해킹 도구도 이미 알고 있어요.
- about en: The times are rough estimates for each attack type, and real cracking tools can be smarter. Nothing you type is stored or sent. Passwords typed on a Korean keyboard layout are common, and cracking tools already know about them.

## Pitch

A chunky cartoon vault door sits in the middle of a dark navy screen. It has five round bolts around its rim.

1. The user types into one big field. With each keystroke the bolts light up from red to green, and a big number reads "약 3시간" (about 3 hours).
2. A fun comparison sits under the number, such as "라면 하나 끓이는 동안 뚫려요" or "우주 나이보다 오래 걸려요".
3. Below that, the password is split into colored chips that explain why it is weak: 흔한 비번, 키보드 배열, 연도, 날짜, 반복, 한/영 전환 단어, 무작위.
4. The Korean twist: `dkssud1234` shows the chip "한/영 전환 단어: 안녕" plus "4자리 연속 숫자". People learn something and want to share it.
5. A second tab generates a strong random password locally with `crypto.getRandomValues`.

## Flow

The item is a single screen with two tabs. It has no start or game-over screen because it is a tool.

1. **CHECK tab (default)**
   - The vault, a password field with a 👁 show/hide toggle, the crack-time panel and the chip breakdown.
   - Empty state: the vault is grey, all bolts are off and the panel reads `emptyHint`.
   - Each `input` event re-analyzes the password on the next `requestAnimationFrame`, so typing fast never blocks the page.
   - During Korean IME composition, wait for `compositionend` before analyzing.
2. **GENERATE tab**
   - A length slider (8–32, default 16).
   - Four class toggles: 소문자, 대문자, 숫자, 기호. At least one must stay on, so the last active toggle cannot be turned off.
   - A monospace output box, a [새로 만들기] button and a [복사] button.
   - [검사해 보기] copies the result into the Check tab and switches to it.
   - A fresh password is generated when the tab first opens.
3. **Feedback motion**
   - Whenever the grade changes tier, the vault does a 6° wobble for 200 ms.
   - When a bolt turns on, it pops from scale 1.3 to 1.
   - When the grade reaches 매우 강함, the dial spins one full turn over 600 ms and eight small green sparkle particles appear.

## Controls

- **Pointer:** tap the tabs, the eye toggle, the buttons and the toggles. Drag the slider.
- **Keyboard:**
  - Normal typing in the field.
  - Alt+1 / Alt+2 switch tabs. Plain digits must stay free for typing.
  - Ctrl/Cmd+Enter on the Generate tab regenerates.
  - Esc clears the Check field.
- **Touch and layout:**
  - All buttons are at least 44 px tall.
  - The page never scrolls. The chip list scrolls internally with `touch-action: pan-y`.
  - The vault area uses `touch-action: manipulation`.
- **Field attributes:** `type="password"` (switched to `text` by the eye toggle), `autocomplete="off"`, `autocapitalize="off"`, `autocorrect="off"`, `spellcheck="false"`, `maxlength="128"`.

## Analysis algorithm

The goal is an estimated `bits` of guessing difficulty. Then `guesses = 2^bits` and `time = guesses / 2 / rate`, where `/2` is the average case.

Iterate by code points (`Array.from`), never by UTF-16 units.

**Character class pools.** The pool is the sum over classes present anywhere in the password:

| Class | Pool |
|---|---|
| lower a–z | 26 |
| upper A–Z | 26 |
| digit | 10 |
| ASCII symbol or space | 33 |
| Hangul syllable 가–힣 | 2350 (count of common syllables) |
| Any other code point (emoji etc.) | 100 |

**Normalized copy.** Make a lowercase copy for word matching, then apply leet replacements: `0→o`, `1→l`, `3→e`, `4→a`, `5→s`, `7→t`, `@→a`, `$→s`.

**Greedy scan, left to right.**

- At each position i, try every matcher.
- Take the match that ends furthest right. On ties, take the earlier one in this table.
- Emit a segment and jump past it.
- If nothing matches, emit a 1-character `random` segment.

| Priority | Segment type | Rule | bits |
|---|---|---|---|
| 1 | `common` 흔한 비번 | A substring (length ≥ 3) of the normalized copy equals an entry in COMMON (about 120 entries, ordered by rank) | log2(rank+1) + 1 if any uppercase + 1 if a leet char was used |
| 2 | `hanEng` 한/영 전환 단어 | A raw substring (length ≥ 2) equals the dubeolsik keystrokes of a HANGUL_WORDS entry (about 60 entries) | log2(rank+1) + 2 |
| 3 | `hangulWord` 한글 단어 | A Hangul substring equals a HANGUL_WORDS entry | log2(rank+1) + 2 |
| 4 | `date` 날짜 | 6 or 8 digits forming a valid YYMMDD or YYYYMMDD (year 1900–2039) | 15.2 |
| 5 | `year` 연도 | 4 digits from 1900 to 2039 | 7.2 |
| 6 | `sequence` 키보드 배열 / 연속 | Length ≥ 3, each next char one step forward or back in `abcdefghijklmnopqrstuvwxyz`, `0123456789`, `qwertyuiop`, `asdfghjkl`, `zxcvbnm` or `1234567890` (compared lowercase), or the zigzag set listed below | 2 + log2(len) |
| 7 | `repeat` 반복 | The same char ≥ 3 times, or the same 2–4 char block repeated ≥ 2 times | bits(block as random) + log2(count) |
| 8 | `random` 무작위 | A single char | log2(pool) |

- Zigzag set for priority 6: `1q2w3e4r5t`, `q1w2e3r4`, `qwer`, `asdf`, `zxcv`, `1qaz2wsx`. These are common Korean keyboard patterns.
- Total bits = the sum of segment bits + log2(segment count). The second term is a small penalty for guessing the structure.
- Exact match: if the whole normalized password is in COMMON, bits = log2(rank+1). This overrides the sum.
- Floor: bits = max(bits, 0).

**Dubeolsik keystrokes.** Build them at load time by decomposing each HANGUL_WORDS entry:

- For each syllable, `c = code − 0xAC00`, `cho = c / 588 | 0`, `jung = (c % 588) / 28 | 0`, `jong = c % 28`.
- Map the jamo to keys. Split compound vowels and compound finals into their component keys.
- Consonants: ㄱr ㄲR ㄴs ㄷe ㄸE ㄹf ㅁa ㅂq ㅃQ ㅅt ㅆT ㅇd ㅈw ㅉW ㅊc ㅋz ㅌx ㅍv ㅎg.
- Vowels: ㅏk ㅐo ㅑi ㅒO ㅓj ㅔp ㅕu ㅖP ㅗh ㅛy ㅜn ㅠb ㅡm ㅣl.
- Compound vowels: ㅘhk ㅙho ㅚhl ㅝnj ㅞnp ㅟnl ㅢml.
- Compound finals: ㄳrt ㄵsw ㄶsg ㄺfr ㄻfa ㄼfq ㄽft ㄾfx ㄿfv ㅀfg ㅄqt.
- Matching: compare against the raw input. Also compare against the lowercased input, so that someone who typed with Caps Lock on still matches.
- Examples: 안녕 → `dkssud`, 사랑해 → `tkfkdgo`, 비밀번호 → `qlalfqjsgh`.

**Word lists** (inline arrays, order = rank):

- **COMMON (about 120):** generic, widely published weak passwords. Start with `123456, password, 12345678, qwerty, 123456789, 12345, 1234, 111111, 1234567, 1q2w3e4r, qwer1234, 1q2w3e4r5t, asdf1234, iloveyou, admin, letmein, welcome, monkey, dragon, sunshine, princess, football, baseball, master, hello, freedom, whatever, qazwsx, trustno1, abc123, 000000, 654321, superman, zxcvbnm, asdfgh, love, korea, seoul, samsung`. Remove `samsung`, because brands are banned. Fill the rest with simple dictionary words and keyboard runs. Do not paste any proprietary leaked list.
- **HANGUL_WORDS (about 60):** 사랑, 사랑해, 안녕, 안녕하세요, 비밀번호, 비밀, 바보, 하늘, 행복, 우리집, 고양이, 강아지, 엄마, 아빠, 대한민국, 김치, 생일, 축하, 친구, 자기야, 여보, 보고싶어, 감사, 고마워, 화이팅, 짱, 최고, 공주, 왕자, 천사, 별, 바다, 하나, 둘, 셋, 우리, 가족, 학교, 회사, 월급, 퇴근, 커피, 라면, 치킨, 겨울, 눈, 봄, 여름, 가을, 토끼, 곰, 호랑이, 용, 양, 새해, 크리스마스, 산타, 루돌프, 비밀이야, 몰라.

**Attack scenarios** (rates are fixed constants and are shown in the UI):

| key | ko | en | rate (guesses/s) |
|---|---|---|---|
| online | 웹사이트 로그인 (시도 제한 있음) | Website login (rate-limited) | 100 / 3600 |
| slow | 유출된 DB · 느린 해시 | Leaked database, slow hash | 1e4 |
| fast | 유출된 DB · 빠른 해시 + GPU | Leaked database, fast hash + GPU | 1e10 |

The big headline number uses the `fast` scenario. The other two are listed underneath in smaller text.

**Grade tiers (by bits):**

| bits | ko | en | bolts lit | color |
|---|---|---|---|---|
| < 28 | 매우 약함 | Very weak | 1 | #ef4b4b |
| < 36 | 약함 | Weak | 2 | #f08a3c |
| < 60 | 보통 | Fair | 3 | #f2c94c |
| < 80 | 강함 | Strong | 4 | #7bd389 |
| ≥ 80 | 매우 강함 | Very strong | 5 | #35c27a |

**Time formatting:**

- Pick the largest unit where the value is ≥ 1: 초, 분, 시간, 일, 년 (365.25 days).
- Format with `Intl.NumberFormat(lang, {maximumFractionDigits: 1})`.
- Below 0.001 s, show `instant` ("눈 깜짝할 새").
- At or above 1e6 years, show `10^n년` (`10^n years`), using a superscript or "10ⁿ".
- At or above 1e15 years, show `forever`.

**Comparison line** (uses the fast-scenario time t, seconds):

| t below | ko | en |
|---|---|---|
| 1 | 눈 깜짝할 새 뚫려요 | Gone in the blink of an eye |
| 60 | 엘리베이터 기다리는 동안 뚫려요 | Cracked while you wait for the elevator |
| 240 | 라면 하나 끓이는 동안 뚫려요 | Cracked before your ramen is ready |
| 86 400 | 하루 안에 뚫려요 | Cracked within a day |
| 3.15e7 | 1년 안에 뚫려요 | Cracked within a year |
| 3.15e9 | 사람 평생보다 오래 걸려요 | Takes longer than a human lifetime |
| 4.35e17 | 공룡 시대부터 시작했어도 아직이에요 | Still running if it started with the dinosaurs |
| ∞ | 우주 나이보다 오래 걸려요 | Takes longer than the age of the universe |

**Tips** (show at most 2, chosen by which segment types appear):

| trigger | ko | en |
|---|---|---|
| length < 12 | 12자 이상으로 늘리면 가장 크게 강해져요 | Going to 12+ characters helps the most |
| common | 흔한 비밀번호는 해킹 도구가 맨 먼저 시도해요 | Cracking tools try common passwords first |
| hanEng | 한/영 전환 안 하고 친 단어도 이미 사전에 있어요 | Words typed on a Korean layout are already in cracking dictionaries |
| date / year | 생일이나 연도는 추측하기 쉬워요 | Birthdays and years are easy to guess |
| sequence | 키보드 배열이나 연속 숫자는 피하세요 | Avoid keyboard runs and number sequences |
| repeat | 같은 글자 반복은 길이만큼 강해지지 않아요 | Repeated characters add less than their length |
| single class | 여러 종류의 문자를 섞어 보세요 | Mix different kinds of characters |
| always last | 사이트마다 다른 비밀번호 + 비밀번호 관리자가 제일 좋아요 | Best: a different password per site, kept in a password manager |

## Generator

- Character sets:
  - lower `abcdefghijkmnopqrstuvwxyz`
  - upper `ABCDEFGHJKLMNPQRSTUVWXYZ`
  - digits `23456789`
  - symbols `!@#$%^&*-_=+?`
- The sets leave out look-alikes (l I 1 O 0 o).
- Randomness comes from `crypto.getRandomValues(new Uint32Array(n))`. Use rejection sampling (discard values ≥ floor(2³²/size)×size) so there is no modulo bias.
- Every selected class must appear at least once. If one is missing, regenerate the whole password (rejection, not patching).
- Show the generated password's bits as `length × log2(pool)` and its grade chip.
- If `crypto.getRandomValues` is missing, disable the button and show `genUnavailable`. Never fall back to `Math.random`.

## Visual design

- **Palette:**
  - background: a gradient from #141a2b to #1f2a44
  - panels: #26304d at 92% opacity with a 1 px border #34406a
  - text #eef1f8, sub #9aa4bf
  - grade colors as in the tier table
- **Vault (SVG, inline):**
  - a 180 px circle (min(46vmin, 220px)) with a steel gradient #9aa7bd → #5d6a82
  - an inner dial with 12 ticks
  - 5 bolts at the rim, each a 22 px circle, grey #3a4460 when off and the tier color with a 6 px glow when on
- **Headline:** a 32 px bold time string in the tier color. The grade label sits above it at 14 px uppercase. The comparison line sits below it at 15 px.
- **Scenario list:** 3 rows of 13 px text, each with the label on the left and the time on the right.
- **Chips:**
  - Draw the password itself as a row of chips in a monospace font (`ui-monospace, "Cascadia Mono", Consolas, monospace`).
  - Each chip is colored by segment type, and a tiny label sits under each chip.
  - When the eye toggle is off, chips show `•` per character, but labels and the Hangul word ("안녕") still show.
  - Chip colors: common #ef4b4b, hanEng #b26bff, hangulWord #b26bff, date/year #f08a3c, sequence #f2c94c, repeat #4fb6f0, random #35c27a.
- **Layout:**
  - Tabs at the top (pill segmented control).
  - Portrait: the vault, the field, the headline, the scenarios, then the chips and tips in an internally scrolling panel.
  - When width > height × 1.2: the vault and headline on the left and the field, chips and tips on the right.
  - The column has a max width of 520 px each side.
- **Small screens:** at 320 px wide, use 14 px side padding, shrink the vault to 140 px and let the headline drop to 26 px.
- **prefers-reduced-motion:** no wobble, no dial spin and no sparkles. Bolts change color instantly.
- **Sound:** none. It is not needed for a tool.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 비밀번호 몇 초 만에 뚫릴까? | How Fast Can It Be Cracked? |
| tabCheck / tabGen | 검사하기 / 만들기 | Check / Generate |
| fieldPh | 비밀번호를 입력해 보세요 | Type a password to test |
| show / hide | 보기 / 숨기기 | Show / Hide |
| emptyHint | 입력하면 바로 결과가 나와요. 입력은 이 기기 밖으로 나가지 않아요 | Results appear as you type. Nothing leaves this device. |
| realWarn | 실제로 쓰는 비밀번호는 넣지 않는 걸 추천해요 | We recommend not typing a password you actually use |
| headFast | GPU로 뚫는 데 약 | A GPU would need about |
| instant | 눈 깜짝할 새 | Instantly |
| forever | 사실상 영원히 | Practically forever |
| units | 초 / 분 / 시간 / 일 / 년 | seconds / minutes / hours / days / years |
| scenariosHead | 공격 방식별 예상 시간 | Estimated time by attack |
| breakdownHead | 어디가 약할까? | Where is it weak? |
| seg.common / seg.hanEng / seg.hangulWord / seg.date / seg.year / seg.sequence / seg.repeat / seg.random | 흔한 비번 / 한/영 전환: {word} / 한글 단어 / 날짜 / 연도 / 키보드 배열 / 반복 / 무작위 | Common password / Korean layout: {word} / Korean word / Date / Year / Keyboard run / Repeat / Random |
| lengthInfo | {n}자 · 약 {bits}비트 | {n} chars · about {bits} bits |
| tipsHead | 이렇게 하면 더 강해져요 | Make it stronger |
| genLength | 길이 {n} | Length {n} |
| genLower / genUpper / genDigit / genSymbol | 소문자 / 대문자 / 숫자 / 기호 | Lowercase / Uppercase / Digits / Symbols |
| genNew / genCopy / genCheck | 새로 만들기 / 복사 / 검사해 보기 | New / Copy / Check it |
| copied / copyFail | 복사했어요 / 복사하지 못했어요. 길게 눌러 직접 복사해 주세요 | Copied / Could not copy. Long-press to copy it yourself. |
| genUnavailable | 이 브라우저에서는 안전한 난수를 쓸 수 없어 만들기를 멈췄어요 | Secure random numbers are unavailable in this browser, so generation is disabled |
| genLocal | 이 기기에서만 만들어지고 어디에도 저장되지 않아요 | Made on this device and never stored |
| disclaimer | ※ 대략적인 추정치예요. 실제 보안을 보장하지 않아요 | * Rough estimates only. This does not guarantee real-world security. |

The tier, comparison, tip and scenario strings are listed in the tables above.

## localStorage (in try/catch, prefix `pct:`)

- `pct:genLen`: the last generator length, default "16"
- `pct:genSets`: the selected class flags as a 4-char string such as "1111"
- `pct:tab`: "check" or "gen"

Never store, log or put in the URL the typed password or the generated password. Do not write them to `sessionStorage` either.

## Edge cases

- **Empty field:** the grey vault, `emptyHint`, no chips, no tips.
- **Long input:** `maxlength` is 128. If 128 characters are pasted, the analysis still finishes in under 5 ms. Matchers cap the substring length they try at 20.
- **Emoji, Hangul and spaces:** count by code points. A space belongs to the symbol class. A lone surrogate counts as one "other" character.
- **IME:** while `isComposing` is true, skip the analysis and run it on `compositionend`.
- **Hangul passwords:** syllables add pool 2350. Hangul words get the `hangulWord` segment. Romanized-typing detection (`hanEng`) applies only to Latin letters.
- **Overlapping matches:** pick the longest; on ties use the priority order. `1q2w3e4r` must come out as one `sequence` or `common` chip, not 8 random ones.
- **Huge numbers:** compute in log space (`bits`, `log10(time)`) so values never become `Infinity`. Use the exponent format from 1e6 years upward.
- **Eye toggle:** toggling keeps the cursor position and focus. The default is hidden.
- **Leaving the page:** the field is cleared on `pagehide`. `autocomplete="off"` and `type="password"` discourage browsers from offering to save the password.
- **Generator toggles:** the last enabled class toggle is disabled so it cannot be turned off.
- **Clipboard:** use `navigator.clipboard.writeText`. Fall back to a hidden textarea with `execCommand('copy')`, then clear the textarea. If both fail, show the `copyFail` toast and select the output text.
- **Resize and rotation:** re-layout with CSS only. The analysis state is kept.
- **Blocked storage:** when localStorage is blocked, everything still works with the defaults.
- **`#demo` hash:** if `location.hash === '#demo'`, prefill `dkssud2027!!` with the eye toggle on, so QA thumbnails show the purple 한/영 전환: 안녕 chip, the orange year chip, a repeat chip and the 약함 tier. This is for QA only.

## Must not

- No network of any kind: no breach-lookup API, no "has this been leaked?" claim, no analytics. Stay under 150 KB.
- Never store, send or echo the password anywhere outside the field and the chips. It never goes into share text, the URL, the title or the console.
- No real brands, services, companies or real people in the word lists or the copy. Do not imitate the look or wording of any real password meter or any government security site.
- Never claim certainty ("100% 안전") or give a security guarantee. Always show `disclaimer`.
- Never use `Math.random` for the generator.
- No dialogs (alert, confirm, prompt), no `window.open`, no navigation. No sound.
- Do not mock users for weak passwords. The tone stays friendly ("이렇게 하면 더 강해져요"), never shaming.
