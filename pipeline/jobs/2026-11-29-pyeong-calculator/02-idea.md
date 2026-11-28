# Idea and spec: 평수 계산기 (㎡ ↔ 평 변환) / Pyeong ↔ m² Converter

Agent: Claude (opus). 오늘 리서치(01-research.md), play/ITEMS.md, play/ideas.md, 예시 spec(2026-11-20-year-end-receipt)을 읽고 작성했습니다.

## Concepts scored

점수는 1–5점이고 항목은 첫 10초 안에 주는 가치, 독창성, 한국 검색·공유 수요, HTML 한 파일로 만들 수 있는지입니다. 만점은 20점입니다.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **평수 계산기: ㎡와 평을 서로 바꾸고, 1평 격자로 실제 크기를 그려 줌** | **tools** | **4/2/5/5 = 16** | **채택**: 이사, 전월세, 청약 때문에 1년 내내 검색되는 키워드("평수 계산기", "㎡ 평 변환")이고 목록에 아직 없습니다. 단순 변환기에 그치지 않도록 1평 = 1.82m × 1.82m 격자 그림과 침대·주차 칸 비교를 붙였습니다. |
| 수도관 동파 막기: 한파 속 아파트 단면에서 수도꼭지를 똑똑 틀어 두고, 수도 요금과 얼어 터지는 배관 사이에서 균형을 잡는 게임 | games | 4/4/3/4 = 15 | 보류. 첫 한파 특보가 뜨는 날 내면 공감이 가장 큽니다. `ondol-pipe-puzzle`과는 소재(온돌과 동파)가 다르지만, 같은 주에 연달아 내지는 않습니다. |
| JPEG 압축 체험실: 품질 슬라이더를 내리면 8×8 블록 노이즈가 생기는 과정을 직접 보는 도구 | tech | 3/4/2/4 = 13 | 보류. 국내 검색 수요가 약합니다. 기술(tech) 카테고리 차례가 오면 다시 봅니다. |

중복 확인 결과는 다음과 같습니다. 기존 아이템과 queued 스펙 가운데 면적이나 평을 다루는 것은 없습니다. `room-landmark-card`는 가짜 장소명 인증샷이라 소재가 다르고, `annual-leave-bridge`와 `korean-age-calculator-2027`은 날짜·나이 계산입니다.

## Meta

- slug `pyeong-calculator`, category `tools`, kind `tool`, aspect `3/4`, date `2026-11-29`
- tags: ko `평수계산기`, `제곱미터`; en `pyeong`, `square-meters`
- title: ko `평수 계산기 (㎡ ↔ 평 변환)`; en `Pyeong ↔ m² Converter`
- desc ko: ㎡를 넣으면 평이, 평을 넣으면 ㎡가 바로 나와요. 가로×세로로 방 넓이를 재고, 1평 격자 그림과 침대·주차 칸 비교로 실제 크기를 눈으로 확인하세요.
- desc en: Type square meters or pyeong and get the other instantly. Measure a room by width × length and see its real size on a 1-pyeong grid.
- howto ko: ㎡ 칸이나 평 칸 중 아무 데나 숫자를 넣으세요. 다른 칸은 바로 바뀌어요. 방 크기를 알면 가로·세로(m)를 넣고, 59㎡·84㎡ 같은 버튼으로 자주 쓰는 크기를 바로 볼 수도 있어요. '결과 복사'로 공유하세요.
- howto en: Type in either the m² or the pyeong box and the other updates live. Enter width and length in meters to measure a room, or tap a preset like 59 m² or 84 m². Use "Copy result" to share.
- about ko: 1평은 400/121㎡(약 3.3058㎡)로, 가로세로 약 1.82m인 정사각형 넓이예요. 법정 단위는 ㎡이고 평은 관습적으로 쓰는 단위예요. 아파트에서 흔히 말하는 "34평" 같은 평형은 보통 공급면적 기준이라 전용면적으로 계산한 값보다 커요. 입력한 값은 이 기기 밖으로 나가지 않아요.
- about en: One pyeong is 400/121 m² (about 3.3058 m²), the area of a square about 1.82 m on each side. The legal unit in Korea is m², and pyeong is a traditional unit. Apartment sizes people quote, like "34 pyeong", usually count supply area, so they are larger than the exclusive area converted here. Nothing you type leaves this device.

## Pitch

밝은 종이 질감의 도면 패드 위에 입력 칸 두 개(㎡ ⇄ 평)가 크게 있고, 그 아래 캔버스에 입력한 넓이가 1평 격자와 함께 실제 비율로 그려집니다.

1. 숫자를 치는 즉시 반대쪽 칸이 바뀝니다. 계산 버튼은 없습니다.
2. 가로×세로(m)를 넣으면 넓이가 채워지고, 그림도 정사각형이 아니라 그 비율의 직사각형으로 바뀝니다.
3. 아래에 "퀸 침대 약 3.1개", "주차 칸 약 0.8칸" 같은 비교 줄이 나와 감을 잡게 해 줍니다.
4. "결과 복사"를 누르면 한 줄 요약이 복사되어 카톡에 바로 붙일 수 있습니다.

## Flow

화면은 하나뿐인 도구입니다. 시작 화면과 게임오버는 없습니다(rule 6은 게임에만 해당).

1. **처음 로드**
   - `pyc:last`가 있으면 그 ㎡ 값으로 채우고, 없으면 33㎡(약 10평)를 예시로 채웁니다.
   - 예시 값은 회색 placeholder가 아니라 실제 값으로 넣어서 첫 화면부터 그림이 보이게 합니다.
2. **입력**
   - ㎡ 칸에 입력하면 평 칸이 갱신되고, 평 칸에 입력하면 ㎡ 칸이 갱신됩니다. 마지막에 편집한 칸이 기준이 됩니다.
   - 가로·세로 칸 두 개가 모두 유효하면 ㎡ = 가로 × 세로로 계산해 ㎡·평 칸을 채우고, 모양은 직사각형이 됩니다.
   - ㎡나 평 칸을 직접 고치면 가로·세로 칸은 비우고 모양은 정사각형으로 돌아갑니다.
   - 프리셋 칩을 누르면 해당 값을 넣고, 가로·세로는 비웁니다.
3. **출력(실시간)**
   - 큰 결과 줄: "84㎡ = 25.41평" / "84 m² = 25.41 pyeong"
   - 캔버스 그림과 비교 줄 3개
   - 값이 바뀐 지 400ms 뒤(debounce) `pyc:last`에 저장합니다.
4. **복사**
   - "결과 복사"를 누르면 공유 텍스트를 복사하고 토스트를 띄웁니다.

## Controls

- **Pointer:** 입력 칸, 칩, 버튼은 모두 탭·클릭으로 조작합니다. 캔버스는 보기 전용입니다.
- **입력 칸:** `inputmode="decimal"`을 써서 휴대폰에서 숫자 키패드가 뜨게 합니다. Esc를 누르면 그 칸과 연동된 값을 모두 비웁니다.
- **입력 칸 밖에서 누르는 키:** C는 결과 복사, 1–6은 프리셋 칩 순서대로 선택입니다. 입력 칸에 포커스가 있으면 단축키를 무시합니다.
- **터치·레이아웃:** 버튼과 칩은 최소 44px입니다. 페이지 자체는 스크롤하지 않으며, 작은 화면에서는 비교 영역만 내부 스크롤(`touch-action: pan-y`)합니다.

## Screen layout (한 화면, 위에서 아래로)

1. **헤더:** 제목 "평수 계산기", 부제 "㎡ ↔ 평, 치는 순간 바로"
2. **변환 카드**
   - [ ㎡ 입력 ] ⇄ [ 평 입력 ]. 각각 단위 라벨이 붙고 글자는 28px bold입니다.
   - 좁은 화면(< 380px)에서는 두 칸을 위아래로 쌓고 ⇅ 아이콘을 씁니다.
3. **가로×세로 줄:** [가로 m] × [세로 m] = (자동) ㎡. 접힌 상태가 기본이고 "방 크기로 재기 ▾"를 누르면 펼쳐집니다.
4. **프리셋 칩(가로 스크롤 없이 줄바꿈)**
   - 전용 59㎡, 전용 84㎡, 전용 114㎡ (`㎡` 기준)
   - 10평, 20평, 30평 (`평` 기준)
5. **결과 줄:** "84㎡ = 25.41평". 값이 바뀔 때마다 120ms 동안 살짝 커졌다 돌아오는 pop 효과를 줍니다(reduced-motion이면 생략).
6. **캔버스 그림**
   - 넓이를 실제 비율의 도형으로 그리고, 그 위에 1평 격자를 겹칩니다.
   - 오른쪽 아래에 퀸 침대(1.5×2.0m) 실루엣을 같은 축척으로 하나 그려 크기 감을 줍니다. 침대가 도형보다 크면 그리지 않습니다.
   - 아래 캡션: "격자 한 칸 = 1평 (약 1.82m × 1.82m)". 격자 간격이 커지면 문구를 바꿉니다(아래 Grid rules).
7. **비교 줄 3개:** 퀸 침대, 주차 칸, 탁구대
   - 넓이가 1,000㎡ 이상이면 탁구대 줄 대신 축구장 줄을 보여 줍니다.
8. **공급면적 안내(작은 회색 글씨, 1줄):** "아파트 '○○평형'은 보통 공급면적 기준이라 이 값보다 커요"
9. **하단 바:** [결과 복사] [지우기]

## Math

- 상수: `M2_PER_PYEONG = 400 / 121` (약 3.305785), 1평 정사각형 한 변 = 20/11 m (약 1.8182m)
- 평 = ㎡ × 121 / 400 = ㎡ × 0.3025 (정확한 값)
- ㎡ = 평 × 400 / 121
- 표시: 소수 둘째 자리까지 반올림하고(`Math.round(x*100)/100`), 끝의 0은 지웁니다(25.40 → 25.4, 25.00 → 25). 천 단위 쉼표는 `toLocaleString(lang)`으로 넣습니다.
- 계산은 항상 반올림 전 원래 값으로 합니다. 반대쪽 칸에 표시된 반올림 값을 다시 읽어 계산하지 않으므로 값이 왕복하면서 틀어지지 않습니다.
- 가로×세로: ㎡ = w × h이며 w와 h는 각각 0.1–1000m입니다.

## Comparisons

| key | 기준 크기 | ko 문구 | en 문구 |
|---|---|---|---|
| bed | 퀸 침대 1.5 × 2.0m = 3.0㎡ | 퀸 침대 약 {n}개 | About {n} queen beds |
| parking | 일반 주차 칸 2.5 × 5.0m = 12.5㎡ | 주차 칸 약 {n}칸 | About {n} parking spaces |
| pingpong | 탁구대 2.74 × 1.525m = 4.1785㎡ | 탁구대 약 {n}개 | About {n} ping-pong tables |
| pitch | 축구장 105 × 68m = 7,140㎡ (1,000㎡ 이상일 때만 표시) | 축구장의 약 {p}% | About {p}% of a soccer pitch |

- n은 소수 첫째 자리까지 표시하고(`< 0.1`이면 "0.1개 미만 / less than 0.1"), p는 정수로 표시합니다.
- 각 줄 앞에 이모지를 붙입니다: 🛏️ 🚗 🏓 ⚽
- 이 크기들은 대략적인 비교용이라는 점을 캡션 "비교는 대략이에요"로 밝힙니다.

## Grid rules (canvas)

- 도형: 가로×세로 모드면 w×h, 아니면 한 변이 √㎡인 정사각형입니다. 캔버스 안쪽 여백 16px 안에 비율을 유지한 채 최대 크기로 맞춥니다.
- 격자 간격 k는 1평 셀의 배수이고 [1, 2, 5, 10, 20, 50, 100] 중 긴 변의 선 개수가 30개 이하가 되는 가장 작은 값을 씁니다.
  - k = 1이면 캡션은 "격자 한 칸 = 1평 (약 1.82m × 1.82m)"입니다.
  - k > 1이면 "격자 한 칸 = {k²}평 (약 {k×1.82}m × {k×1.82}m)"입니다.
- 도형 바깥에는 격자를 그리지 않고 clip합니다. 끝에 걸친 부분 칸도 그대로 보입니다.
- 도형 바깥 위쪽과 왼쪽에 치수 라벨을 붙입니다: "{w}m", "{h}m". 정사각형이면 "√ 약 {s}m"로 표시합니다.
- DPR은 최대 2로 제한하고, `resize` 때 상태를 기준으로 다시 그립니다. 애니메이션 루프는 없고 값이 바뀔 때만 그립니다.

## Visual design

- **Palette:** 배경 #f4f1ea(도면 종이), 잉크 #1f2a37, 도형 채움 #cfe3f5, 격자 선 #7aa7d1(1px, 60% alpha), 강조(버튼·결과 숫자) #2f6fde, 회색 #8a8f98
- **Type:** system-ui이고 숫자는 `font-variant-numeric: tabular-nums`로 맞춥니다.
- **Wide screens:** 가운데 정렬된 한 열이며 최대 폭은 520px입니다. 캔버스는 남은 높이를 채웁니다(flex: 1, 최소 160px).
- **320px 폭:** 측면 여백 12px, 입력 글자 24px, 비교 줄 14px. 칩은 줄바꿈합니다.
- **prefers-reduced-motion:** pop 효과를 끕니다.

## Copy text

- ko: `📐 {m2}㎡ = {py}평 (1평 = 3.3058㎡) · 퀸 침대 약 {bed}개 크기 · play.mesisi.net`
- en: `📐 {m2} m² = {py} pyeong (1 pyeong = 3.3058 m²) · about {bed} queen beds · play.mesisi.net`
- 가로×세로 모드면 앞에 `{w}m × {h}m → `를 붙입니다.
- `navigator.clipboard.writeText`를 쓰고, 실패하면 숨긴 textarea와 `execCommand('copy')`로 대신합니다. 성공·실패 모두 토스트로 알리고 alert는 쓰지 않습니다.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 평수 계산기 | Pyeong ↔ m² Converter |
| sub | ㎡ ↔ 평, 치는 순간 바로 | m² ↔ pyeong, as you type |
| m2Label | 제곱미터 (㎡) | Square meters (m²) |
| pyLabel | 평 | Pyeong |
| m2Ph / pyPh | 예: 84 / 예: 25.4 | e.g. 84 / e.g. 25.4 |
| dimToggle | 방 크기로 재기 ▾ | Measure by width × length ▾ |
| widthPh / lengthPh | 가로 (m) / 세로 (m) | Width (m) / Length (m) |
| presetExcl | 전용 {n}㎡ | {n} m² exclusive |
| presetPy | {n}평 | {n} pyeong |
| resultLine | {m2}㎡ = {py}평 | {m2} m² = {py} pyeong |
| gridCap1 | 격자 한 칸 = 1평 (약 1.82m × 1.82m) | One cell = 1 pyeong (about 1.82 m × 1.82 m) |
| gridCapK | 격자 한 칸 = {a}평 (약 {s}m × {s}m) | One cell = {a} pyeong (about {s} m × {s} m) |
| side | 한 변 약 {s}m | About {s} m per side |
| bed / parking / pingpong / pitch | (Comparisons 표 참고) | (see Comparisons) |
| lessThan | 0.1개 미만 | less than 0.1 |
| approxNote | 비교는 대략이에요 | Comparisons are approximate |
| supplyNote | 아파트 '○○평형'은 보통 공급면적 기준이라 이 값보다 커요 | Quoted apartment sizes usually count supply area, so they run larger than this |
| emptyHint | 숫자를 넣으면 크기를 그려 드려요 | Type a number to see it drawn to scale |
| invalid | 0보다 큰 숫자를 넣어 주세요 | Please enter a number above 0 |
| tooBig | 100,000㎡까지만 계산해요 | Up to 100,000 m² only |
| copy / clear | 결과 복사 / 지우기 | Copy result / Clear |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |

## localStorage (try/catch 안에서, prefix `pyc:`)

- `pyc:last`: 마지막 ㎡ 값(숫자 문자열). 가로×세로 모드였다면 `"w,h"` 형태로 저장하고 복원할 때 같은 모드로 엽니다.

나머지는 저장하지 않습니다. 저장소가 막혀 있어도 기본값 33㎡로 정상 동작합니다.

## Edge cases

- **입력 정리:** 앞뒤 공백, 천 단위 쉼표, 전각 숫자(０-９)와 전각 마침표를 정리한 뒤 `Number`로 바꿉니다. 단위 글자("㎡", "m2", "평")가 붙어 있으면 떼어 냅니다.
- **잘못된 입력:** 빈칸이면 다른 칸도 비우고 캔버스에 emptyHint를 보여 줍니다. 0, 음수, NaN이면 칸 아래에 invalid 문구를 빨간색으로 띄우고, 반대쪽 칸과 그림은 마지막 유효 값을 유지합니다.
- **상한:** 100,000㎡(약 30,250평)보다 크면 tooBig 문구를 띄우고 그 값은 반영하지 않습니다.
- **아주 작은 값:** 0.01㎡ 같은 값도 계산합니다. 평이 0.01 미만이면 "0.01 미만 / < 0.01"로 표시합니다. 침대보다 작은 도형에는 침대 실루엣을 그리지 않습니다.
- **편집 충돌 방지:** 반대쪽 칸을 갱신할 때 그 칸이 지금 포커스된 칸이면 덮어쓰지 않습니다. 그래야 커서가 튀지 않습니다.
- **가로×세로:** 하나만 채워져 있으면 계산하지 않고 기존 값을 유지합니다.
- **resize:** 상태를 바탕으로 캔버스만 다시 그리고, 입력값은 건드리지 않습니다.
- **#demo:** `location.hash === '#demo'`이면 저장값을 무시하고 84㎡로 시작합니다. QA 썸네일 전용입니다.
- **언어:** `?lang=` 값이 없으면 `navigator.language`를 따릅니다. 숫자 형식(쉼표)은 언어에 맞춥니다.

## Must not

- 네트워크는 어떤 형태로도 쓰지 않습니다. 외부 지도나 부동산 API도 쓰지 않습니다.
- 공급면적이나 평형을 추정 계산하지 않습니다. 단지마다 다르기 때문에 안내 문구 한 줄로만 다룹니다.
- 집값, 평당가, 대출, 청약 가점 같은 돈 관련 계산이나 투자 조언은 넣지 않습니다.
- 실제 아파트 브랜드, 단지명, 부동산 플랫폼의 이름이나 화면을 흉내 내지 않습니다.
- 계산 버튼을 두지 않습니다. 결과는 항상 실시간으로 나옵니다.
- alert, confirm, prompt, window.open, 페이지 이동을 쓰지 않습니다. 소리는 없습니다.
- 페이지 전체가 스크롤되지 않게 합니다.
