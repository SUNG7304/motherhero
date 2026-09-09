import * as React from 'react';
import { useState, useEffect } from 'react';
import { Dimensions, StyleSheet, ScrollView, View, Image, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import QNACategory from '../components/QNA/QNACategory'
import QNAList from '../components/QNA/QNAList'
import QNADetail from '../components/QNA/QNADetail'

import axios from 'axios';

const QNA = ({navigation}) => {

    useEffect(() => {
        getPageData()
    }, [page])

    const [contentInfo, setContentInfo] = useState({});
    const [page, setPage] = useState(1);
    const [selectCategory, setSelectCategory] = useState();

    const getCategory = async () => {
        //카테고리 목록
        let result = await axios({
            url: 'localhost:3000/getQNACategory',
            method: 'get',
        });
        return result.data;
    }

    const getList = async () => {
        //카테고리의 글 목록
        let result = await axios({
            url: 'localhost:3000/getQNAList',
            method: 'get',
            params: {
                category: selectCategory
            }
        })
    }

    const getPageData = async () => {
        let info = {};
        switch(page) {
            case 1:
                info = await getCategory();
                break;
            case 2:
                info = await getList();
                break;
            case 3:
                break;
            default:
                break;
        }
        setContentInfo({...info})
    }

    const onChange = (data) => {
        setPage(page+1);
        if(data.category) {
            setSelectCategory(data.category)
        }
    }

    const pageContent = () => {
        switch(page) {
            case 1:
                return (
                    <QNACategory
                        prevPage={page => setPage(page)}
                        onPress={data => onChange(data)}
                        contentInfo={contentInfo}
                    />
                )
                break;
            case 2:
                return (
                    <QNAList
                        prevPage={page => setPage(page)}
                        onPress={data => onChange(data)}
                        contentInfo={contentInfo}
                    />
                )
                break;
            case 3:
                return (
                    <QNADetail
                        prevPage={page => setPage(page)}
                        onPress={data => onChange(data)}
                        contentInfo={contentInfo}
                    />
                )
                break;
            default:
                break;
        }
    };

    return (
        <SafeAreaView  style={styles.SafeAreaView}>
            {pageContent()}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    SafeAreaView:{
        width:'100%',
        height:'100%',
        backgroundColor:'white',
    },
});

export default QNA;