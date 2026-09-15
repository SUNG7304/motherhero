import UIKit
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider
import Firebase

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
  var window: UIWindow?

  var reactNativeDelegate: ReactNativeDelegate?
  var reactNativeFactory: RCTReactNativeFactory?

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    // NOTE(migration 0.84.1): 예전 AppDelegate.mm에 있던 Firebase 초기화를 그대로 옮김.
    if FirebaseApp.app() == nil {
      FirebaseApp.configure()
    }

    let delegate = ReactNativeDelegate()
    let factory = RCTReactNativeFactory(delegate: delegate)
    delegate.dependencyProvider = RCTAppDependencyProvider()

    reactNativeDelegate = delegate
    reactNativeFactory = factory

    window = UIWindow(frame: UIScreen.main.bounds)

    factory.startReactNative(
      withModuleName: "hero",
      in: window,
      launchOptions: launchOptions
    )

    // NOTE(migration 0.84.1): 예전 AppDelegate.mm의 [RNSplashScreen show] 대응.
    // RNSplashScreen이 Objective-C 클래스라 Swift에서 바로 안 보이면
    // (컴파일 에러 "Cannot find 'RNSplashScreen' in scope"),
    // hero-Bridging-Header.h 에 `#import "RNSplashScreen.h"` 를 추가하고
    // Xcode > Build Settings > Objective-C Bridging Header 에
    // hero/hero-Bridging-Header.h 경로를 지정해야 합니다.
    // (이 리포에 hero-Bridging-Header.h 파일은 미리 만들어 뒀습니다.)
    RNSplashScreen.show()

    return true
  }
}

class ReactNativeDelegate: RCTDefaultReactNativeFactoryDelegate {
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    self.bundleURL()
  }

  override func bundleURL() -> URL? {
#if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}
