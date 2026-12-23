---
title: 사용자 지정 스타일 및 스크립트
description: Nora에서 소셜 사이트의 일부를 숨기고 나만의 CSS와 JavaScript를 추가하는 방법.
sidebar:
  order: 8
---
Nora에는 주의를 분산시키는 요소를 숨기는 스위치가 있습니다. 어떤 사이트에든 나만의 CSS와 JavaScript를 추가할 수도 있습니다.

## 기본 제공 옵션 사용하기

**설정 → 서비스**를 여세요. 각 사이트의 옵션은 사이트 이름 아래에 표시됩니다.

- **Facebook:** 피드를 숨깁니다.
- **Reddit:** 게임 게시물을 숨기거나, Android와 iOS에서 이전 버전 Reddit으로 엽니다.
- **X:** 홈 타임라인 탭, Grok, 추천, 반응 수를 숨깁니다. **팔로잉**에서 시작하거나 검색 결과를 최신순으로 먼저 표시할 수도 있습니다.

Nora를 설치하면 **스크롤 시 X 하단 네비게이션 바 숨기기**만 켜져 있습니다. 여기에서 사이트를 꺼서 새 탭 페이지에서 제거할 수도 있습니다.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">서비스</h2>
    <p class="screenshot-card__body">
      사이트별 옵션입니다. X의 옵션이 가장 많습니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="‘X의 Grok UI 숨기기’와 ‘X 반응 수 숨기기’를 비롯한 X용 스위치가 표시된 Nora의 ‘서비스’ 설정" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">사용자 스타일 및 스크립트</h2>
    <p class="screenshot-card__body">
      직접 추가한 스타일과 스크립트를 켜거나 끕니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="예시 사용자 지정 스타일과 스크립트가 각각 스위치와 함께 표시된 Nora의 ‘사용자 스타일 및 스크립트’ 페이지" />
    </div>
  </figure>
</div>

## 스타일 추가하기

1. **설정 → 사용자 스타일 및 스크립트**를 열고 **스타일 추가**를 탭하세요.
2. 이름을 입력하고 **호스트 글롭 (Host globs)** 항목에 적용할 사이트를 입력하세요.
3. CSS를 작성하거나 **CSS 가져오기**를 선택해 파일을 불러오세요.
4. **미리보기**를 탭해 현재 탭에서 시험해 본 다음 저장하세요.

예를 들어 다음 CSS는 X 게시물의 이미지를 숨깁니다.

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">사용자 지정 스타일 편집</h2>
    <p class="screenshot-card__body">
      사이트를 고르고, 일부 페이지를 제외하고, 결과를 미리 볼 수 있습니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="이름, 호스트 글롭, 제외 경로, CSS 입력란이 있는 Nora의 사용자 지정 스타일 편집기" />
    </div>
  </figure>
</div>

## 적용할 위치 선택하기

여러 항목은 쉼표로 구분하세요.

| **호스트 글롭 (Host globs)** | 일치하는 대상 |
| --- | --- |
| `reddit.com` | `reddit.com`. 스타일은 `www.reddit.com`에도 적용되지만 스크립트는 적용되지 않습니다. |
| `*.reddit.com` | `www.reddit.com`, `old.reddit.com` 등 모든 하위 도메인 |

해당 사이트의 일부 페이지를 제외하려면 **제외 경로**를 사용하세요. Nora는 각 항목을 주소의 경로와 쿼리 전체와 비교하며, `*`는 모든 문자열과 일치합니다.

| **제외 경로** | 제외되는 대상 |
| --- | --- |
| `/groups/*` | `/groups/` 아래의 모든 페이지 |
| `*search_results*` | 경로나 쿼리에 `search_results`가 있는 모든 페이지 |

## 스크립트 추가하기

같은 페이지에서 **스크립트 추가**를 탭하세요. 스크립트는 일치하는 페이지가 로드될 때마다 한 번 실행됩니다. 현재 탭에서 시험해 보려면 **실행**을 탭하세요.

**툴바에 고정**을 사용하면 일치하는 사이트의 툴바에 스크립트 버튼이 추가되어 필요할 때 실행할 수 있습니다.

사용자 스크립트 파일을 가져올 수도 있습니다. Nora는 스크립트의 이름, `@match` 및 `@include` 사이트, 제외 항목을 읽습니다. `@match`에서는 경로를 제외한 사이트 부분만 사용합니다. 일부 사용자 스크립트에 필요한 `GM_` 함수는 제공하지 않으므로 그런 스크립트는 작동하지 않을 수 있습니다.

사이트 안에서 이동하는 동안 계속 실행되는 스크립트는 `noraUserScript.isExcluded()`를 호출해 현재 페이지에서 일시중지해야 하는지 확인할 수 있습니다.

스크립트는 일치하는 사이트의 모든 내용을 읽고 변경할 수 있으며, 그 사이트의 내 계정도 예외가 아닙니다. 신뢰할 수 있는 스크립트만 추가하세요.

## 제대로 작동하지 않을 때

사이트는 자주 바뀌며, 그때 스타일이나 스크립트가 작동하지 않을 수 있습니다. 스타일과 스크립트를 하나씩 꺼 보면서 원인을 찾으세요. 한 사이트에만 적용되는 짧은 규칙이 가장 고치기 쉽습니다.
