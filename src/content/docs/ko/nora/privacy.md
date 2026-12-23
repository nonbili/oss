---
title: 개인정보 보호 및 차단
description: Nora의 광고 및 추적기 차단, 링크 정리, WebRTC 유출 방지, 프록시 설정.
sidebar:
  order: 3.7
---
Nora는 기본적으로 광고와 추적기를 차단하고, 링크를 정리하며, WebRTC IP 유출을 막습니다. 프록시는 원할 때만 사용하면 됩니다.

## 광고 및 추적기 차단하기

**설정 → 환경설정**의 **네트워크 차단 목록 활성화**는 알려진 광고 및 추적 서버로 가는 요청을 차단합니다. EasyList, EasyPrivacy, Brave의 목록을 사용하며 기본적으로 켜져 있습니다. 최신 규칙을 받으려면 **차단 목록 업데이트**를 탭하세요.

페이지가 작동하지 않으면 해당 페이지의 **⋮** 메뉴에서 **이 사이트에서 광고 차단**을 끄세요. 데스크톱에서는 탭 메뉴에 있습니다. 다른 사이트에서는 차단이 계속 유지됩니다.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">환경설정</h2>
    <p class="screenshot-card__body">
      차단 목록, WebRTC, 프록시 설정은 페이지 끝에 있습니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="‘네트워크 차단 목록 활성화’와 ‘WebRTC IP 유출 방지’가 켜져 있고 ‘프록시 사용’이 꺼져 있는 Nora의 ‘환경설정’" />
    </div>
  </figure>
</div>

## 링크에서 추적 정보 제거하기

링크를 열거나 공유하거나 복사할 때 Nora가 `fbclid`, `igsh`, `utm_source` 같은 추적 매개변수를 제거합니다. 따로 켤 필요는 없습니다.

## WebRTC 유출 막기

사이트는 브라우저 통화에 쓰이는 기술인 WebRTC를 이용해, 프록시나 VPN을 사용하는 중에도 실제 IP 주소를 알아낼 수 있습니다. **WebRTC IP 유출 방지** 설정은 이를 막아 주며 기본적으로 켜져 있습니다.

대부분의 통화는 그대로 작동합니다. 통화가 연결되지 않으면 **설정 → 환경설정**에서 이 설정을 끄고 페이지를 새로고침하세요.

## 프록시 사용하기

Android와 iOS에서는 **설정 → 환경설정**에서 **프록시 사용**을 켜고 HTTP 또는 SOCKS 프록시 정보를 입력하세요. 여는 사이트와 피드에 적용됩니다. 데스크톱 앱에는 이 설정이 없습니다.

- 사용자 이름과 비밀번호는 기기에만 저장되며 백업이나 동기화에 포함되지 않습니다.
- Android에서는 사용자 이름과 비밀번호가 설정되어 있는 동안 기기의 다른 앱이 프록시 연결을 사용할 수 있습니다.
- iOS 16은 HTTP 프록시만 지원하며 피드에만 적용됩니다. 그 밖의 모든 경우에는 iOS 17 이상이 필요합니다.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">프록시</h2>
    <p class="screenshot-card__body">
      호스트와 포트를 입력하세요. 사용자 이름과 비밀번호는 선택 사항입니다.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="HTTP 및 SOCKS 유형과 호스트, 포트, 사용자 이름, 비밀번호 입력란이 있는 Nora의 프록시 설정" />
    </div>
  </figure>
</div>

## 사이트 데이터 지우기

한 사이트에서 로그아웃하고 그 데이터를 제거하려면 사이트를 열고 **⋮ → 도구 → 사이트 데이터 → 사이트 데이터 삭제**를 선택하세요. 현재 프로필에만 영향을 줍니다. 프로필 전체를 지우려면 [프로필 및 계정](/ko/nora/profiles/)을 참고하세요.
