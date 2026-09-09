import * as React from 'react';
import { useState, useEffect, useContext } from 'react';
import { Dimensions, StyleSheet, ScrollView, View, Image, Text, TouchableOpacity, Platform, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import HeaderSub from '../components/HeaderSub';
import Selector from '../components/Selector';
import ChattingButton from '../components/chat/ChattingButton';
import ChattingView from '../components/chat/ChattingView';
import {firebaseDB} from './../utils/firebase';
import { Context } from './../context/index';
import { serverURL } from './../../config.json';
import PushPopup from './../components/PushPopup';

import axios from 'axios';

// firebase
import messaging from '@react-native-firebase/messaging';

const UserChat = ({route, navigation}) => {
    const { state: { uid, id, extra }, dispatch } = useContext( Context );
    // let ignoreItems = false;
    const roomID = uid < route.params.uid ? `${uid}_${route.params.uid}` : `${route.params.uid}_${uid}`;
    const fbDB = firebaseDB;
    const dbRef = fbDB.ref(`userChat/${roomID}`);
    const roomRef1 = fbDB.ref(`room/${uid}/${roomID}`);
    const roomRef2 = fbDB.ref(`room/${route.params.uid}/${roomID}`);
    const roomListRef = fbDB.ref(`roomList/${roomID}`);
    const [pageName, setPageName] = useState(route.params.nick); 
    const [chatData, setChatData] = useState([]);
    const [count, setCount] = useState(0);
    const [keyboardHeight, setKeyboardHeight] = useState(0);
    // let keyboardHeight = 0;
    const [ignoreItems, setIgnoreItems] = useState(false);

    useEffect(() => {
        onFcm();
        const keyboardDidShow = Platform.OS == 'ios' ? Keyboard.addListener('keyboardDidShow', (e) => setKeyboardHeight(e.endCoordinates.height)) : null;
        const keyboardDidHide = Platform.OS == 'ios' ? Keyboard.addListener('keyboardDidHide', () => setKeyboardHeight(0)) : null;
        return () => {
            setIgnoreItems(false);
            if(Platform.OS == 'ios') {
                keyboardDidHide.remove();
                keyboardDidShow.remove();
            }
            dbRef.child('list').off('child_added');
            dbRef.child('info').off('child_added');
            dbRef.child('info').off('child_changed');
        };
    }, []);

    useEffect(() => {
        checkRoom();
        return () => {
        };
    }, []);

    const insetMessage = (message) => {
        const now = new Date().getTime();
        const updates = {};
        // updates[`info`] = {
        //     count: count+1,
        //     message: message,
        //     timestamp: now,
        // };
        updates[`list/${now}`] = {
            uid: uid,
            message: message,
            writeDate: now
        };
        dbRef.update(updates);
        roomRef2.set({
            time: new Date().getTime(),
            read: 1,
            message: message
        });
        roomRef1.set({
            time: new Date().getTime(),
            read: 0,
            message: message
        });
        roomListRef.set({
            time: new Date().getTime(),
            message: message,
            roomID: roomID
        })
        axios({
            url: serverURL + 'index/push',
            method: 'post',
            data: {
                MemberID: route.params.MemberID,
                PushType: 'chat',
                Nick: route.params.nick,
                Msg: message,
            }
        });
    }

    const onFcm = async () => {
        // dbRef.child('info').on('child_added', function(snapshot) {
        //     if(snapshot.key == 'count') setCount(snapshot.val());
        // });
        // dbRef.child('info').on('child_changed', function(snapshot) {
        //     if(snapshot.key == 'count') setCount(snapshot.val());
        // });

        dbRef.child('list').on('child_added', function(snapshot) {
            addParseChatData(snapshot.val())
            roomRef1.child('read').set(0);
        });
    }

    const checkRoom = () => {
        roomRef1.child('read').set(0);
    }

    const ary = [];

    const addParseChatData = (data) => {
        if(!data) return;
        setChatData((old) => [ ...old, data ])
    }

    const onPrev = () => {
        if(route.params.setInitList) {
            route.params.setInitList(true);
            route.params.setIsLoading(true);
            navigation.goBack();
        }
        else {
            navigation.goBack();
        }
    }

    return (
        <SafeAreaView style={styles.SafeAreaView}>
            <View style={styles.ContentView}>
                <PushPopup navigate={navigation.navigate} pageType={'chat'}/>
                <HeaderSub
                    page='normal'
                    navigation={navigation}
                    title={pageName}
                    onPrev={() => onPrev()}
                />
                
                <View style={{marginTop:70, flex:1}}>
                    {chatData ? <ChattingView chatData={chatData} keyboardHeight={keyboardHeight} userId={uid} userNick={route.params.nick}/>: null}
                </View>
                <ChattingButton 
                    insetMessage={insetMessage}
                    keyboardHeight={keyboardHeight}
                    placeholder={'메시지를 입력하세요'}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    chatNoticeText: {
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        color: '#191919',
        fontSize: 13,  
        marginLeft: 12,      
    },
    chatNoticeView: {
        height: 40, 
        backgroundColor: '#FFFFFF',
        width:'100%',
        paddingTop:10,
        paddingBottom:10,
        paddingLeft:10,
        paddingRight:10,
        flexWrap: "wrap",
        flexDirection: "row",
        position:'absolute',
        top:70,
        zIndex:5,
        // justifyContent: 'center',
        // alignItems: 'center',
        // alignContent: 'center',
    },
    buttonView:{
        width:'100%',
        height:70,
        paddingTop:15,
        paddingBottom:15,
        paddingLeft:20,
        paddingRight:20,
        flexWrap: "wrap",
        flexDirection: "row",
        position:'absolute',
        bottom:0,
        backgroundColor:'white',
        zIndex:5
    },
    SafeAreaView:{
        width:'100%',
        height:'100%',
        backgroundColor:'white',
    },
    ContentView:{
        position:'relative',
        height:'100%'
    },
    Content:{
        marginTop:50,
    },
    Row:{
        flexDirection: "row",
        flexWrap: "wrap",
    },
    Header: {
        backgroundColor: 'white',
        paddingTop: 15,
        paddingBottom: 15,
        paddingLeft: 10,
        paddingRight: 10,
        borderBottomWidth:1,
        borderBottomColor:'#9e9e9e'
    },
    listContent: {
        borderBottomColor:'#9e9e9e',
        borderBottomWidth:1,
        paddingTop: 20,
        paddingBottom: 15,
        paddingLeft:20,
        paddingRight:20,
        backgroundColor: 'white',
        width: '100%',
        maxWidth: 1024
    },
    ContentView: {
        flex: 1
    },
});

export default UserChat;