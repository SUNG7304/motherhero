import * as React from 'react';
import { StyleSheet, View, Image, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { serverURL } from './../../config.json';

const ChatListView = (props) => {

    const parseDate = (date) => {
        let today = new Date();
        let d = new Date(date);
        if(d.getDate() == today.getDate() && d.getMonth() == today.getMonth() && d.getFullYear() == today.getFullYear()) {
            return (d.getHours() < 10 ? '0' + d.getHours() : d.getHours()) + ':' + (d.getMinutes() < 10 ? '0' + d.getMinutes() : d.getMinutes());
        }
        else {
            return ((d.getMonth()+1) < 10 ? '0' + (d.getMonth()+1) :(d.getMonth()+1)) + '월 ' + (d.getDate() < 10 ? '0' + d.getDate() : d.getDate()) + '일';
        }
        
    }

    return (
        <TouchableOpacity 
            style={[styles.chatContent, styles.Row]}
            onPress={() => props.moveChatRoom()}
        >
            <View style={[styles.imageView]}>
                <ImageBackground 
                    source={props?.userData?.ProfilePath != '' ? {uri: serverURL + props?.userData?.ProfilePath} : require('./../assets/images/icons/iconImg.png')}
                    // source={require('./../assets/images/icons/iconImg.png')}
                    style={[styles.userImage]} imageStyle={styles.userImageStyle}>
                </ImageBackground>
            </View>
            <View 
                style={[styles.userInfoView]}
                onPress={() => props.moveChatRoom()}
            >
                <View style={[styles.userNameView, styles.Row]}>
                    <Text style={styles.userName}>
                        {props?.userData?.NickName}
                    </Text>
                    <Text style={styles.date}>
                        {parseDate(props.chatData.writeDate)}
                    </Text>
                    {props?.chatData.read ? <View style={styles.b}></View> : null}
                </View>
                <View style={styles.userNicknameView}>
                    <Text style={styles.userNickname} numberOfLines={1}>
                        {props?.chatData?.message}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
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
    chatContent: {
        width: '100%',
        height: 120,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        alignContent: 'center',
        padding: 15,
        borderBottomColor: '#DCDCDC',
        borderBottomWidth: 1,
    },
    userInfoView: {
      flex:1,
      height: '100%',
      position: 'relative'
    },
    userNameView: {
      flex: 1,
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      position: 'relative',
    },
    userName: {
      includeFontPadding:false,
      fontFamily:'NotoSansKR-Regular',
      color: '#191919',
      fontSize: 20,
    },
    date: {
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        color: '#191919',
        fontSize: 15,
    },
    b: {
        backgroundColor: '#EE0000',
        width: 10,
        height: 10,
        borderRadius: 10,
        position: 'absolute',
        right: 5,
        top: 5
    },
    userNicknameView: {
      flex: 1,
    },
    userNickname: {
      includeFontPadding:false,
      fontFamily:'NotoSansKR-Regular',
      color: '#191919',
      fontSize: 13
    },
    userImage: {
      width: 70,
      height: 70,
      marginRight: 10
    },
    userImageStyle: {
      borderRadius: 90
    },
});

export default ChatListView;