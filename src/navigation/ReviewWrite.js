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

const ReviewWrite = ({route, navigation}) => {

    const { state: { uid, id }, dispatch } = useContext( Context );

    let MemberID = id;
    let url = webURL + 'writeBoard.html';
    const [MainCategory, setMainCategory] = useState(route.params.MainCategory);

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
            dispatch({type: 'SET_PAGERESET', pageReset: 1});
            navigation.navigate('ReviewList', {});
        }
    };
    const handleEndLoading = e => {
        // console.log("handleEndLoading");
        /** rn에서 웹뷰로 정보를 보내는 메소드 */
        webviewRef.postMessage( JSON.stringify({
            type: "pageInfo",
            data: {
                MemberID: MemberID,
                BoardType: 'review',
                MainCategory: MainCategory
            }
        }));
    };

    return (
        <SafeAreaView>
            <View style={styles.ContentView}>
                <PushPopup navigate={navigation.navigate}/>
                <HeaderPopup
                    navigation={navigation}
                    title={'글쓰기'}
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

export default ReviewWrite;