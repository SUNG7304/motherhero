import * as React from 'react';
import { useState, useEffect, useContext } from 'react';
import { Dimensions, StyleSheet, ScrollView, View, Image, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useIsFocused } from '@react-navigation/native';
import axios from 'axios';

import HeaderSub from './../components/HeaderSub';
import Button from './../components/Button';
import ImageButton from './../components/ImageButton';
import { serverURL } from './../../config.json';
import PushPopup from './../components/PushPopup';
import { Context } from './../context/index';
import PageNation from '../components/PageNation';

const ServiceInfoList = ({route, navigation}) => {
    const isFocused = useIsFocused();
    const { state: { uid, id, pageData: { limit, page, pageReset, searchData } }, dispatch } = useContext( Context );

    const [pageName, setPageName] = useState('검색');
    const [searchText, setSearchText] = useState(route.params.text);
    const [searchType, setSearchType] = useState(route.params.searchType);
    const [loading, setLoading] = useState(false);
    const [total, setTotal] = useState(0);
    const [searchList, setSearchList] = useState([]);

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
            console.log('search list :: page data reset');
            dispatch({
                type: 'SET_PAGEDATARESET',
                limit: 10,
                searchData: {
                    SubCategoryUID: 0,
                    BoardType: route.params.searchType,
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
            url: serverURL + 'index/search',
            method: 'get',
            params: {
                page: page,
                limit: limit,
                searchText: searchText,
                searchType: searchType,

            }
        });
        const data = result.data;
        if(data.info[0]) {
            setTotal(data.count);
            setSearchList(data.info);
            setLoading(() => false);
        }
    }

    const changePage = p => {
        dispatch({
            type: 'SET_PAGE',
            page: p
        });
    }

    const onPressRenderItem = (item) => {
        if(searchType == 'age') {
            navigation.navigate('ServiceDetail', {
                text: item.SubCategoryName,
                boardUID: item.BoardUID,
                googleForm: item.GoogleLink,
            })
        }
        if(searchType == 'baby') {
            navigation.navigate('BabyDetail', {
                headerTitle: item.SubCategoryName,
                BoardUID: item.BoardUID,
            })
        }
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

    const renderList = () => {
        return searchList.map((item) => (
            <TouchableOpacity 
                style={styles.listContent} 
                onPress={() => onPressRenderItem(item)}>
                <Text style={styles.listTitle}>
                    {item.BoardTitle}
                </Text>
                <View style={styles.listWriteInfo}>
                    <Text style={styles.listWriter} numberOfLines={1}>
                        {item.MainCategory + ' > ' + item.SubCategoryName}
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
                    title={pageName}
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
        width:80,
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        fontSize: 13,
        marginTop:2,
        color:'#AAAAAA',
        textAlign: 'right',
    }
});

export default ServiceInfoList;