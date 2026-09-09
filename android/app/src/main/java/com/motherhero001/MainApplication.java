package com.motherhero001;

import android.app.Application;
import com.facebook.react.PackageList;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactHost;
import com.facebook.react.ReactNativeApplicationEntryPoint;
import com.facebook.react.ReactPackage;
import com.facebook.react.defaults.DefaultReactHost;
import java.util.Collections;
import java.util.List;
import kotlin.Unit;
import kotlin.jvm.functions.Function1;

public class MainApplication extends Application implements ReactApplication {

  private ReactHost mReactHost;

  @Override
  public ReactHost getReactHost() {
    if (mReactHost == null) {
      List<ReactPackage> packages = new PackageList(this).getPackages();
      mReactHost =
          DefaultReactHost.getDefaultReactHost(
              getApplicationContext(),
              packages,
              "index",
              "index.android.bundle",
              null,
              null,
              BuildConfig.DEBUG,
              Collections.emptyList(),
              new Function1<Exception, Unit>() {
                @Override
                public Unit invoke(Exception e) {
                  throw new RuntimeException(e);
                }
              },
              null);
    }
    return mReactHost;
  }

  @Override
  public void onCreate() {
    super.onCreate();
    ReactNativeApplicationEntryPoint.loadReactNative(this);
  }
}
