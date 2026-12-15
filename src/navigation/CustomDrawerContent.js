import * as React from 'react';
import {useContext, useState, useEffect} from 'react';
import { SafeAreaView, Image, StyleSheet, View, Text, TextInput, Button, TouchableOpacity, ImageBackground, Linking } from 'react-native';
import {
    DrawerContentScrollView,
    DrawerItemList,
    DrawerItem,
  } from '@react-navigation/drawer'; 
  import { useIsFocused } from '@react-navigation/native';
  import AsyncStorage from '@react-native-async-storage/async-storage';

  
import { Context } from './../context/index';
import { serverURL } from './../../config.json';
import Popup from './../components/Popup'

import { useNavigation } from '@react-navigation/native';

const CustomDrawerContent = (props) => {
  
  const isFocused = useIsFocused();
  const modalText = `로그인 후 이용하실 수 있습니다
  로그인 하시겠습니까?`;
  const { state: { uid, id, extra, moveAgePageInfo }, dispatch } = useContext( Context );
  const [isPopup, setIsPopup] = useState(false);

  const navigation = useNavigation();

  const logout = () => {
    AsyncStorage.setItem('uid', '');
    AsyncStorage.setItem('id', '');
    dispatch({
      type: 'SET_UID',
      uid: '',
      id: '',
      extra: ''
    });
    props.navigation.navigate('Main', {});
  }

  const moveLoginPage = () => {
      setIsPopup(false);
      props.navigation.navigate('Login', {});
  }

    return (
      <SafeAreaView style={styles.SafeAreaView}>
      <Popup 
          isPopup={isPopup} 
          setIsPopup={value => setIsPopup(value)} 
          modalText={modalText}
          onPressOK={() => moveLoginPage()}
      />
        <DrawerContentScrollView
          style={styles.ContentView}
          contentContainerStyle={{
            paddingTop: 0,
          }}
        >
          <TouchableOpacity 
            style={styles.headerView}
            onPress={() => id ? props.navigation.navigate('MyPage') : props.navigation.navigate('Login')}
          >
            <TouchableOpacity style={styles.mainXButton}
            onPress={() => props.navigation.navigate('Main')}>
              <Image source={require('../assets/images/icons/x.png')} style={styles.mainXImg}/>
            </TouchableOpacity>
            <ImageBackground 
            source={id ? 
              extra.ProfilePath != '' ? 
                {uri: serverURL + extra.ProfilePath} :
                require('./../assets/images/icons/iconImg.png') :
              require('./../assets/images/icons/headerLoginDefault.png')} 
            style={styles.userImage} imageStyle={styles.userImageStyle}>
            </ImageBackground>
            {id ? 
            <View style={styles.userInfoView}>
                <View style={styles.userNameView}>
                  <Text style={styles.userName}>
                    {extra.Name}
                  </Text>
                </View>
                <View style={styles.userNicknameView}>
                  <Text style={styles.userNickname}>
                    {extra.NickName}
                  </Text>
                </View>
            </View> :
            <View style={styles.headerLoginTextView}>
              <Text style={styles.headerLoginText}>
                로그인이 필요합니다.
              </Text>
            </View>}
          </TouchableOpacity> 
          
          <TouchableOpacity
            style={styles.contentItem}
            onPress={() => {
                dispatch({
                    type: 'SET_PAGERESET',
                    pageReset: 1
                });
                props.navigation.navigate('Notice', {});
            }}
          >
            <Image source={require('../assets/images/icons/side1.png')} style={styles.contentImg}/>
            <Text style={styles.contentText}>공지사항</Text>
          </TouchableOpacity>
          
          {moveAgePageInfo
          ? <TouchableOpacity 
            style={styles.contentItem}
            onPress={ () => {
                dispatch({
                    type: 'SET_PAGERESET',
                    pageReset: 1
                });                                        
                navigation.navigate('ServiceInfoList', {
                    type: '36',
                    text: moveAgePageInfo?.first?.text + ' 지원사업',
                    mainCategory: '기타',
                });
            }}
          >              
            <Image source={require('../assets/images/icons/side2.png')} style={styles.contentImg}/>
            <View>
              <Text style={styles.contentText}>{moveAgePageInfo?.first?.text} 지원사업</Text>
              <Text style={styles.contentText}>신청하기</Text>
            </View>
          </TouchableOpacity>
          : null}
          {moveAgePageInfo
          ? <TouchableOpacity 
            style={styles.contentItem}
            onPress={ () => {
                dispatch({
                    type: 'SET_PAGERESET',
                    pageReset: 1
                });     
                navigation.navigate('ServiceInfoList', {
                    type: '37',
                    text: moveAgePageInfo?.second?.text + ' 지원사업',
                    mainCategory: '기타',
                });
            }}
          >              
            <Image source={require('../assets/images/icons/side2.png')} style={styles.contentImg}/>
            <View>
              <Text style={styles.contentText}>{moveAgePageInfo?.second?.text} 지원사업</Text>
              <Text style={styles.contentText}>신청하기</Text>
            </View>
          </TouchableOpacity>
          : null}
          <TouchableOpacity 
            style={styles.contentItem}
            onPress={() => id ? props.navigation.navigate('QNAChat', {
              pageName:'대한사회복지회 지원사업 문의',
              chatType: '지원사업'
            }) : setIsPopup(true)}
          >              
            <Image source={require('../assets/images/icons/side3.png')} style={styles.contentImg}/>
            <Text style={styles.contentText}>대한사회복지회 지원사업 문의</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.contentItem}
            onPress={() => {
              dispatch({
                  type: 'SET_PAGERESET',
                  pageReset: 1
              });
              props.navigation.navigate('ReviewList', {
                pageName:'지원사업 후기 게시판',
                MainCategory: 'apply',
              });
            }}
          >
            <Image source={require('../assets/images/icons/side4.png')} style={styles.contentImg}/>
            <Text style={styles.contentText}>지원사업 후기 게시판</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.contentItem}
            onPress={() => {
              dispatch({
                  type: 'SET_PAGERESET',
                  pageReset: 1
              });
              props.navigation.navigate('MotherList', {
                pageName:'나눔마켓',
                MainCategory: 'market',
              });
            }}
          >
            <Image source={require('../assets/images/icons/side5.png')} style={styles.contentImg}/>
            <Text style={styles.contentText}>나눔마켓</Text>
          </TouchableOpacity>          
          {id ? <TouchableOpacity
            style={styles.contentItem}
            onPress={() => logout()}
          >
            {/* <Image source={require('../assets/images/icons/side5.png')} style={styles.contentImg}/> */}
            <Text style={[styles.contentText, {color:'#ED1164', marginLeft:10}]}>로그아웃</Text>
          </TouchableOpacity> : null }
          <View style={styles.versionView}>
            <Text style={styles.versionText}>v1.11.3</Text>
          </View>
        </DrawerContentScrollView>

      </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  SafeAreaView:{
      width:'100%',
      height:'100%',
      backgroundColor:'white',
  },
  ContentView: {
    position: 'relative'
  },
  mainXButton:{ 
    position: 'absolute',
    top: 10,
    right: 10,
    // borderWidth: 1,
  },
  mainXImg: {
    width: 21,
    height: 21,
  },
  headerView: {
      flex: 1,
      height: 120,
      backgroundColor: '#92D14F',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      alignContent: 'center',
      position: 'relative',
      padding: 15,
  },
  headerLoginTextView: {
    flex:1,
    height: 80,
    justifyContent: 'center'
  },
  headerLoginText: {
    includeFontPadding:false,
    fontFamily:'NotoSansKR-Medium',
    color: '#EEF5DC',
    fontSize: 15,
  },
  userInfoView: {
    flex:1,
    height: 80,
  },
  userNameView: {
    flex: 1,
    justifyContent: 'flex-end',
    flexDirection: 'column',
  },
  userName: {
    includeFontPadding:false,
    fontFamily:'NotoSansKR-Medium',
    color: '#EEF5DC',
    fontSize: 20,
  },
  userNicknameView: {
    flex: 1,
  },
  userNickname: {
    includeFontPadding:false,
    fontFamily:'NotoSansKR-Medium',
    color: '#EEF5DC',
    fontSize: 13
  },
  userImage: {
    width: 70,
    height: 70,
    marginRight: 10,
  },
  userImageStyle: {
    borderRadius: 90,
  },
  contentItem: {
    flexDirection: 'row',
    height: 60,
    borderBottomColor: '#DCDCDC',
    borderBottomWidth: 1,
    alignContent: 'center',
    alignItems: 'center',
    padding: 10
  },
  contentImg: {
      width: 40,
      height: 40,
      marginRight:10,
      marginLeft:5,
      resizeMode: 'contain',
  },
  sideLogo: {
    width: 100,
    height: 30,
    marginRight:5,
    marginLeft:5,
    resizeMode: 'contain',
  },
  contentText: {
    fontSize: 13,
    includeFontPadding:false,
    fontFamily:'NotoSansKR-Medium',
    color: '#191919'
  },
  versionView: {
    padding: 15,
    alignItems: 'center',
  },
  versionText: {
    fontSize: 12,
    includeFontPadding:false,
    fontFamily:'NotoSansKR-Regular',
    color: '#AAAAAA',
  },
})

export default CustomDrawerContent;
