import * as React from 'react';
import { useState, useEffect, useRef, useContext } from 'react';
import { Dimensions, StyleSheet, View, ActivityIndicator} from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';

import HeaderPopup from './../components/HeaderPopup';
import PushPopup from './../components/PushPopup';
import Popup from './../components/Popup';
import LoadingBar from './../components/LoadingBar';

import { Context } from './../context/index';
import { webURL, serverURL } from './../../config.json';

import axios from 'axios';

const MotherDetail = ({route, navigation}) => {
    const modalText = `로그인 후 이용하실 수 있습니다
로그인 하시겠습니까?`;

    const [isPopup, setIsPopup] = useState(false);
    const { state: { uid, id }, dispatch } = useContext( Context );
    let MemberID = id;
    let url = webURL + 'listBoard.html';
    let [BoardUID, setBoardUID] = useState(route.params.BoardUID);
    let [headerTitle, setHeaderTitle] = useState(route.params.headerTitle);
    let [myPage, setMyPage] = useState(route.params.myPage || false);
    let [isChat, setIsChat] = useState(false);
    let [targetData, setTargetData] = useState({
        state: 0,
        info: {}
    });

    let webviewRef = useRef();

    useEffect(() => {
        const getTarget = async () => {
            const result = await axios({
                url: serverURL + 'user/userInfo',
                method: 'get',
                params: {
                    MemberID: route.params.MemberID,
                    IsResignUp: 0                
                }
            });
            const data = result.data;
            setTargetData(data);
            setIsChat(uid == data.info.MemberUID ? false : true);
        };
        getTarget();
    }, [])

    const moveLoginPage = () => {
        setIsPopup(false);
        navigation.navigate('Login', {});
    }

    /** 웹뷰 ref */
    const handleSetRef = _ref => {
      webviewRef = _ref;
    };

    const reload = () => {
        webviewRef.reload();
    }

    const handleOnMessage = (message) => {
        console.log('handleOnMessage');
        const { nativeEvent } = message;
        const data = JSON.parse(nativeEvent.data);
        if(data.type == 'fin') {
            navigation.goBack();
        }
        if(data.type == 'delete') {
            dispatch({type: 'SET_PAGERESET', pageReset: 1});
            navigation.navigate('MotherList', {});
        }
        if(data.type == 'update') {
            navigation.navigate('MotherUpdate', {
                BoardUID: BoardUID,
                reload: reload,
                myPage: myPage
            });
        }
        
    };
    const handleEndLoading = e => {
        console.log("handleEndLoading");
        /** rn에서 웹뷰로 정보를 보내는 메소드 */
        webviewRef.postMessage( JSON.stringify({
            type: "pageInfo",
            data: {
                MemberID: MemberID,
                BoardUID: BoardUID,
                BoardType: 'mother'
            }
        }));
    };

    const moveChat = async () => {
        if(targetData.status == 200) {
            id ? navigation.navigate('UserChat', {
                nick: route.params.NickName,
                uid: targetData.info.MemberUID,
                MemberID: targetData.info.MemberID,
            }) : setIsPopup(true)
        }
        else {
            //회원아님
        }
    }

    return (
        <SafeAreaView>
            <View style={styles.ContentView}>
                <PushPopup navigate={navigation.navigate}/>
                <Popup 
                    isPopup={isPopup} 
                    setIsPopup={value => setIsPopup(value)} 
                    modalText={modalText}
                    onPressOK={() => moveLoginPage()}
                />
                <HeaderPopup
                    navigation={navigation}
                    title={headerTitle}
                    moveChat={() => moveChat()}
                    isChat={isChat}
                />
                <WebView 
                    // ref={}
                    style={{marginTop:70, flex:1}} 
                    source={{ uri: url }} 
                    ref={handleSetRef}
                    startInLoadingState={true}
                    renderLoading={() => <LoadingBar/>}
                    incognito={true} //캐시 비우기
                    javaScriptEnabled={true}
                    onLoadEnd={handleEndLoading}
                    onMessage={handleOnMessage}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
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
    }
});

export default MotherDetail;