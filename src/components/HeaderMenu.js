import * as React from 'react';
import { useContext, useEffect } from 'react';
import { Dimensions, View, Text, StyleSheet, Platform } from 'react-native';

import ImageButton from './../components/ImageButton';
import { Context } from './../context/index';
import { firebaseDB } from './../utils/firebase';

const HeaderMenu = (props) => {

  let userId = props.id || '';
  const { state: { uid, haveChat }, dispatch } = useContext( Context );

  useEffect(() => {
    if(uid) {
        firebaseDB.ref(`room/${uid}`).on('child_changed', (data) => {
            firebaseDB.ref(`room/${uid}`).orderByChild('read').equalTo(1).limitToLast(1).once('value', async (data) => {
                if(data.val() == null) {
                    dispatch({
                        type: 'SET_HAVECHAT',
                        haveChat: false,
                    })
                }
                else {
                    if(haveChat == false) {
                        dispatch({
                            type: 'SET_HAVECHAT',
                            haveChat: true,
                        })
                    }
                }
            });
        });

        firebaseDB.ref(`room/${uid}`).orderByChild('read').equalTo(1).on('child_added', (data) => {
            if(data.val().time > new Date().getTime() - 5000 || data.val().read) {
                if(haveChat == false) {
                    dispatch({
                        type: 'SET_HAVECHAT',
                        haveChat: true,
                    })
                }
            }
        });
    }
    return () => {
        console.log('return chat');
        firebaseDB.ref(`room/${uid}`).off('child_changed');
        firebaseDB.ref(`room/${uid}`).off('child_added');
    }
  }, [uid])

  const iconList = [
      require('./../assets/images/icons/alram_white.png'),
      require('./../assets/images/icons/mypage_white.png'),
      require('./../assets/images/icons/menu_white.png'),
      require('./../assets/images/icons/home_white.png')
  ]
  return (
      <View style={[styles.View, styles.Shadow]}>
          <ImageButton
              image={iconList[2]}
              styles={[styles.HeaderButton, styles.icon]}
              onPress={() => props.navigation.openDrawer()}
          />
          <ImageButton
              image={iconList[3]} 
              styles={[styles.HeaderHomeButton, styles.icon]}
              onPress={() => props.navigation.navigate('Main')}
          />
          <Text style={styles.HeaderText} numberOfLines={1}>{props.title}</Text>
          <View style={styles.buttonView}>
              <ImageButton
                  image={iconList[0]}
                  styles={[styles.rightHeaderButton, styles.icon]}
                  onPress={() => userId ? props.navigation.navigate('Push') : props.setIsPopup(true)}
              />
              <ImageButton
                  image={iconList[1]}
                  styles={[styles.rightHeaderButton, styles.icon]}
                  onPress={() => userId ? props.navigation.navigate('MyPage') : props.navigation.navigate('Login')}
              />
              {haveChat && props.title != "마이페이지" ? <View style={styles.b}></View> : null}
          </View>
      </View>
  );
}

const styles = StyleSheet.create({
  View:{
    width:'100%',
    height:70,
    paddingTop:10,
    paddingBottom:10,
    paddingLeft:10,
    paddingRight:10,
    flexWrap: "wrap",
    flexDirection: "row",
    position:'absolute',
    top:0,
    backgroundColor:'#92D14F',
    zIndex:5,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  },
  Shadow:{
    shadowColor: "#000",
    shadowOffset: {
        width: 0,
        height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,
  },
  HeaderText:{
    includeFontPadding:false,
    fontFamily:'NotoSansKR-Regular',
    fontSize: 18,
    color:'#FFFFFF',
    marginRight:10
  },
  HeaderButton:{
    width:25,
    height:25,
    paddingLeft:0,
    paddingRight:0,
    position: 'absolute',
    left: 20,
  },
  HeaderHomeButton:{
    width:28,
    height:28,
    paddingLeft:0,
    paddingRight:0,
    position: 'absolute',
    left: 55,
  },
  buttonView: {
    position: 'absolute',
    right: 15,
    flexDirection: 'row'
  },
  rightHeaderButton: {
    width:25,
    height:25,
    paddingLeft:0,
    paddingRight:0,
    marginLeft:10,
  },
  b: {
    backgroundColor: '#EE0000',
    width: 10,
    height: 10,
    borderRadius: 10,
    position: 'absolute',
    right: -5,
    top: 0
  },
});

export default HeaderMenu;