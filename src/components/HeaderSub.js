import * as React from 'react';
import { useContext, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions} from 'react-native';
import ImageButton from './ImageButton';
import Input from './Input';
import { firebaseDB } from './../utils/firebase';
import { Context } from './../context/index';

const HeaderSub = (props) => {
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
                image={require('./../assets/images/icons/left_arrow.png')}
                styles={styles.HeaderPrevButton}
                onPress={() => props.onPrev ? props.onPrev() : props.navigation.goBack()}
            />
            {/* <Input
                styles={[styles.BasicInput, (props.page=='search'?{display:'flex'}:{display:'none'})]}
                InputStyle={styles.InputStyle}
                placeholder={"검색 내용을 입력하세요."}
            /> */}
            <ImageButton
                image={require('./../assets/images/icons/search-on.png')}
                styles={[styles.SearchButton, (props.page=='search'?{display:'flex'}:{display:'none'})]}
                onPress={() => props.navigation.goBack()}
            />
            <Text style={[styles.HeaderText,(props.page=='normal'?{display:'flex'}:{display:'none'}), props.type=='favorite'?{width:Dimensions.get('window').width -  180}:{width:Dimensions.get('window').width -  120}]} 
            numberOfLines={1}>{props.title}</Text>
            {/* <ImageButton
                title='완료'
                styles={[styles.BasicButton,styles.SmallButton,(props.page=='detail_filter'?{display:'flex'}:{display:'none'})]}
                TextStyle={styles.SmallButtonText}
                onPress={() => props.navigation.goBack()}
            /> */}
            <ImageButton
                image={props.isOn ? require('./../assets/images/icons/favorite_on.png') : require('./../assets/images/icons/favorite_off.png')}
                styles={[styles.FavorButton, (props.type=='favorite'?{display:'flex'}:{display:'none'})]}
                onPress={() => props.clickFavorite()}
            />
            <ImageButton
                image={require('./../assets/images/icons/menu_white.png')}
                styles={styles.HeaderButton}
                onPress={() => props.navigation.openDrawer()}
            />
            {/* {haveChat ? <View style={styles.b}></View> : null} */}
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
      justifyContent: 'center',
      alignItems: 'center',
      alignContent: 'center',
    },
    HeaderText:{
      textAlign:'center',
      includeFontPadding:false,
      fontFamily:'NotoSansKR-Regular',
      fontSize: 18,
      color:'#FFFFFF',
    },
    HeaderButton:{
      width:25,
      height:25,
      paddingLeft:0,
      paddingRight:0,
      position: 'absolute',
      right: 15
    },
    HeaderPrevButton:{
      width:28,
      height:28,
      paddingLeft:0,
      paddingRight:0,
      position: 'absolute',
      left: 20,
    },
    SearchButton:{
      width:30,
      height:30,
      paddingLeft:0,
      paddingRight:0,
      marginTop:10,
      marginLeft:15,
    },
    BasicInput:{
      marginLeft:15,
      paddingTop:0,
      paddingBottom:0,
      height:34,
      marginTop:8,
      width:Dimensions.get('window').width - 120,
    },
    InputStyle:{
      height:'100%',
      fontSize:13,
      color:'#191919'
    },
    BasicButton:{
    },
    SmallButton:{
        width:50,
        position:'absolute',
        right:15
    },
    SmallButtonText:{
        fontSize:11,
        color:'#191919',
        height:'100%',
        lineHeight:18,
        fontWeight:'bold',
    },
    FavorButton: {
        width:30,
        height:30,
        paddingLeft:0,
        paddingRight:0,
        marginTop:10,
        marginLeft:15,
        position:'absolute',
        right:50,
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

export default HeaderSub;