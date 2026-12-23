---
title: 프로필 및 계정
description: Nora 프로필로 같은 사이트에서 여러 계정을 사용하고, 사이트마다 세션을 분리하고, 로그인 없이 둘러보는 방법.
sidebar:
  order: 3.6
---
프로필마다 쿠키와 사이트 데이터가 따로 저장됩니다. 한 프로필에서 첫 번째 계정에, 다른 프로필에서 두 번째 계정에 로그인하면 둘 다 로그인 상태로 유지됩니다. 로그인하지 않은 프로필을 따로 둘 수도 있습니다.

## 프로필 추가하기

**설정 → 프로필 및 세션**을 열고 **+** 버튼을 탭하세요. 탭을 구분할 수 있도록 프로필에 이름과 색상을 지정하세요.

각 프로필 옆의 **⋮** 메뉴에서 다음 작업을 할 수 있습니다.

- **편집:** 이름이나 색상을 바꿉니다.
- **프로필 쿠키 내보내기:** 프로필의 쿠키를 파일로 저장합니다. 파일에 로그인 세션이 들어 있을 수 있으니 다른 사람에게 공개하지 마세요.
- **데이터 삭제:** 이 프로필의 모든 사이트에서 로그아웃하고 프로필의 탭을 닫습니다.
- **삭제:** 프로필과 그 데이터 및 탭을 제거합니다. Default 프로필은 삭제할 수 없습니다.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">프로필 및 세션</h2>
    <p class="screenshot-card__body">
      프로필 목록과 그 아래의 세션 설정입니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="프로필 4개와 ‘사이트당 하나의 프로필 사용’, ‘로그인 안내 숨기기’가 표시된 Nora의 ‘프로필 및 세션’ 설정" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">프로필 선택하기</h2>
    <p class="screenshot-card__body">
      새 탭 상단에서 프로필을 고른 다음 사이트를 여세요.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="사이트 목록 위에 ‘자동’, Default, Work, Personal 프로필이 표시된 Nora의 새 탭 페이지" />
    </div>
  </figure>
</div>

## 탭에서 사용할 프로필 선택하기

- **새 탭:** 사이트를 열기 전에 페이지 상단에서 프로필을 고르세요.
- **이미 열려 있는 탭:** **⋮** 메뉴에서 **프로필에서 다시 열기**를 선택하세요. 데스크톱에서는 탭 메뉴에 있습니다.
- **페이지의 링크:** 링크를 길게 누르고 **프로필에서 열기**를 선택하세요.

탭에서 연 링크는 그 탭의 프로필에서 열립니다.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">프로필에서 다시 열기</h2>
    <p class="screenshot-card__body">
      현재 페이지를 다른 계정으로 전환합니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Bluesky 페이지에 대해 Default가 선택된 Nora의 ‘프로필에서 탭 다시 열기’ 창" />
    </div>
  </figure>
</div>

## 모든 사이트를 자동으로 분리하기

**설정 → 프로필 및 세션**에서 **사이트당 하나의 프로필 사용** 설정을 켜면 프로필을 직접 만들지 않아도 사이트마다 별도의 세션이 생깁니다. 기본적으로 꺼져 있습니다.

이 설정을 켜면 새 탭은 **자동**을 사용합니다. 사이트에서 연 링크는 다른 사이트로 이어지더라도 원래 사이트의 세션에서 열립니다. 어떤 탭에서든 직접 만든 프로필을 고를 수도 있습니다.

**자동 프로필 관리**를 탭하면 이러한 세션을 확인하고 더 이상 필요 없는 세션을 삭제할 수 있습니다. 세션을 삭제하면 해당 사이트에서 로그아웃됩니다.

## 로그인 없이 둘러보기

**설정 → 프로필 및 세션**에서 **로그인 안내 숨기기** 설정을 켜세요. 그러면 Nora가 Facebook, Instagram, Threads, Tumblr, X에서 로그인 및 앱에서 열기 안내를 숨기는 Anonymous 프로필을 추가합니다. 다른 프로필은 바뀌지 않습니다.

이 프로필에서는 Instagram이 데스크톱 사이트로 열리므로 공개 계정의 게시물을 계속 스크롤하고 재생할 수 있습니다. 이 방식으로 잘 작동하지 않는 사이트가 있으면 해당 사이트의 **⋮** 메뉴에서 **이 사이트에서 로그인 안내 숨기기** 옵션을 끄세요.

공개 게시물을 찾으려면 **⋮ → 도구 → 검색**을 열고 **공개 게시물 검색**을 사용하세요. DuckDuckGo를 통해 한 번에 한 네트워크를 검색합니다.

이 모드는 안내만 숨깁니다. IP 주소를 숨기거나 비공개 계정을 볼 수 있게 해 주지는 않습니다.

## 쿠키로 로그인하기

일부 사이트는 앱 안에서의 로그인을 거부합니다. 그런 경우 데스크톱 브라우저에서 세션을 복사하세요.

1. 컴퓨터에서 사이트에 로그인하세요. 그런 다음 브라우저의 개발자 도구에서 페이지 요청의 `Cookie` 헤더를 복사하거나, 브라우저 확장 프로그램으로 `cookies.txt` 파일을 내보내세요.
2. Nora에서 같은 사이트를 탭으로 여세요.
3. **⋮ → 도구 → 사이트 데이터**를 열고 **쿠키 주입**을 탭하세요.
4. 프로필을 선택한 다음 헤더를 붙여넣거나 파일을 가져오세요.

이 쿠키를 가진 사람은 누구나 내 계정을 사용할 수 있습니다. 쿠키를 공유하지 말고, 작업이 끝나면 복사본을 삭제하세요.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">사이트 데이터</h2>
    <p class="screenshot-card__body">
      열려 있는 사이트의 쿠키를 내보내거나 주입하거나 지웁니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="‘cookies.txt 내보내기’, ‘쿠키 주입’, ‘사이트 데이터 삭제’ 버튼이 있는 Nora의 ‘사이트 데이터’ 도구" />
    </div>
  </figure>
</div>
