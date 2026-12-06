---
title: "NouTube 0.7.12, Android 재생 컨트롤 순서 변경 지원"
description: "Android에서 재생 컨트롤을 원하는 위치에 배치하고, Opus 다운로드에 커버 아트를 유지하며, 26개 앱 언어 중에서 선택하세요."
date: 2026-12-06
product: noutube
---

NouTube 0.7.12에서는 **재생 속도**와 **동영상 화질**을 Android 툴바 앞쪽에 배치해 시청 중 손쉽게 조작할 수 있습니다. 이번 업데이트는 Android의 Opus 다운로드에 커버 아트를 추가하고, NouTube의 지원 언어를 26개로 늘립니다.

## 재생 컨트롤을 손닿는 곳에 배치하기

Android에서 **설정 → 모양 → 툴바 버튼**을 엽니다. **재생 속도**와 **동영상 화질**을 목록 맨 위로 드래그하면 동영상을 볼 때 툴바의 가장 앞쪽에 표시됩니다. 같은 목록에서 **수면 타이머**, **대기열**, **고정된 스크립트**의 순서도 변경할 수 있습니다.

툴바를 옆으로 스와이프하면 더 많은 버튼에 접근할 수 있습니다. 스크롤할 버튼이 더 있을 때는 가장자리가 흐리게 표시됩니다. 기본 설정에서는 재생 컨트롤이 끝에 배치되어 있어, 재생 컨트롤이 나타나고 사라져도 탐색 버튼의 위치가 고정됩니다.

![툴바 버튼 아래 처음 두 줄에 재생 속도와 동영상 화질이 활성화되어 있고 오른쪽에 드래그 핸들이 표시된 Android 모양 설정](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "재생 속도와 동영상 화질을 툴바 버튼 맨 위로 드래그하세요.")
![세로 모드에서 Big Buck Bunny를 재생 중인 NouTube 시청 페이지. 툴바 앞쪽에 1x 속도와 자동 화질이 표시되고 스크롤 가능한 버튼 위에 흐린 가장자리가 보임](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "시청 페이지 툴바에 속도와 화질이 먼저 표시되며, 흐린 가장자리를 통해 옆으로 스크롤할 버튼이 더 있음을 알 수 있습니다.")

## Opus 다운로드에 커버 아트 유지하기

Android에서 오디오를 Opus 형식으로 다운로드하면 NouTube가 트랙 메타데이터와 동영상 썸네일을 `.opus` 파일에 포함합니다. 호환되는 오디오 플레이어에서 파일을 열면 제목과 커버 아트가 표시됩니다.

![로컬에 다운로드한 Big Buck Bunny Opus 파일을 포함된 썸네일 아트워크, 트랙 제목, Blender 아티스트 태그와 함께 표시하는 VLC 오디오 플레이어](/blog/noutube-0-7-12/android-opus-cover-art.webp "다운로드한 .opus 파일을 VLC에서 열면 포함된 커버 아트와 트랙 메타데이터가 표시됩니다.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## 채널별로 커뮤니티 게시물 필터링하기

이미 차단한 채널이 있다면, 이제 NouTube가 YouTube 피드에서 해당 채널의 동영상뿐 아니라 커뮤니티 게시물과 투표도 함께 숨깁니다. 기존에 등록한 채널 항목에 자동으로 적용됩니다. 다른 채널을 추가하려면 **설정 → 차단 목록 → 채널**을 열고 채널 이름, 핸들 또는 URL을 입력하세요.

## 26개 언어 중에서 선택하기

이제 NouTube는 아랍어, 네덜란드어, 에스토니아어, 그리스어, 헝가리어, 한국어, 라트비아어, 스웨덴어, 태국어를 지원합니다. **설정 → 모양 → 언어**에서 앱 언어를 선택할 수 있습니다. 이번 업데이트에는 기존 언어의 누락된 번역도 보완되었습니다.

[Weblate](https://hosted.weblate.org/projects/noutube)에서 번역 개선에 참여할 수 있습니다.

## 기타 수정 사항

- **Ask Gemini 버튼 숨기기**를 사용해도 이제 YouTube의 좋아요 및 싫어요 버튼이 계속 표시됩니다.
- Android에서는 YouTube 플레이어가 전체 화면 스와이프를 직접 처리해 제스처 충돌을 줄였습니다.
- 쿠키 및 수면 타이머 대화상자에서 입력할 때 텍스트가 다시 정상적으로 보입니다.
- iOS에서 **사진에 저장**이 더 이상 충돌하지 않으며, iPad에서 NouTube 툴바가 창 컨트롤과 겹치지 않습니다.

[NouTube 설치 또는 업데이트](/ko/noutube/install/) 또는 [GitHub에서 v0.7.12 보기](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
