import * as React from 'react';
import { useState, useEffect } from 'react';
import { Dimensions, StyleSheet, ScrollView, View, Image, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useIsFocused } from '@react-navigation/native';
import QNACategory from '../components/QNA/QNACategory';
import PushPopup from './../components/PushPopup';


const QNA = ({route, navigation}) => {
    const isFocused = useIsFocused();
    useEffect(() => {
        if(route) {
            if(route.params) {
                if(route.params.reset) {
                    resetPageData();
                }
            }
        }
    }, [isFocused]);

    return (
        <SafeAreaView  style={styles.SafeAreaView}>
            <PushPopup navigate={navigation.navigate}/>
            <QNACategory
                navigation={navigation}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    SafeAreaView:{
        width:'100%',
        height:'100%',
        backgroundColor:'white',
    },
    Content:{
        marginTop:50,
    },
});

export default QNA;