import * as React from 'react';
import { useState, useEffect, useContext, useRef } from 'react';
import { Dimensions, StyleSheet, FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import HeaderSub from '../components/HeaderSub';
import PushPopup from './../components/PushPopup';
import ChatListView from './../components/ChatListView';

import { Context } from './../context/index';
import { serverURL } from './../../config.json';
import { firebaseDB } from './../utils/firebase';

import axios from 'axios';

const MyChatList = ({navigation}) => {
    const flatlistRef = useRef();
    //context
    const { state: { uid, id, extra }, dispatch } = useContext( Context );

    //firebase
    const fbDB = firebaseDB;
    const roomRef = fbDB.ref(`room/${uid}`);
    const userDBRef = fbDB.ref(`userChat`);

    /*
    userData : DB에서 얻어온 고객정보
    roomData : fcm에서 받은 방과 그 방의 유저 정보 -> userData와 매칭해서 사용
    initList : 리스트에 처음왔을 때, 채팅방에서 다시 돌아왔을 때 true->false로 데이터 새로받음
    isLoading: 데이터를 새로 받을 땐, 새로운 데이터를 받지않음
    */
    const [pageName, setPageName] = useState('채팅내역');
    const [userData, setUserData] = useState({});
    const [roomData, setRoomData] = useState([]);
    const [initList, setInitList] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    const [test, stest] = useState(0);

    //뱃지처리?

    useEffect(() => {
        /*
        isLoading이 false일 때 새로운 채팅이 온것을 받을 리스너
        userChat으로 넘어가고 돌아왔을대 고객정보 initList가 조건인거에서 리프레시 안하고 이거만으로 계속 처리되는지 확인해보기
        고객정보가 없는 채팅방이 생기면 고객정보 호출하기
        */
        console.log('useEffect isLoading' + isLoading)
        if(isLoading) {
            roomRef.off('child_changed');
            roomRef.off('child_added');
        }
        else {
            roomRef.on('child_changed', (data) => {
                console.log(data.val())
                console.log(data.key)
                //flatlist를 토대로 roomData의 index를 알아내서 제거
                //flatlist에 추가 (roomData에 추가)

                let key = data.key;
                userDBRef.child(key).child('list').limitToLast(1).once('value', async function(d) {
                    d = d.val();
                    if(d) {
                        const targetUID = key.replace(uid, '').replace('_', '');
                        setRoomData([{
                            ...d[Object.keys(d)[0]],
                            read: data.val().read,
                            room: key,
                            target: targetUID
                        }, ...roomData.filter(room => room.room != data.key)]);
                    }
                })
            });

            roomRef.on('child_added', (data) => {
                if(data.val().time > new Date().getTime() - 5000) {
                    const roomTmp = [];
                    let userTmp = {};

                    let key = data.key;
                    userDBRef.child(key).child('list').limitToLast(1).once('value', async function(d) {
                        d = d.val();
                        if(d) {
                            const targetUID = key.replace(uid, '').replace('_', '');

                            const userDataResult = await axios({
                                url: serverURL + 'user/userInfo',
                                method: 'get',
                                params: {
                                    MemberUID: [targetUID],
                                    type: 'UIDList',
                                }
                            })

                            setRoomData([{
                                ...d[Object.keys(d)[0]],
                                read: data.val().read,
                                room: key,
                                target: targetUID
                            },  ...roomData.filter(room => room.room != data.key)]);
                            if(userDataResult.data.status == 200) setUserData(() => {return {
                                ...userData,
                                ...userDataResult.data.info
                            }});
                        }
                    })
                    
                }
            });
        }
        return () => {
            roomRef.off('child_changed');
            roomRef.off('child_added');
        }
    }, [isLoading])

    useEffect(() => {
        /*
        firebase에서 채팅 방과 그 방의 마지막 내역을 얻어옴
        방정보로 고객 uid ary를 얻음 -> DB에서 고객정보 불러옴
        */
        if(initList) {
            setInitList(() => false);
            setRoomData(() => []);
            roomRef.orderByChild('time').once('value', async (data) => {
                const roomTmp = [];
                const userTmpAry = [];
                let userTmp = {};
                
                for(let i = data['_snapshot']['childrenCount'] - 1; i >= 0; i--) {
                    let key = data['_snapshot']['childKeys'][i];
                    let val = data['_snapshot']['value'][key];
                    console.log(val)
                    const targetUID = key.replace(uid, '').replace('_', '');
                    roomTmp.push({
                        message: val.message,
                        writeDate: val.time,
                        read: val.read,
                        room: key,
                        target: targetUID,
                        uid: uid
                    })
                    userTmpAry.push(targetUID);
                }

                const userDataResult = await axios({
                    url: serverURL + 'user/userInfo',
                    method: 'get',
                    params: {
                        MemberUID: userTmpAry,
                        type: 'UIDList',
                    }
                })

                if(userDataResult.data.status == 200) userTmp = userDataResult.data.info;
                
                setRoomData(() => roomTmp);
                setUserData(() => {return {
                    ...userData,
                    ...userTmp
                }});
                setIsLoading(() => false);
            });
        }        
    }, [initList])

    // roomRef.child('1').on('child_added', (data) => {
    const moveChatRoom = (item) => {
        roomRef.off('child_changed');
        roomRef.off('child_added');
        navigation.navigate('UserChat', {
            nick: item.NickName,
            uid: item.MemberUID,
            MemberID: item.MemberID,
            setInitList: setInitList,
            setIsLoading: setIsLoading
        })
    }

    const renderItem = ({index, item}) => {
        return (
        <ChatListView
            moveChatRoom={() => moveChatRoom(userData[item.target])}
            chatData={item}
            userData={userData[item.target]}
        />)
    }

    return (
        <SafeAreaView  style={styles.SafeAreaView}>
            <View style={styles.ContentView}>
                <HeaderSub
                    page={'normal'}
                    navigation={navigation}
                    title={pageName}
                />
                <PushPopup navigate={navigation.navigate}/>
                <View style={[styles.Content]}>
                    { roomData[0] ? 
                    <FlatList 
                        ref={flatlistRef}
                        data={roomData}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.room.toString() }
                    /> :
                    null }
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    testBorder: {
        borderWidth: 1,
        borderColor: '#191919',
    },
    SafeAreaView:{
        width:'100%',
        height:'100%',
        backgroundColor:'white',
    },
    ContentView:{
        position:'relative',
        height:'100%',
    },
    Content:{
        flex:1,
        marginTop:70,
    },
    Row:{
        flexDirection: "row",
        // flexWrap: "wrap",
    },
});

export default MyChatList;