# WOD 메이커 · 크로스핏 & 하이록스

사용 가능한 운동기구를 사진 미리보기 또는 자연어 입력으로 고르면, **크로스핏 / 하이록스 / 하이브리드** 스타일과 **For Time / EMOM / AMRAP / E2MOM / Chipper / Tabata** 방식 및 목표 시간에 맞춰 WOD를 생성해 주는 앱입니다.

## 빠른 사용 흐름

1. **GitHub Pages 켜기**
   - 저장소 `Settings → Pages → Build and deployment → Source: GitHub Actions` 선택
   - 배포 주소: `https://<username>.github.io/<repo>/` (PWA 설치 가능)
   - 개인정보처리방침 주소: `https://<username>.github.io/<repo>/privacy.html`

2. **`.apk` / `.aab` 자동 빌드**
   - `Actions → Build Android APK & AAB` 실행
   - 완료 후 하단 Artifacts에서 `wod-maker-debug-apk`(폰 직접 테스트용) 및 `wod-maker-release-aab`(Google Play 제출용) 다운로드
   - 정식 서명용 Keystore를 GitHub Secrets(`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`)에 등록하면 자동으로 서명된 `.aab`가 생성됩니다.

## Google Play 스토어 등록 문구 초안

- **앱 이름**: WOD 메이커 · 크로스핏 & 하이록스
- **간단한 설명 (80자 이내)**: 기구만 고르면 시간·방식 맞춤 WOD 생성! 내장 LED 타이머와 기록 관리까지 한 번에.
- **자세한 설명**:
  사용 가능한 운동기구를 사진이나 말(텍스트/음성)로 입력하면, 크로스핏·하이록스·하이브리드 스타일의 맞춤 운동 프로그램(WOD)을 즉시 만들어 드립니다.
  - 6가지 진행 방식: For Time, EMOM, AMRAP, E2MOM, Chipper, Tabata
  - 목표 운동 시간 조절: 8~90분 슬라이더 & 원탭 버튼
  - 난이도(Rx/중급/초급) 및 포커스(전신/심폐/하체/상체) 선택
  - 동작별 원탭 교체(↻) 및 웜업·쿨다운 자동 포함
  - 내장 LED WOD 타이머 (3-2-1 비프음, EMOM/Tabata 구간 알림, 라운드 카운터)
  - 기기 내부 안전 저장(회원가입·광고·개인정보 수집 없음)
