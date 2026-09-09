import * as React from 'react';
import { useState, useEffect, useRef, useContext } from 'react';
import { Dimensions, StyleSheet, View} from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';

import PushPopup from './../components/PushPopup';
import Button from './../components/Button';
import HeaderPopup from './../components/HeaderPopup';
import Selector from './../components/Selector';
import LoadingBar from './../components/LoadingBar';

import { Context } from './../context/index';
import { webURL } from './../../config.json';

const ReviewUpdate = ({route, navigation}) => {

    const { state: { uid, id }, dispatch } = useContext( Context );

    let reload = route.params.reload;
    let BoardUID = route.params.BoardUID;
    let url = webURL + 'updateBoard.html';
    let [myPage, setMyPage] = useState(route.params.myPage || false);

    let webviewRef = useRef();

    /** 웹뷰 ref */
    const handleSetRef = _ref => {
      webviewRef = _ref;
    };


    const handleOnMessage = (message) => {
        // console.log('handleOnMessage');
        const { nativeEvent } = message;
        const data = JSON.parse(nativeEvent.data);
        console.log(data);
        if(data.type == 'fin') {
            reload();
            navigation.goBack();
        }
        if(data.type == 'updated') {
            reload();
            if(myPage) {
                dispatch({type: 'SET_PAGERESET', pageReset: 1});
                navigation.navigate('MyBoardList', {});
            }
            else {
                switch(data?.info?.boardType) {
                    case 'review':
                        if(data.info.mainCategory == 'apply') {
                            dispatch({type: 'SET_PAGERESET', pageReset: 1});
                            navigation.navigate('ReviewList', {
                                pageName: '지원사업 후기 게시판',
                                MainCategory: 'apply',
                            })
                        }
                        else if(data.info.mainCategory == 'use') {
                            dispatch({type: 'SET_PAGERESET', pageReset: 1});
                            navigation.navigate('ReviewList', {
                                pageName:'APP 사용 후기 게시판',
                                MainCategory: 'use',
                            })
                        }
                        else {
                            navigation.goBack();
                        }
                        break;
                    case 'mother':
                        if(data.info.mainCategory == 'info') {
                            dispatch({type: 'SET_PAGERESET', pageReset: 1});
                            navigation.navigate('MotherList', {
                                pageName: '유용한 정보',
                                MainCategory: 'info',
                            })
                        }
                        else if(data.info.mainCategory == 'market') {
                            dispatch({type: 'SET_PAGERESET', pageReset: 1});
                            navigation.navigate('MotherList', {
                                pageName:'나눔마켓',
                                MainCategory: 'market',
                            })
                        }
                        else {
                            navigation.goBack();
                        }
                        break;
                    case 'QNA':
                        if(data.info.mainCategory == 'question') {
                            dispatch({type: 'SET_PAGERESET', pageReset: 1});
                            navigation.navigate('QNAList', {
                                pageName: '질문 게시판',
                                MainCategory: 'question',
                            })
                        }
                        else {
                            navigation.goBack();
                        }
                        break;
                    default:
                        navigation.goBack();
                        break;
                }
            }
        }
    };

    const handleEndLoading = e => {
        // console.log("handleEndLoading");
        /** rn에서 웹뷰로 정보를 보내는 메소드 */
        webviewRef.postMessage( JSON.stringify({
            type: "pageInfo",
            data: {
                BoardUID: BoardUID,
            }
        }));
    };

    return (
        <SafeAreaView>
            <View style={styles.ContentView}>
                <PushPopup navigate={navigation.navigate}/>
                <HeaderPopup
                    navigation={navigation}
                    title={'글수정'}
                />
                <WebView 
                    // ref={}
                    style={{marginTop:70, flex:1}} 
                    source={{ uri: url }} 
                    ref={handleSetRef}
                    incognito={true} //캐시 비우기
                    javaScriptEnabled={true}
                    startInLoadingState={true}
                    renderLoading={() => <LoadingBar/>}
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
});

export default ReviewUpdate;