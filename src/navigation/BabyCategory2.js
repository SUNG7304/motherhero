import * as React from 'react';
import { useState, useEffect, useContext } from 'react';
import { Dimensions, StyleSheet, ScrollView, View, Image, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeaderSub from '../components/HeaderSub'
import {AccordionList} from "accordion-collapse-react-native";
import axios from 'axios';
import { Context } from './../context/index';
import { serverURL } from './../../config.json';
import Popup from './../components/Popup'
import PushPopup from './../components/PushPopup';
import ListContentView from './../components/ListContentView';


const BabyCategory2 = ({route, navigation}) => {
    const modalText = `로그인 후 이용하실 수 있습니다
로그인 하시겠습니까?`;
    const { state: { uid, id }, dispatch } = useContext( Context );

    const [subCategoryList, setSubCategoryyList] = useState([]);
    const [isPopup, setIsPopup] = useState(false);
    const [MainCategory, setMainCategory] = useState(route.params.MainCategory);

    useEffect(() => {
        subCategoryList[0] ? '' : getSubCategoryList();
    }, [])

    const getSubCategoryList = async () => {
        const cate = [];
        const result = await axios({
            url: serverURL + 'index/subCategory',
            method: 'get',
            params: {
                BoardType: 'baby',
                MainCategory: MainCategory
            }
        });
        const data = result.data;
        if(data.info[0]) {
            for(let index = 0; index < data.info.length; index++) {
                cate.push({
                    uid: data.info[index].SubCategoryUID,
                    name: data.info[index].SubCategoryName,
                })
            }
            setSubCategoryyList(() => cate);
        }
    }

    const onPressMoveButton = (value) => {
        dispatch({
            type: 'SET_PAGERESET',
            pageReset: 1
        });
        navigation.navigate('BabyInfoList', {
            type: value.uid,
            text: value.name,
        });
    };

    const renderList = () => {
        return subCategoryList.map((value, index) => (
            <ListContentView
                textStyle={styles.listContentText}
                buttonStyle={styles.listContentButton}
                title={value.name}
                onPress={() => onPressMoveButton(value)}
            />
        ))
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
                <HeaderSub
                    page='normal'
                    navigation={navigation}
                    title={MainCategory}
                />
                <ScrollView style={styles.Content}>
                    {subCategoryList.length ? renderList() : null}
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
    listContentArrow:{
        width:20,
        height:20,
        position:'absolute',
        top:15,
        right:22
    },
    listContentText: {
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        color: '#191919',
        fontSize: 15,
    },
    listContentButton: {
        padding:10
    },
});

export default BabyCategory2;