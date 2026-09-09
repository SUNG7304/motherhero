import * as React from 'react';
import { useState, useEffect, useContext } from 'react';
import { Dimensions, StyleSheet, ScrollView, View, Image, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeaderMenu from '../components/HeaderMenu'
import axios from 'axios';
import { Context } from './../context/index';
import { serverURL } from './../../config.json';
import Popup from './../components/Popup'
import PushPopup from './../components/PushPopup';
import BabyBtn from './../components/BabyBtn';
import SearchBox from './../components/SearchBox';


const BabyCategory = ({navigation}) => {
    const modalText = `로그인 후 이용하실 수 있습니다
로그인 하시겠습니까?`;
    const { state: { uid, id }, dispatch } = useContext( Context );

    const [isPopup, setIsPopup] = useState(false);
    const [babyList, setBabyList] = useState([]);

    useEffect(() => {
        babyList[0] ? '' : setBabyList([
            {
                index : 0,
                title : "임신",
                onPress : () => onPressMoveButton('임신'),
                img: require('./../assets/images/icons/icon01.png')
            },
            {
                index : 1,
                title : "태교",
                onPress : () => onPressMoveButton('태교'),
                img: require('./../assets/images/icons/icon02.png')
            },
            {
                index : 2,
                title : "출산준비",
                onPress : () => onPressMoveButton('출산준비'),
                img: require('./../assets/images/icons/icon03.png')
            },
            {
                index : 3,
                title : "산후조리",
                onPress : () => onPressMoveButton('산후조리'),
                img: require('./../assets/images/icons/icon04.png')
            },
            {
                index : 4,
                title : "육아",
                onPress : () => onPressMoveButton('육아'),
                img: require('./../assets/images/icons/icon05.png')
            },
            {
                index : 5,
                title : "부모교육",
                onPress : () => onPressMoveButton('부모교육'),
                img: require('./../assets/images/icons/icon06.png')
            },
            {
                index : 6,
                title : "시설입소정보",
                onPress :() =>  onPressMoveButton('시설입소정보'),
                img: require('./../assets/images/icons/icon07.png')
            }  
        ])
    }, [])

    const onPressMoveButton  = (MainCategory) => {
        navigation.navigate('BabyCategory2', {
            MainCategory: MainCategory,
            navigation: navigation
        });        
    }

    const moveLoginPage = () => {
        setIsPopup(false);
        navigation.navigate('Login', {});
    }

    const appendBabyList = (minIdx, maxIdx) => {
        return (
            <View style={styles.appendBabyList}>
                {babyList.length > 0 ? 
                    babyList.filter(e => { return e.index >= minIdx && e.index < maxIdx }).map((item,index) => {
                        return <BabyBtn 
                            key={"rander_i_"+index}
                            item={item}
                            navigate={navigation.navigate}

                        />
                    })
                :
                null
                }
            </View>
        )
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
                <HeaderMenu navigation={navigation} title="육아 정보"
                     id={id} setIsPopup={value => setIsPopup(value)}/>
                <View style={styles.searchContent}>
                    <SearchBox 
                        navigation={navigation} 
                        searchViewStyle={styles.searchViewStyle}
                        searchPlaceholder={''}
                        isShadow={false}
                        searchType={'baby'}
                    /> 
                </View>
                <ScrollView style={[styles.headerMargin]}>
                    {babyList ? appendBabyList(0,3) : <></>}
                    {babyList ? appendBabyList(3,6) : <></>}
                    {babyList ? appendBabyList(6,9) : <></>}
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
        borderBottomColor:'#DCDCDC',
        borderBottomWidth:1,
        backgroundColor: '#FFFFFF',
        paddingTop: 15,
        paddingBottom: 15,
        paddingLeft: 10,
        paddingRight: 10,
    },
    headerMargin: {
        padding: 35,
    },
    appendBabyList : {
        flexDirection: 'row', 
        width: '100%', 
        height: 120,
        marginBottom: 25
    },
    searchContent: {
        height: 60,
        position: 'relative',
        marginTop: 70,
        backgroundColor: '#EEF5DC'
    },
    searchViewStyle: {
        top: 12,
        height: 35,
        borderRadius:35
    },
});

export default BabyCategory;