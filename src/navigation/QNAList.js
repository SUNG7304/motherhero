import * as React from 'react';
import { useState, useEffect, useContext } from 'react';
import { Dimensions, StyleSheet, ScrollView, View, Image, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useIsFocused } from '@react-navigation/native';
import axios from 'axios';

import PushPopup from './../components/PushPopup';
import HeaderSub from '../components/HeaderSub';
import Button from '../components/Button';
import ImageButton from './../components/ImageButton';
import PageNation from '../components/PageNation';
import Popup from '../components/Popup';
import { serverURL } from './../../config.json';
import { Context } from './../context/index';



const QNAList = ({route, navigation}) => {

    const isFocused = useIsFocused();
    const modalText = `로그인 후 이용하실 수 있습니다
로그인 하시겠습니까?`;
    const { state: { uid, id, pageData: { limit, page, pageReset, searchData } }, dispatch } = useContext( Context );

    const [pageName, setPageName] = useState(route.params.pageName);
    const [MainCategory, setMainCategory] = useState(route.params.MainCategory);
    const [isPopup, setIsPopup] = useState(false);
    const [loading, setLoading] = useState(false);
    const [total, setTotal] = useState(0);
    const [QNAListData, setQNAListData] = useState([]);

    useEffect(() => {
    }, [])

    useEffect(() => {
        if(route) {
            if(route.params) {
                if(route.params.pageName) {
                    setPageName(route.params.pageName)
                    setMainCategory(route.params.MainCategory)
                }
            }
        }
        if(!pageReset && !loading) {
            getList();
        }
    }, [isFocused]);

    useEffect(() => {
        if(pageReset && !loading) {
            console.log('mother list :: page data reset');
            dispatch({
                type: 'SET_PAGEDATARESET',
                limit: 10,
                searchData: {
                    MainCategory: MainCategory,
                    BoardType: 'QNA'
                }
            });
        }
    }, [pageReset]);

    useEffect(() => {
        if(!pageReset && !loading) {
            getList();
        }
    }, [page, pageReset]);

    const goBack = () => {
        navigation.navigate('QNA', {});
        return true;
    }

    const getList = async () => {
        if(loading) return;
        setLoading(() => true);

        const result = await axios({
            url: serverURL + 'index/board',
            method: 'get',
            params: {
                ...searchData,
                page: page,
                limit: limit,
                IsResignUp: 0
            }
        });
        const data = result.data;
        if(data.status == 200) {
            setTotal(data.count);
            setQNAListData(data.info);
            setLoading(() => false);
        }
    }

    const onPressRenderItem = (uid, id, nick) => {
        console.log(uid, id, nick)
        navigation.navigate('QNADetail', {
            BoardUID : uid,
            headerTitle: pageName,
            MemberID: id,
            NickName: nick,
        })
    }

    const parseDate = (boardDate) => {
        boardDate = new Date(boardDate);
        let onlyDate = `${boardDate.getFullYear()}.${(boardDate.getMonth()+1) < 10 ? '0' : '' }${(boardDate.getMonth()+1)}.${boardDate.getDate() < 10 ? '0' : ''}${boardDate.getDate()}`;
        let onlyTime = `${(boardDate.getHours()) < 10 ? '0' : '' }${boardDate.getHours()}:${(boardDate.getMinutes()) < 10 ? '0' : '' }${boardDate.getMinutes()}:${boardDate.getSeconds() < 10 ? '0' : ''}${boardDate.getSeconds()}`;
        const d = new Date();
        const year = d.getFullYear(); 
        const month = d.getMonth() + 1; 
        const date = d.getDate(); 
        const today = `${year}.${month >= 10 ? month : '0' + month}.${date >= 10 ? date : '0' + date}`;
        return onlyDate == today ? onlyTime : onlyDate;
    }
    
    const moveWritePage = () => {
        id ? navigation.navigate('QNAWrite', {
            MainCategory: MainCategory
        }) : setIsPopup(true)
    }

    const moveLoginPage = () => {
        setIsPopup(false);
        navigation.navigate('Login', {});
    }

    const changePage = p => {
        dispatch({
            type: 'SET_PAGE',
            page: p
        });
    }

    const renderList = () => {
        return QNAListData.map((item) => (
            <TouchableOpacity 
                style={styles.listContent} 
                onPress={() => onPressRenderItem(item.BoardUID, item.MemberID, item.NickName)}
            >
                <Text style={styles.listTitle}>
                    {item.BoardTitle}
                </Text>
                <View style={styles.listWriteInfo}>
                    <Text style={styles.listWriter}>
                        {item.NickName}
                    </Text>
                    <Text style={styles.listDate}>
                        {parseDate(item.BoardDate)}
                    </Text>
                </View>
            </TouchableOpacity>
        ));
    }
    
    return (
        <SafeAreaView  style={styles.SafeAreaView}>
            <View style={styles.ContentView}>
                <PushPopup navigate={navigation.navigate}/>
                <Popup 
                    isPopup={isPopup} 
                    setIsPopup={value => setIsPopup(value)} 
                    modalText={modalText}
                    onPressOK={() => moveLoginPage()}
                />
                <ImageButton 
                    image={require('./../assets/images/icons/writeBoard.png')}
                    styles={[styles.writeButton]} 
                    onPress={moveWritePage}
                />
                <HeaderSub
                    page='normal'
                    navigation={navigation}
                    title={pageName}
                    onPrev={() => {
                        navigation.navigate('QNA', {})
                    }}
                />
                <ScrollView
                    style={styles.Content}
                >
                    {renderList()}
                    <PageNation
                        total={total}
                        limit={limit}
                        page={page}
                        changePage={p => changePage(p)}
                    />
                </ScrollView>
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
        height:'100%',
    },
    Content:{
        marginTop:70,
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
    listTitle: {
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        fontSize: 17,
        color:'#191919',
        marginBottom: 7
    },
    listWriteInfo: {
        flexDirection: 'row',
        position: 'relative',
    },
    listWriter: {
        color: 'gray'
    },
    listDate: {
        position: 'absolute',
        right:0
    },
    writeButton: {
        width: 110,
        height: 110,
        position: 'absolute',
        right: -15,
        bottom: -15,
        zIndex: 5
    },
});

export default QNAList;