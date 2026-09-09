import * as React from 'react';
import { useContext, useEffect } from 'react';
import { View, Text, StyleSheet} from 'react-native';
import ImageButton from './ImageButton';

import { firebaseDB } from './../utils/firebase';
import { Context } from './../context/index';

const Header = (props) => {

  let userId = props.id || '';
  //context
  const { state: { uid, haveChat }, dispatch } = useContext( Context );

  useEffect(() => {
    console.log('chat')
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
      require('./../assets/images/icons/mainLeftLogo.png'),
      require('./../assets/images/icons/symbolLogo_small.png'),
      require('./../assets/images/icons/alram.png'),
      require('./../assets/images/icons/mypage.png'),
      require('./../assets/images/icons/menu.png'),
      require('./../assets/images/icons/mainLeftLogo2.png'),
  ]

  return (
      <View style={[styles.View, styles.Shadow]}>
        <View style={[styles.imgView, {width:130, height:50}]}>
          {/* <ImageButton
              image={iconList[5]}
              styles={[styles.HeaderLeftLogo1]}
              // onPress={() => props.navigation.navigate('Push')}
          />
          <ImageButton
              image={iconList[6]}
              styles={[styles.HeaderLeftLogo2]}
              // onPress={() => props.navigation.navigate('Push')}
          /> */}
          <ImageButton
              image={iconList[4]}
              styles={[styles.HeaderButton, styles.icon, {marginLeft: 5}]}
              onPress={() => props.navigation.openDrawer()}
          />
        </View>
        <ImageButton
            image={iconList[1]}
            styles={[styles.HeaderButton, {width:80, height:53}]}
            // onPress={() => props.navigation.navigate('Push')}
        />
        <View style={[styles.buttonView, {width:130, height:26}]}>
            <ImageButton
                image={iconList[2]}
                styles={[styles.HeaderButton, styles.icon]}
                onPress={() => userId ? props.navigation.navigate('Push') : props.setIsPopup(true)}
            />
            <ImageButton
                image={iconList[3]}
                styles={[styles.HeaderButton, styles.icon]}
                onPress={() => userId ? props.navigation.navigate('MyPage') : props.navigation.navigate('Login')}
            />
            {haveChat ? <View style={styles.b}></View> : null}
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
    // position:'absolute',
    top:0,
    backgroundColor:'white',
    zIndex: 5,
    justifyContent: 'space-between',
    alignContent: 'center',
    alignItems: 'center',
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
  Text:{
      color:'black'
  },                                                                                   
  buttonView: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignContent: 'center',
    alignItems: 'center',
    position: 'relative'
  },
  imgView: {
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
  },
  HeaderButton:{
    width:26,
    height:26,
    paddingLeft:0,
    paddingRight:0,
  },
  HeaderLeftLogo1: {
    width:70,
    height:40,
    paddingLeft:0,
    paddingRight:0,
  },
  HeaderLeftLogo2: {
    width:50,
    height:40,
    paddingLeft:0,
    paddingRight:0,
  },
  icon: {
    marginRight: 10
  },
  b: {
    backgroundColor: '#EE0000',
    width: 10,
    height: 10,
    borderRadius: 10,
    position: 'absolute',
    right: 5,
    top: 0
  },
});

export default Header;