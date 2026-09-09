import * as React from 'react';
import { StyleSheet, ScrollView, View, Text, FlatList, Platform, Dimensions} from 'react-native';
import {useRef} from 'react';
// import { FlatList } from 'react-native-gesture-handler';

const ChattingView = (props) => {
    const userId = props.userId;
    const chatData = props.chatData;
    const chatItemStyle = props.chatItemStyle;
    let chatListDate = '';
    let flatList = useRef(null);
    const banList = ['계좌이체', '계좌', '계좌번호', '송금', '은행', '카카오페이', '카카오', '네이버페이', '현금', '얼마'];
    

    const chatRight = (data, index) => {
        let chatDateInfo = parseDate(parseInt(data.writeDate));
        let result = [];
        let flag = banList.filter(value => data.message.indexOf(value) != -1);
        console.log(data.message)
        if(chatDateInfo != chatListDate) {
            chatListDate = chatDateInfo;
            result.push((<View><Text style={{textAlign:'center'}}>{chatListDate}</Text></View>))
        }

        if(flag.length) {
            result.push((<View key={index.toString()} style={[styles.ChatItemRight, chatItemStyle, (index+1==chatData.length?{marginBottom:30}:{display:'flex'})]}>
            <View style={styles.ItemArea}>
                <View style={[styles.ChatBubbleHome, {backgroundColor:'#DDEED4', borderWidth: 0.5, borderColor:'#D4D4D4'}]}>
                    <Text style={[styles.chatText, {color:'#FF0000'}]}>{"금지어 입니다."}</Text>
                </View>
                <Text style={{textAlign:'right'}}>{parseTime(parseInt(data.writeDate))}</Text>
            </View>
            <View style={styles.ItemArea}>
                <View style={[styles.noticeBubble]}>
                    <Text style={[styles.chatText, {color:'#FF0000', fontSize: 12}]}>{"알림 '나눔마켓'은 아름다운 나눔문화를 위해서 만들어졌습니다.\n따라서, 이익을 목적으로 한 유료거래를 금지합니다."}</Text>
                    <Text style={[styles.chatText, {color:'#878787', fontSize: 10}]}>{"※유료거래가 적발되면 앱 이용에 제한이 있을 수 있습니다.\n※택배거래 시, 착불 거래가 원칙입니다."}</Text>
                </View>
            </View>
            </View>))
        }
        else {
            result.push((<View key={index.toString()} style={[styles.ChatItemRight, chatItemStyle, (index+1==chatData.length?{marginBottom:30}:{display:'flex'})]}>
            <View style={styles.ItemArea}>
                <View style={styles.ChatBubbleHome}>
                    <Text style={[styles.chatText, {color:'#FFFFFF'}]}>{data.message}</Text>
                </View>
                <Text style={{textAlign:'right'}}>{parseTime(parseInt(data.writeDate))}</Text>
            </View>
            </View>))
        }
        return result;        
    }


    
    const chatLeft = (data, index) => {        
        let chatDateInfo = parseDate(parseInt(data.writeDate));
        let result = [];
        let flag = banList.filter(value => data.message.indexOf(value) != -1);
        if(chatDateInfo != chatListDate) {
            chatListDate = chatDateInfo;
            result.push((<View><Text style={{textAlign:'center'}}>{chatListDate}</Text></View>))
        }
        if(flag.length) {
            result.push((<View key={index.toString()} style={[styles.ChatItemLeft, chatItemStyle, (index+1==chatData.length?{marginBottom:30}:{display:'flex'})]}>
            <View style={styles.ItemArea}>
                <Text style={{display:'flex'}}>{props.userNick || '상담원'}</Text>
                <View style={[styles.ChatBubbleAway, {borderWidth: 0.5, borderColor:'#D4D4D4'}]}>
                    <Text style={[styles.chatText, {color:'#FF0000'}]}>{"금지어 입니다."}</Text>
                </View>
                <Text style={{textAlign:'left'}}>{parseTime(parseInt(data.writeDate))}</Text>
            </View>
            <View style={styles.ItemArea}>
                <View style={[styles.noticeBubble, {backgroundColor: '#FFFFFF'}]}>
                    <Text style={[styles.chatText, {color:'#FF0000', fontSize: 12}]}>{"알림 '나눔마켓'은 아름다운 나눔문화를 위해서 만들어졌습니다.\n따라서, 이익을 목적으로 한 유료거래를 금지합니다."}</Text>
                    <Text style={[styles.chatText, {color:'#878787', fontSize: 10}]}>{"※유료거래가 적발되면 앱 이용에 제한이 있을 수 있습니다.\n※택배거래 시, 착불 거래가 원칙입니다."}</Text>
                </View>
            </View>
            </View>))
        }
        else {
            result.push((<View key={index.toString()} style={[styles.ChatItemLeft, chatItemStyle, (index+1==chatData.length?{marginBottom:30}:{display:'flex'})]}>
            <View style={styles.ItemArea}>
                <Text style={{display:'flex'}}>{props.userNick || '상담원'}</Text>
                <View style={[styles.ChatBubbleAway, {borderWidth: 0.5, borderColor:'#D4D4D4'}]}>
                    <Text style={[styles.chatText, {color:'#191919'}]}>{data.message}</Text>
                </View>
                <Text style={{textAlign:'left'}}>{parseTime(parseInt(data.writeDate))}</Text>
            </View>
            </View>))
        }
        return result;
        
    }

    const parseDate = (chatDate) => {
        chatDate = new Date(chatDate);
        let onlyDate = `${chatDate.getFullYear()}.${(chatDate.getMonth()+1) < 10 ? '0' : '' }${(chatDate.getMonth()+1)}.${chatDate.getDate() < 10 ? '0' : ''}${chatDate.getDate()}`;
        return onlyDate;
    }
    
    const parseTime = (chatDate) => {
        chatDate = new Date(chatDate);
        let onlyTime = `${(chatDate.getHours()) < 10 ? '0' : '' }${chatDate.getHours()}:${(chatDate.getMinutes()) < 10 ? '0' : '' }${chatDate.getMinutes()}`;//:${chatDate.getSeconds() < 10 ? '0' : ''}${chatDate.getSeconds()}`;
        return onlyTime;
    }

    return (
        <View style={[styles.ChattingView, Platform.OS == 'ios' ? {marginBottom: props.keyboardHeight} : null]}>
            <FlatList
                 showsVerticalScrollIndicator={false}
                ref={elem => (flatList = elem)}
                data={chatData}
                renderItem={({item, index})=>{ return (userId == item.uid) ? chatRight(item, index) : chatLeft(item, index)}}
                onContentSizeChange= {()=> props.keyboardHeight ? null : flatList.scrollToEnd()} 
                // keyExtractor={(item, index) => index.toString()}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    Row:{
        flexDirection: "row",
        flexWrap: "wrap",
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
    ChattingView:{
        flex:1,
        marginTop:-10,
        padding:15,
        paddingBottom: 0,
        // marginBottom:40,
        paddingBottom: 70,
        backgroundColor: '#F9FFEB',
    },
    ChatItemLeft:{
        alignItems:'flex-start'
    },
    ChatItemRight:{
        alignItems:'flex-end'
    },
    ItemArea:{
        marginBottom:15
    },
    ChatBubbleHome:{
        maxWidth:350,
        // height: 35,
        // borderWidth:1,
        paddingTop:8,
        paddingBottom:8,
        paddingLeft:10,
        paddingRight:10,
        borderRadius:5,
        borderBottomEndRadius: 0,
        marginBottom:2,
        backgroundColor:'#92D14F',
    },
    noticeBubble:{
        width: '100%',
        // height: 35,
        // borderWidth:1,
        paddingTop:8,
        paddingBottom:8,
        paddingLeft:10,
        paddingRight:10,
        borderRadius:5,
        marginBottom:2,
        backgroundColor:'#DDEED4', 
        borderWidth: 0.5, 
        borderColor:'#D4D4D4'
    },
    ChatBubbleAway:{
        maxWidth:350,
        backgroundColor:'black',
        paddingTop:8,
        paddingBottom:8,
        paddingLeft:10,
        paddingRight:10,
        borderRadius:5,
        borderTopStartRadius: 0,
        marginTop:2,
        marginBottom:2,
        backgroundColor: '#FFFFFF',
    }
});

export default ChattingView;