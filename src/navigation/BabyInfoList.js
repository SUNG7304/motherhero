import * as React from 'react';
import { useState, useEffect, useContext, useRef } from 'react';
import { Dimensions, StyleSheet, ScrollView, View, Image, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useIsFocused } from '@react-navigation/native';
import axios from 'axios';

import HeaderSub from '../components/HeaderSub';
import Button from './../components/Button';
import ImageButton from './../components/ImageButton';
import PushPopup from './../components/PushPopup';
import PageNation from '../components/PageNation';

import { Context } from './../context/index';
import { serverURL, webURL } from './../../config.json';

const BabyInfoList = ({route, navigation}) => {
    const isFocused = useIsFocused();
    const { state: { uid, id, pageData: { limit, page, pageReset, searchData } }, dispatch } = useContext( Context );

    const [headerInfo, setHeaderInfo] = useState(route.params); //type, text
    const [loading, setLoading] = useState(false);
    const [total, setTotal] = useState(0);
    const [babyList, setBabyList] = useState([]);

    useEffect(() => {
    }, [])

    useEffect(() => {
        if(route) {
            if(route.params) {
            }
        }
        if(!pageReset && !loading) {
            getList();
        }
        return () => {}
    }, [isFocused]);

    useEffect(() => {
        if(pageReset && !loading) {
            console.log('baby list :: page data reset');
            dispatch({
                type: 'SET_PAGEDATARESET',
                limit: 10,
                searchData: {
                    SubCategoryUID: headerInfo.type,
                    BoardType: 'baby',
                }
            });
        }
    }, [pageReset]);

    useEffect(() => {
        if(!pageReset && !loading) {
            getList();
        }
    }, [page, pageReset]);


    const getList = async () => {
        if(loading) return;
        setLoading(true);

        const result = await axios({
            url: serverURL + 'index/board',
            method: 'get',
            params: {
                ...searchData,
                page: page,
                limit: limit,
            }
        });
        const data = result.data;
        if(data.info[0]) {
            setTotal(data.count);
            setBabyList(data.info);
            setLoading(() => false);
        }
    }

    const onPressRenderItem = (uid) => {
        navigation.navigate('BabyDetail', {
            headerTitle: headerInfo.text,
            BoardUID: uid,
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
    
    const changePage = p => {
        dispatch({
            type: 'SET_PAGE',
            page: p
        });
    }

    const renderList = () => {
        return babyList.map((item) => (
            <TouchableOpacity 
                style={styles.listContent} 
                onPress={() => onPressRenderItem(item.BoardUID)}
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
                <HeaderSub
                    page='normal'
                    navigation={navigation}
                    title={headerInfo ? headerInfo.text : ''}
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
        height:'100%'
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
        marginTop:5,
        padding: 7,
        paddingLeft:20,
        paddingRight:20,
        position:'relative',
        borderBottomColor: '#DCDCDC',
        borderBottomWidth: 1,
    },
    ContentView: {
        flex: 1
    },
    listTitle: {
        flex:1,
        width:'100%',
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        fontSize: 15,
        color:'#191919',
        marginTop:2,
    },
    listWriteInfo: {
        flexDirection: 'row',
        justifyContent:'space-between',
    },
    listWriter: {
        flex:1,
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        fontSize: 13,
        color:'#AAAAAA',
        marginTop:2,
    },
    listDate: {
        flex:1,
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        fontSize: 13,
        marginTop:2,
        color:'#AAAAAA',
        textAlign: 'right',
    }
});

export default BabyInfoList;