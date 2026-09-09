import * as React from 'react';
import { useState, useEffect } from 'react';
import { Dimensions, StyleSheet, ScrollView, View, Image, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useIsFocused } from '@react-navigation/native';

import ReviewCategory from '../components/Review/ReviewCategory';
import PushPopup from './../components/PushPopup';


const Review = ({route, navigation}) => {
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
            <ReviewCategory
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
});

export default Review;