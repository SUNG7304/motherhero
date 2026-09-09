# iOS 작업 인수인계 문서 — 엄마는 히어로 (hero_reactnative)

이 문서는 **Windows에서 Claude Code가 준비해둔 내용을 맥으로 옮겨서 이어서 작업**할 수 있도록 작성됐습니다.
맥에서 Claude Code를 처음 열었을 때 이 파일부터 읽으면 전체 맥락을 파악할 수 있습니다.

작성일: 2026-09-09 (Windows 세션에서 작성)

---

## 1. 이 프로젝트가 뭔지

- **대한사회복지회 "엄마는 히어로" 앱** — React Native 기반 Android/iOS 앱. 유지보수 계약으로 작업 중.
- Android는 **0.66.5부터 0.84.1까지 한 버전씩 순차적으로 업그레이드 완료**, New Architecture(Fabric/TurboModules) 전환 완료, 실기기 테스트까지 전부 검증됨.
- **iOS는 지금까지 한 번도 빌드된 적이 없음** (Mac이 없어서). 버전업 때마다 `ios/Podfile`만 공식 diff를 반영했고, `project.pbxproj`/`AppDelegate`/에셋 등 나머지 iOS 파일은 전혀 손대지 않았습니다.
- 최종 목표: RN 0.86~0.87대까지 올려서 Google Play(targetSdk 36 — **이미 달성**)와 Apple App Store(iOS 26 SDK / Xcode 26) 요구사항을 충족한 뒤 양쪽 스토어에 업데이트 제출.

## 2. 지금 상태 (2026-09-09 기준)

- **작업 폴더**: `D:\vs_home\hero_reactnative` (이 전체 폴더를 맥으로 옮기면 됩니다)
- **RN 버전**: 0.84.1, React 19.2.3, New Architecture 활성화(`newArchEnabled=true`)
- **Android**: 완전히 검증됨. `targetSdkVersion=36`, `compileSdkVersion=36`. 실기기(Samsung SM-A908N)에서 홈/육아정보/WebView/로그인/Firebase RTDB 등 핵심 기능 전부 크래시 없이 확인.
- **버전별 경량 백업**: `D:\소스백업\대한사회복지회\Client\<버전>\hero_reactnative` (0.66.5 ~ 0.84.1까지 전부 있음, node_modules/build 제외)
- **서버 백엔드**: `D:\소스백업\대한사회복지회\Server\hero_nodeserver` (Node.js/Express API, 이 앱이 통신하는 백엔드). 관리자 웹페이지: `D:\소스백업\대한사회복지회\Server\web_admin` (`https://www.motherhero.kr/admin/` 과 소스 동일 확인됨).

## 3. iOS — 이번에 Windows에서 준비해둔 것

기존 `ios/` 폴더는 **2022~2025년 8월 시점에 멈춰있는 완전 구식 상태**였습니다 (`Podfile.lock` 2022-10-28, `project.pbxproj` 2025-08-18, `AppDelegate.mm`은 RN 0.68~0.70대의 실험적 New Architecture 코드). 이걸 그대로 갖고 가면 Android New Architecture 전환 때 겪었던 것과 같은(혹은 더 심한) 문제가 무더기로 날 게 뻔해서, **`ios/`를 통째로 새로 만들었습니다.**

### 새로 만든 위치: `D:\vs_home\hero_reactnative\ios_0.84.1_new\`

**기존 `ios/` 폴더는 그대로 남겨뒀습니다** (참고/롤백용). 맥에서 검증이 끝나면 `ios/`를 지우고 `ios_0.84.1_new/`를 `ios/`로 이름 바꾸면 됩니다.

### 어떻게 만들었는지
1. `rn-diff-purge`의 **0.84.1 공식 템플릿**(react-native init으로 생성했을 때와 동일한 최신 iOS 프로젝트)을 통째로 받아옴
2. `RnDiffApp` → `hero`로 전체 rename (폴더명, 파일명, 파일 내용 전부)
3. 기존 프로젝트의 커스텀 설정을 새 템플릿에 이식:
   - `PRODUCT_BUNDLE_IDENTIFIER` = `com.dmonster.motherhero001`
   - `DEVELOPMENT_TEAM` = `A376H3NYYQ`
   - `MARKETING_VERSION` = `1.0.7`, `CURRENT_PROJECT_VERSION` = `202210280` (기존 값 그대로 유지 — 아래 "확인 필요" 참고)
   - `CODE_SIGN_ENTITLEMENTS` = `hero/heroRelease.entitlements` (push 알림 entitlement)
   - `Info.plist` — 앱 표시 이름(엄마는 히어로), 카메라/포토라이브러리/추적 권한 문구, 폰트 목록, 푸시 알림 백그라운드 모드, 스플래시 스토리보드 이름 등 전부 이식. ATS(App Transport Security) 설정은 새 템플릿의 더 엄격한 기본값을 채택함 (기존 `NSAllowsArbitraryLoadsInWebContent: true`는 제거 — JS 코드에 `http://`로 직접 fetch하는 곳은 없고 `Linking.openURL`로 외부 브라우저 여는 것 2곳뿐이라 ATS 영향 없음을 확인함)
   - `Podfile` — 구조는 이미 0.84.1 최신 템플릿과 동일(매 버전 diff 반영해온 덕분). 기존에 있던 커스텀 pod(`react-native-splash-screen`, `RNGestureHandler`, `RNReanimated`, `Firebase/Analytics`, `Firebase/Auth`, `Firebase/Firestore`, `Permission-AppTrackingTransparency`)를 그대로 옮겨왔음
   - `AppDelegate.swift` — 새 템플릿은 완전히 새로운 Swift 기반 부트스트랩 방식이라, 기존 `AppDelegate.mm`에 있던 커스텀 로직(Firebase 초기화 `FirebaseApp.configure()`, 스플래시 화면 `RNSplashScreen.show()`)만 Swift로 재작성해서 추가함. Flipper 관련 코드는 Android에서처럼 완전히 제거함 (0.82+ bridgeless에서 동작 불가)
   - `hero-Bridging-Header.h` 새로 생성 (Swift에서 Objective-C 라이브러리인 RNSplashScreen을 쓰기 위함), `SWIFT_OBJC_BRIDGING_HEADER` 빌드 세팅 추가
4. 리소스 파일 복사:
   - `GoogleService-Info.plist` (Firebase 설정) — Xcode에서 Add Files 필요 (아래 참고)
   - `hero/SplashScreen.storyboard` (기존 커스텀 스플래시 디자인) — Xcode에서 Add Files 필요
   - `hero/heroRelease.entitlements` (push 알림) — 빌드 세팅에 경로 등록해둠
   - `hero/Fonts/*.otf` 6개 (NotoSansKR — 원래 `ios/`엔 폰트 파일 자체가 아예 없었고 Info.plist에만 선언돼 있던 상태였음, `src/assets/fonts/`에서 가져옴) — Xcode에서 Add Files 필요
   - **`Images.xcassets/AppIcon.appiconset/`, `LaunchScreen_2.imageset/`, `SplashImage.imageset/`** — 기존 프로젝트에 실제로 존재하던 앱 아이콘(9개 사이즈, 1024 마케팅 아이콘 포함)과 스플래시 이미지를 그대로 옮겨왔습니다. **Xcode 작업 불필요** — `Images.xcassets`는 폴더 전체가 pbxproj에 `folder.assetcatalog` 타입 하나로 참조되는 특수 케이스라, 폴더 안에 파일만 있으면 Xcode가 자동으로 인식합니다.
   - ~~(정정) 이전에 "앱 아이콘이 전혀 없다"고 안내드렸는데, 이는 제 확인 실수였습니다. 실제 아이콘은 `Media.xcassets`(진짜 빈 폴더)가 아니라 `Images.xcassets`에 있었습니다. 위와 같이 이식 완료했습니다.~~

## 4. 맥에서 반드시 해야 할 일 (우선순위 순)

### 4-1. 필수 환경
- **Xcode 26** (App Store 제출 요구사항, iOS 26 SDK)
- **Node.js >= 22.11.0** (RN 0.84 요구사항 — nvm 등으로 설치)
- CocoaPods, Ruby(bundler)

### 4-2. `ios_0.84.1_new/` 검증 후 `ios/`로 교체
```bash
# 검토 끝났으면
rm -rf ios
mv ios_0.84.1_new ios
```

### 4-3. Xcode에서 리소스를 실제 프로젝트에 연결 (제일 중요, 안 하면 빌드는 되는데 기능이 빠짐)
Windows에서는 pbxproj를 텍스트로 직접 조작하는 게 위험해서(빌드 검증 불가) 파일만 복사해두고 실제 연결은 남겨뒀습니다. **앱 아이콘/스플래시 이미지(`Images.xcassets` 안의 것들)는 이미 자동 인식되므로 아래 작업 불필요.** Xcode에서:
1. `hero` 그룹 우클릭 → **Add Files to "hero"...**
2. 아래 파일들을 선택, **"Copy items if needed" 체크 해제**(이미 제자리에 있음), **Target Membership에 `hero` 체크**:
   - `GoogleService-Info.plist`
   - `hero/SplashScreen.storyboard`
   - `hero/Fonts/` 폴더 전체 (6개 .otf) — 폰트는 Target Membership 체크 필수
   - `hero/hero-Bridging-Header.h`
   - `hero/heroRelease.entitlements` (이미 `CODE_SIGN_ENTITLEMENTS` 빌드 세팅에 경로가 지정돼 있어서 빌드는 되지만, 탐색기에 보이게 하려면 추가 권장)
3. Build Settings에서 **Objective-C Bridging Header**가 `hero/hero-Bridging-Header.h`로 잡혀있는지 확인 (pbxproj에 미리 넣어뒀지만 Xcode가 파일 추가 시 자동으로 다시 세팅할 수도 있으니 확인)

### 4-4. `pod install` → 빌드 → 에러 수정 (여러 차례 반복 예상)
```bash
cd ios
pod install
open hero.xcworkspace   # .xcodeproj 아니고 .xcworkspace로 열 것
```
**시뮬레이터로 먼저 빌드**해보는 걸 추천 (서명 문제 없이 컴파일 에러부터 빠르게 잡을 수 있음).

**예상되는 문제 유형** (Android New Architecture 전환 때 겪었던 것과 같은 패턴일 가능성이 높음):
- `@react-native-firebase/*` (v21.14.0), `react-native-webview`(v16), `react-native-reanimated`(4.3.4)+`react-native-worklets`(0.8.3), `react-native-screens`(4.24.0) — **전부 Android에서만 New Architecture 검증됐고 iOS 쪽은 한 번도 빌드해본 적 없음.** pod install/컴파일 단계에서 버전 호환 문제가 나올 수 있음.
- Podfile의 `pod 'react-native-splash-screen', :path...` / `RNGestureHandler` / `RNReanimated` 수동 path 지정 3줄이 최신 오토링킹과 충돌해서 "duplicate pod" 에러가 날 수 있음 → 나면 그 3줄 삭제하고 재시도
- New Architecture 관련 Objective-C/Swift 네이티브 모듈 코드가 최신 RN 코어 API와 안 맞아서 컴파일 에러 날 수 있음 (Android에서 `MainActivity`/`MainApplication`에 있던 것과 같은 유형의 "구식 New Arch 스캐폴딩" 문제)

### 4-5. 확인/결정이 필요한 항목 (제가 임의로 못 정한 것들)
| 항목 | 현재 상태 | 확인 필요 사항 |
|---|---|---|
| 앱 아이콘 | **이미 있음** (기존 `Images.xcassets/AppIcon.appiconset`에서 이식 완료 — 1024 마케팅 아이콘 포함 9개 사이즈 전부) | iPad용 아이콘 사이즈는 없음(iPhone 전용으로 보임) — iPad 지원 안 하면 무시해도 됨 |
| `MARKETING_VERSION` | iOS `1.0.7` vs Android `versionName 1.0.9` | 스토어 제출 전 버전 번호를 맞출지 결정 필요 |
| `CURRENT_PROJECT_VERSION`(빌드번호) | `202210280` (2022년 값 그대로 유지) | 실제 App Store Connect 업로드 전에 새 빌드 번호로 갱신 권장 |
| `heroRelease.entitlements`의 `aps-environment` | `production`으로 고정, Debug/Release 둘 다 같은 파일 사용 | 보통 Debug는 `development`로 분리하는 게 정석. Push 알림 디버그 테스트 시 문제될 수 있음 |
| `CODE_SIGN_IDENTITY` | Debug/Release 둘 다 `Apple Development` | Release(Archive/제출용)는 보통 `Apple Distribution` 인증서 필요. `CODE_SIGN_STYLE = Automatic`이라 Xcode가 알아서 처리할 수도 있으나, 팀 계정에 배포 인증서가 있는지 확인 필요 |
| `Firebase/Auth`, `Firebase/Firestore` pod | Podfile에 있지만 JS 소스(`@react-native-firebase/app,database,messaging`만 사용)에서 실제 사용 흔적 없음 | 안 쓰면 지워서 빌드 시간/용량 절약 가능 — 담당자 확인 후 결정 |
| `heroTests` 타겟 | 새 템플릿엔 기본 생성 안 되길래 이번에 뺐음 (기존엔 있었지만 내용 없는 보일러플레이트였음) | XCTest가 실제로 필요하면 새로 추가 |

## 5. 카테고리/메뉴 구조 관련 참고 (별개 주제지만 관련 미팅 예정)

대한사회복지회 담당자가 앱 메뉴 재구성을 요청할 예정. 확인해둔 내용:
- **관리자페이지(`/admin/category.html`)에서 바꿀 수 있는 건 "소분류"(게시글 세부 카테고리)뿐** — DB 저장, API로 실시간 반영됨
- **대분류(육아정보/지원서비스정보) 2개, 중분류(임신·태교 등 7개 아이콘 / 임신출산·영유아 등 5개), 홈 화면 6개 메뉴 아이콘, 드로어 메뉴 항목**은 전부 앱 소스(`BabyCategory.js`, `ServiceInfoCategory.js`, `Main.js`, `CustomDrawerContent.js`)와 관리자 소스(`category.js`)에 각각 하드코딩되어 있어서, 구조 자체를 바꾸려면 **앱 소스 수정 + 스토어 재배포**가 필요함
- iOS 작업과 겹치면 이 메뉴 구조 변경도 같이 반영해서 한 번에 스토어 제출하는 게 효율적일 수 있음

## 6. 참고 — 향후 RN 버전업 시 diff 확인 방법

```
https://raw.githubusercontent.com/react-native-community/rn-diff-purge/diffs/diffs/<from>..<to>.diff
```
0.84.1 다음은 0.85.x 최신 패치 확인 후 진행 (`npm view react-native versions --json`으로 확인).

---
**작성자 참고**: 이 문서는 Windows Claude Code 세션이 실제 파일을 읽고 검증하며 작성한 것으로, 추측이 아니라 프로젝트 파일을 직접 확인한 결과입니다. 다만 iOS 쪽은 실제 Xcode 빌드로 검증된 적이 없으므로("Windows라서 확인 불가"), 4번 섹션의 예상 문제들은 실제로 겪어봐야 정확히 알 수 있습니다.
