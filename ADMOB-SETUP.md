# Google AdMob 수익화 연결 가이드 (3단계)

현재 저장소에는 **`@capacitor-community/admob` 플러그인**과 **구글 공식 테스트 광고 ID**가 안전하게 세팅되어 있습니다.
(광고는 안드로이드 네이티브 앱에서만 동작하며, 웹/PWA/타이머 화면은 가리지 않습니다.)

## 1. Google AdMob 가입 (무료)
- https://admob.google.com/ 접속 → Google 계정으로 가입
- 앱 추가 → **Android** → 앱 이름: `WOD 메이커`
- 발급된 **App ID** 메모 (`ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY`)

## 2. 광고 단위 2개 만들기
- **배너 (Banner)**: 하단 탭바 위 상시 표시 → Unit ID 메모
- **전면 광고 (Interstitial)**: WOD 3회 생성마다 1회 표시 (운동 중 미표시) → Unit ID 메모

## 3. 실제 ID로 교체하고 빌드하기
- `docs/ads-config.js`에서 `isTesting: false`로 바꾸고 `bannerAdId`, `interstitialAdId` 교체
- Google Play 출시 시 `android/app/src/main/AndroidManifest.xml`에 AdMob App ID 메타태그 추가:
  ```xml
  <meta-data
      android:name="com.google.android.gms.ads.APPLICATION_ID"
      android:value="ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY"/>
  ```
- 커밋·푸시하면 GitHub Actions가 자동으로 새 `.apk` / `.aab`를 빌드합니다!
