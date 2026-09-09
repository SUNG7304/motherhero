import * as React from 'react';
import { useContext, useEffect } from 'react';
import { Dimensions, View, Image, Text, StyleSheet, TouchableOpacity} from 'react-native';

import ImageButton from './../components/ImageButton';
import { firebaseDB } from './../utils/firebase';
import { Context } from './../context/index';

const HeaderPopup = (props) => {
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

    return (
        <View style={[styles.View, styles.Shadow]}>
            <ImageButton
                image={require('./../assets/images/icons/x.png')}
                styles={[styles.HeaderButton]}
                onPress={() => props.onPrev ? props.onPrev() : props.navigation.goBack()}
            />
            <Text style={styles.HeaderText} numberOfLines={1}>{props.title}</Text>
            {props.push ? <ImageButton
                image={require('./../assets/images/icons/pushDelete.png')}
                styles={[styles.HeaderPushDeleteButton]}
                onPress={() => props.deleteListButton()}
            /> : null}
            {props.isChat ? 
                <TouchableOpacity style={[styles.HeaderChatButton]} onPress={props.moveChat}>
                    <Text style={[styles.HeaderChatText]}>채팅하기</Text>
                </TouchableOpacity>
            : null}
        </View>
    );
}

const styles = StyleSheet.create({
  View:{
    width:'100%',
    height:70,
    paddingTop:10,
    paddingBottom:10,
    paddingLeft:55,
    paddingRight:55,
    flexWrap: "wrap",
    flexDirection: "row",
    position:'absolute',
    top:0,
    backgroundColor:'#92D14F',
    zIndex:5,
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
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
    width:26,
    height:26,
    paddingLeft:0,
    paddingRight:0,
    position: 'absolute',
    left: 20,
  },
  HeaderPushDeleteButton: {
    width:26,
    height:26,
    paddingLeft:0,
    paddingRight:0,
    position: 'absolute',
    right: 20,
  },
  HeaderChatButton: {
    width:80,
    height:26,
    paddingLeft:0,
    paddingRight:0,
    position: 'absolute',
    right: 5,
    // zIndex: 10,
  },
  HeaderChatText: {
    includeFontPadding:false,
    fontFamily:'NotoSansKR-Regular',
    fontSize: 16,
    color:'#FFFFFF',
  }
});

export default HeaderPopup;