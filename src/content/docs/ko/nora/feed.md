---
title: 피드
description: Nora에 내장된 피드 리더로 여러 소셜 네트워크의 계정을 하나의 시간순 타임라인에서 팔로우하세요.
sidebar:
  order: 3.5
---
피드는 선택한 계정의 새 게시물을 8개 소셜 네트워크에서 모아 최신순으로 보여줍니다. 상당수는 로그인하지 않고도 팔로우할 수 있습니다.

피드는 Android, iOS, 데스크톱에서 사용할 수 있습니다. 새 탭 페이지나 Nora의 **⋮** 메뉴에서 여세요.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">피드</h2>
    <p class="screenshot-card__body">
      모든 소스의 게시물을 한곳에서 봅니다. 아직 보지 않은 게시물에는 점이 표시됩니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline.webp" width="1080" height="2220" alt="Bluesky와 Mastodon 계정의 게시물을 하나의 타임라인에 보여주는 Nora의 피드" />
    </div>
  </figure>
</div>

## 팔로우할 수 있는 대상

Nora에서는 팔로우하는 계정이나 커뮤니티를 **소스**라고 부릅니다.

| 네트워크 | 소스 |
| --- | --- |
| Bluesky, Instagram, Threads, TikTok, X | 프로필 |
| Mastodon | 모든 서버의 프로필 |
| Reddit | 서브레딧 및 사용자 프로필 |
| Facebook | 페이지, 프로필, 그룹 |

대부분의 Facebook 프로필과 모든 그룹은 로그인한 계정에만 게시물을 보여줍니다. [내 로그인 사용하기](#내-로그인-사용하기)를 참고하세요.

## 소스 추가하기

**페이지에서:** 탭에서 프로필이나 커뮤니티를 연 다음 **⋮** 메뉴에서 **@… 지켜보기**를 선택하세요. 데스크톱에서는 **@… 지켜보기**가 탭 메뉴에 있습니다. 다시 선택하면 지켜보기가 해제됩니다.

**링크로:** 피드에서 상단의 타임라인 이름을 탭하고 **소스 추가**를 선택하세요. 프로필 링크를 한 줄에 하나씩 붙여넣으면 추가하기 전에 Nora가 어떤 링크를 인식했는지 보여줍니다.

**파일로:** 같은 메뉴에서 **소스 관리**를 연 다음 **⋮ → 소스 가져오기…** 항목을 선택하세요. OPML 파일이나 프로필 링크가 한 줄에 하나씩 적힌 `.txt` 파일을 가져올 수 있습니다. OPML 폴더는 타임라인이 됩니다. 위에 나온 네트워크의 링크만 가져오며, 다른 RSS 피드는 건너뜁니다.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">지켜보기</h2>
    <p class="screenshot-card__body">
      현재 탭에 열려 있는 프로필을 지켜봅니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/watch-menu.webp" width="1080" height="2220" alt="Bluesky 프로필에서 연 Nora의 점 세 개 메뉴. ‘@bsky.app 지켜보기’가 꺼져 있음" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">소스 추가</h2>
    <p class="screenshot-card__body">
      여러 프로필 링크를 한 번에 붙여넣습니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/add-sources.webp" width="1080" height="2220" alt="붙여넣은 링크 3개가 Bluesky, Mastodon, Reddit 소스로 인식된 ‘소스 추가’ 대화상자" />
    </div>
  </figure>
</div>

## 타임라인으로 소스 정리하기

타임라인을 사용하면 친구, 뉴스, 취미를 따로 볼 수 있습니다. 피드 상단의 타임라인 이름을 탭해 타임라인을 전환하거나 **새 타임라인**을 선택해 새로 만드세요.

소스는 한 번에 하나의 타임라인에만 속합니다. 다른 타임라인에 추가하면 그쪽으로 옮겨집니다. **모든 소스**에는 항상 모든 것이 표시됩니다.

**타임라인 설정**에서 타임라인의 이름, 이모지, 소스, 알림, 확인 빈도를 바꿀 수 있습니다. 타임라인을 삭제해도 소스는 **모든 소스**에 남습니다.

새 탭 페이지에서 타임라인을 바로 열려면 해당 타임라인으로 전환한 뒤 타임라인 메뉴에서 **새 탭 페이지에 고정**을 선택하세요.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">타임라인 메뉴</h2>
    <p class="screenshot-card__body">
      타임라인을 전환하거나 소스를 추가하거나 설정을 엽니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline-menu.webp" width="1080" height="2220" alt="‘모든 소스’, Design, Tech, Visuals가 나열되고 그 아래에 소스 및 설정 작업이 있는 피드의 타임라인 메뉴" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">타임라인 설정</h2>
    <p class="screenshot-card__body">
      타임라인에 넣을 소스를 체크하세요.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline-settings.webp" width="1080" height="2220" alt="알림이 켜져 있고 확인 주기가 30분이며 소스 3개가 체크된 Design 타임라인의 ‘타임라인 설정’" />
    </div>
  </figure>
</div>

## 게시물 읽기와 미디어 둘러보기

- **원본 열기:** 게시물을 탭하면 해당 사이트에서 열리며, 거기서 답글을 읽거나 반응을 남길 수 있습니다.
- **한 소스만 보기:** 작성자의 이름이나 아바타를 탭하거나 상단 줄에서 소스를 고르세요.
- **미디어만 보기:** 그리드 버튼을 탭하면 사진이나 동영상이 있는 게시물만 표시됩니다. 이 선택은 타임라인마다 기억됩니다.
- **미디어 저장하기:** 사진이나 동영상을 전체 화면으로 열어 저장하거나, 게시물의 **⋮** 메뉴에서 **미디어 저장**을 선택하세요.
- **확대/축소:** 모바일에서는 두 손가락을 벌리거나 오므리고, 데스크톱에서는 `Ctrl`/`Cmd` 키를 누른 채 스크롤하세요.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">사진과 동영상</h2>
    <p class="screenshot-card__body">
      그리드에는 미디어가 있는 게시물만 표시됩니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/media-grid.webp" width="1080" height="2220" alt="사진과 동영상 게시물을 3열 그리드로 보여주는 피드" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">소스 하나</h2>
    <p class="screenshot-card__body">
      핸들 옆의 화살표를 탭하면 마지막으로 확인한 시간을 볼 수 있습니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/source-details.webp" width="1080" height="2220" alt="Bluesky 소스 하나만 표시한 피드. 마지막 확인, 최신 게시물, 확인 주기, 계정, 알림 상태가 보임" />
    </div>
  </figure>
</div>

## 확인 및 알림 시점 선택하기

Nora는 기본적으로 각 소스를 한 시간에 한 번 확인합니다. **확인 주기**에서 15분마다부터 하루에 한 번까지 선택할 수 있습니다.

알림은 기본적으로 꺼져 있습니다. **새 게시물 알림 받기**를 켜면 알림을 받을 수 있습니다.

둘 다 세 가지 수준에서 설정할 수 있으며, 가장 구체적인 설정이 우선합니다.

1. **소스 하나:** 피드에서 소스를 선택한 다음 해당 소스의 **⋮** 메뉴를 여세요.
2. **타임라인 하나:** **타임라인 설정**을 여세요.
3. **전체:** **전체 피드 설정**을 여세요.

Android와 iOS에서는 백그라운드 확인 시점을 시스템이 결정하므로 게시물과 알림이 늦게 도착할 수 있습니다. TikTok 소스는 Nora가 열려 있을 때만 확인합니다. 데스크톱에서는 최소화된 상태에서도 Nora가 실행 중인 동안 계속 확인합니다.

## 내 로그인 사용하기

**전체 피드 설정**의 **내 로그인 사용**은 기본적으로 켜져 있습니다. [Nora 프로필](/ko/nora/features/#계정-격리)에서 X, Instagram, Reddit 또는 Facebook에 로그인되어 있으면 피드는 같은 네트워크의 소스를 확인할 때 그 계정을 사용합니다. 이렇게 하면 업데이트가 더 안정적이지만, 어떤 계정을 팔로우하는지 사이트가 알 수 있습니다.

프로필이 두 개 이상이면 네트워크마다 사용할 프로필을 고를 수 있습니다. 계정 없이 모든 소스를 확인하려면 **내 로그인 사용**을 끄세요. 익명 프로필은 사용되지 않습니다.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">전체 피드 설정</h2>
    <p class="screenshot-card__body">
      모든 소스의 기본값과 네트워크별로 사용할 계정입니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/feed-settings.webp" width="1080" height="2220" alt="확인 주기, 소스당 보관할 게시물 수, ‘내 로그인 사용’, 네트워크별 계정 선택이 있는 ‘전체 피드 설정’ 화면" />
    </div>
  </figure>
</div>

## 소스가 업데이트되지 않을 때

피드에서 소스를 선택하고 핸들 옆의 화살표를 탭하면 마지막 확인 시간과 오류를 볼 수 있습니다.

- **사이트에서 로그인을 요구한 경우:** 아무 Nora 프로필에서나 해당 사이트에 로그인하고 **내 로그인 사용**을 켜 두세요.
- **사이트에서 요청 속도를 줄이라고 한 경우:** Nora가 한 시간 뒤에 다시 시도합니다. **확인 주기**를 더 길게 설정하면 이런 일이 줄어듭니다.
- **Instagram이 계속 실패하는 경우:** **imginn에서 Instagram 읽기**를 **Instagram 실패 시** 또는 **먼저 사용, 이후 Instagram**으로 설정하세요. 이 방법은 Nora가 열려 있을 때만 작동하며, imginn에서 로봇이 아님을 확인하라고 요청할 수 있습니다.
- **X가 계속 실패하는 경우:** **Nitter에서 X 읽기**를 **X 실패 시** 또는 **먼저 사용, 이후 X**로 설정한 다음 Nitter 인스턴스를 하나 이상 추가하세요.

두 대안 모두 기본적으로 꺼져 있으며 **전체 피드 설정**에 있습니다. 제3자가 운영하므로 Nora가 어떤 프로필을 요청하는지 운영자가 볼 수 있습니다.

## 소스 관리 및 백업하기

**소스 관리**에는 팔로우하는 모든 항목이 표시됩니다. 검색하거나 네트워크별로 필터링하거나 정렬하거나 소스를 제거할 수 있습니다. 소스를 제거하면 해당 게시물도 피드에서 제거됩니다.

소스를 다른 곳으로 옮기려면:

- **OPML:** **소스 관리**에서 **⋮ → 소스 내보내기…** 항목을 선택하세요. 타임라인은 폴더가 됩니다.
- **설정 백업:** **설정 → 백업**에서 내보내면 소스와 타임라인도 포함됩니다.
- **동기화:** Nora의 선택 기능인 동기화를 켜면 소스와 타임라인이 여러 기기에서 동기화됩니다. 알림 설정은 각 기기에만 유지됩니다.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">소스 관리</h2>
    <p class="screenshot-card__body">
      각 행에는 최신 게시물과 마지막으로 성공한 확인이 표시됩니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/manage-sources.webp" width="1080" height="2220" alt="소스 8개와 검색, 정렬, 네트워크 필터가 있는 ‘소스 관리’ 화면" />
    </div>
  </figure>
</div>

## 저장 공간 및 기타 설정

다음 설정은 **전체 피드 설정**에 있습니다.

- **소스당 보관할 게시물 수:** 기본값은 100개이며 최대 1,000개까지 설정할 수 있습니다. 오래된 게시물은 제거됩니다.
- **미디어 저장 공간:** 기본값은 최대 1GB입니다. 가장 오래된 게시물의 미디어부터 제거되며, 모두 제거하려면 **미디어 삭제**를 선택하세요.
- **Wi-Fi에서만 미디어 다운로드:** 기본적으로 켜져 있습니다. 모바일 데이터에서는 사진과 동영상을 미리 불러오지 않고 볼 때 불러옵니다.
- **Instagram Reels 포함:** 끄면 사진과 캐러셀은 그대로 두고 릴스만 숨깁니다.
- **새 탭 페이지에 피드 표시:** 끄면 바로가기가 숨겨집니다.

## 피드 끄기

**설정 → 환경설정**에서 **피드**를 끄세요. Nora가 소스 확인을 중단하고 열려 있는 피드 탭을 닫습니다. 소스는 그대로 보관되므로 다시 켜면 이어서 사용할 수 있습니다.
