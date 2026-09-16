/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */
 import 'react-native-reanimated';
import 'react-native-gesture-handler';

import React, {useEffect, useContext, useState} from 'react';
import type {Node} from 'react';
import { Alert, BackHandler, AppState, Platform } from 'react-native';
import { LogBox } from 'react-native';
// import RNBootSplash from "react-native-bootsplash";
// import { getTrackingStatus, requestTrackingPermission } from 'react-native-tracking-transparency';
import {request, PERMISSIONS} from 'react-native-permissions';
import SplashScreen from 'react-native-splash-screen'; /** 추가 **/
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import messaging from '@react-native-firebase/messaging';

import Main from './navigation/Main';
import Push from './navigation/Push';
import Login from './navigation/Login';
import Join from './navigation/Join';
import BabyCategory from './navigation/BabyCategory';
import BabyCategory2 from './navigation/BabyCategory2';
import BabyInfoList from './navigation/BabyInfoList';
import BabyDetail from './navigation/BabyDetail';
import ServiceInfoCategory from './navigation/ServiceInfoCategory';
import ServiceInfoList from './navigation/ServiceInfoList';
import ServiceDetail from './navigation/ServiceDetail';
import ServiceApply from './navigation/ServiceApply';
import SearchPage from './navigation/SearchPage';
import QNA from './navigation/QNA';
import QNAUpdate from './navigation/QNAUpdate';
import QNAWrite from './navigation/QNAWrite';
import QNAChat from './navigation/QNAChat';
import QNADetail from './navigation/QNADetail';
import QNAList from './navigation/QNAList';
import Review from './navigation/Review';
import ReviewDetail from './navigation/ReviewDetail';
import ReviewList from './navigation/ReviewList';
import ReviewWrite from './navigation/ReviewWrite';
import ReviewUpdate from './navigation/ReviewUpdate';
import LinkPage from './navigation/LinkPage';
import Mother from './navigation/Mother';
import MotherList from './navigation/MotherList';
import MotherDetail from './navigation/MotherDetail';
import MotherWrite from './navigation/MotherWrite';
import MotherUpdate from './navigation/MotherUpdate';
import CustomDrawerContent from './navigation/CustomDrawerContent';
import MyPage from './navigation/MyPage';
import ProfileUpdate from './navigation/ProfileUpdate';
import MyInfoDetail from './navigation/MyInfoDetail';
import MyInfoUpdate from './navigation/MyInfoUpdate';
import Notice from './navigation/Notice';
import Terms from './navigation/Terms';
import IDPW from './navigation/IDPW';
import MyBoardList from './navigation/MyBoardList';
import WritePage from './navigation/WritePage';
import UserChat from './navigation/UserChat';
import MyChatList from './navigation/MyChatList';

import { Provider } from './context/index';
import BottomText from './components/BottomText';

const navigationRef = createNavigationContainerRef();

const App: () => Node = () => {
  const [isTryFin, setIsTryFin] = useState(false);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', handleBackButton);
    return () => subscription.remove();
  }, [isTryFin])

  const handleBackButton = () => {
    if (navigationRef.isReady() && navigationRef.canGoBack()) {
      navigationRef.goBack();
      return true;
    }
    if(isTryFin) {
      BackHandler.exitApp();
    }
    else {
      setIsTryFin(true);
      setTimeout(() => {
        console.log(isTryFin)
        setIsTryFin(false);
      }, 2000)
    }
    return true;
  }

  useEffect(() => {
    try {
      setTimeout(() => {
        SplashScreen.hide();
        // RNBootSplash.hide(); /** 추가 **/
      }, 2000); /** 스플래시 시간 조절 (2초) **/
    } catch(e) {
      console.warn('에러발생');
      console.warn(e);
    }
  }, []);

  LogBox.ignoreLogs(['Warning: ...']);

  useEffect(() => { 
    const listener = AppState.addEventListener('change', (status) => {
      if (Platform.OS === 'ios' && status === 'active') { 
        requestUserPermission();
      } 
    }); 
    return () => {listener.remove()} 
  }, []);


  async function requestUserPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  
    if (enabled) {
      console.log('Authorization status:', authStatus);
    }
    request(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY) 
    .then((result) => console.warn(result)) 
    .catch((error) => console.warn(error)); 
  }

  function MyStack() {  
    return (
      <Stack.Navigator>
        <Stack.Screen name="Main" component={Main} options={{ title: '메인', headerShown: false }}/>
        <Stack.Screen name="Login" component={Login} options={{ title: '로그인', headerShown: false }}/>
        <Stack.Screen name="Join" component={Join} options={{ title: '회원가입', headerShown: false }}/>
        <Stack.Screen name="Push" component={Push} options={{ title: '알림확인', headerShown: false }}/>
        <Stack.Screen name="BabyCategory" component={BabyCategory} options={{ title: '육아정보카테고리', headerShown: false }}/>
        <Stack.Screen name="BabyCategory2" component={BabyCategory2} options={{ title: '육아정보카테고리', headerShown: false }}/>
        <Stack.Screen name="BabyInfoList" component={BabyInfoList} options={{ title: '육아정보', headerShown: false }}/>
        <Stack.Screen name="BabyDetail" component={BabyDetail} options={{ title: '육아정보상세', headerShown: false }}/>
        <Stack.Screen name="ServiceInfoCategory" component={ServiceInfoCategory} options={{ title: '지원서비스정보카테고리', headerShown: false }}/>
        <Stack.Screen name="ServiceInfoList" component={ServiceInfoList} options={{ title: '지원서비스정보리스트', headerShown: false }}/>
        <Stack.Screen name="ServiceDetail" component={ServiceDetail} options={{ title: '지원서비스정보상세', headerShown: false }}/>
        <Stack.Screen name="ServiceApply" component={ServiceApply} options={{ title: '지원서비스지원', headerShown: false }}/>
        <Stack.Screen name="SearchPage" component={SearchPage} options={{ title: '지원서비스검색', headerShown: false }}/>
        <Stack.Screen name="QNA" component={QNA} options={{ title: 'QNA', headerShown: false }}/>
        <Stack.Screen name="QNAUpdate" component={QNAUpdate} options={{ title: 'QNAUpdate', headerShown: false }}/>
        <Stack.Screen name="QNAWrite" component={QNAWrite} options={{ title: 'QNAWrite', headerShown: false }}/>
        <Stack.Screen name="QNAChat" component={QNAChat} options={{ title: 'QNAChat', headerShown: false }}/>
        <Stack.Screen name="QNADetail" component={QNADetail} options={{ title: 'QNADetail', headerShown: false }}/>
        <Stack.Screen name="QNAList" component={QNAList} options={{ title: 'QNAList', headerShown: false }}/>
        <Stack.Screen name="Review" component={Review} options={{ title: '지원후기', headerShown: false }}/>
        <Stack.Screen name="ReviewWrite" component={ReviewWrite} options={{ title: '지원후기글쓰기', headerShown: false }}/>
        <Stack.Screen name="ReviewDetail" component={ReviewDetail} options={{ title: 'ReviewDetail', headerShown: false }}/>
        <Stack.Screen name="ReviewList" component={ReviewList} options={{ title: 'ReviewList', headerShown: false }}/>
        <Stack.Screen name="ReviewUpdate" component={ReviewUpdate} options={{ title: 'ReviewUpdate', headerShown: false }}/>
        {/* <Stack.Screen name="LinkPage" component={LinkPage} options={{ title: '대한사회복지회', headerShown: false }}/> */}
        <Stack.Screen name="Mother" component={Mother} options={{ title: '슬기로운엄마생활카테고리', headerShown: false }}/>
        <Stack.Screen name="MotherList" component={MotherList} options={{ title: '슬기로운엄마생활목록', headerShown: false }}/>
        <Stack.Screen name="MotherDetail" component={MotherDetail} options={{ title: '슬기로운엄마생활상세', headerShown: false }}/>
        <Stack.Screen name="MotherWrite" component={MotherWrite} options={{ title: '슬기로운엄마생활글쓰기', headerShown: false }}/>
        <Stack.Screen name="MotherUpdate" component={MotherUpdate} options={{ title: '슬기로운엄마생활글수정', headerShown: false }}/>
        <Stack.Screen name="MyPage" component={MyPage} options={{ title: '마이페이지', headerShown: false }}/>
        <Stack.Screen name="ProfileUpdate" component={ProfileUpdate} options={{ title: '프로필수정', headerShown: false }}/>
        <Stack.Screen name="MyInfoDetail" component={MyInfoDetail} options={{ title: '내정보상세', headerShown: false }}/>
        <Stack.Screen name="MyInfoUpdate" component={MyInfoUpdate} options={{ title: '내정보수정', headerShown: false }}/>
        <Stack.Screen name="MyBoardList" component={MyBoardList} options={{ title: '내가 쓴 글', headerShown: false }}/>
        <Stack.Screen name="Notice" component={Notice} options={{ title: '공지사항', headerShown: false }}/>
        <Stack.Screen name="Terms" component={Terms} options={{ title: '이용약관', headerShown: false }}/>
        <Stack.Screen name="IDPW" component={IDPW} options={{ title: 'IDPW', headerShown: false }}/>
        <Stack.Screen name="WritePage" component={WritePage} options={{ title: '글쓰기', headerShown: false }}/>
        <Stack.Screen name="UserChat" component={UserChat} options={{ title: '고객채팅', headerShown: false }}/>
        <Stack.Screen name="MyChatList" component={MyChatList} options={{ title: '고객채팅리스트', headerShown: false }}/>
      </Stack.Navigator>
    );
  }
  function MyDrawer() {
    return (
      <Drawer.Navigator
        drawerContent = {(props) => <CustomDrawerContent {...props}/>}
      >
        <Drawer.Screen name="MyStack" component={MyStack} options={{ title: '스택', headerShown: false }}/>
      </Drawer.Navigator>
    );
  }
  
  const Stack = createNativeStackNavigator();
  const Drawer = createDrawerNavigator();
  


  return (
    <Provider>
      {isTryFin ? <BottomText isTryFin={isTryFin} text={'한번 더 누르시면 종료됩니다.'}/> : null}
      <NavigationContainer ref={navigationRef} navigationInChildEnabled>
        <MyDrawer />
      </NavigationContainer>
    </Provider>
  );
};

export default App;
