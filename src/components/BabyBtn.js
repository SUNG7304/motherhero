import React from 'react';
import { Image, SafeAreaView, StyleSheet, TouchableOpacity, View, Text } from 'react-native';

const BabyBtn = (props) => {
    let onPress = props.item.onPress;
    let title = props.item.title;
    let img = props.item.img;
    let navigation = props.navigation;

    return (
        <TouchableOpacity activeOpacity={0.8} style={styles.contentButton} onPress={ () => onPress() }>
            <View style={[styles.contentView, styles.Shadow]}>
                <Image source={img} style={styles.contentFullImg}/>
            </View>
            <Text style={styles.contentText}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    contentButton: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        width: '100%',
        height: '100%',
    },
    contentFullImg: {
        width: 50,
        height: 50,
        resizeMode: 'contain',
    },
    contentView: {
        width: 86,
        height: 86,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 5,
        borderRadius: 10,
        // borderWidth: 1
        // borderRadius: 8,
    },
    Shadow: { 
        backgroundColor: '#FFFFFF',
        ...Platform.select({ 
            ios: { 
                shadowColor: "#A0A0A0",
                shadowOffset: {
                    width: -1,
                    height: 1,
                },
                shadowOpacity: 0.3,
                shadowRadius: 5,
            },  
            android: { 
                shadowColor: "#000029",
                elevation: 3,
            }, 
        }), 
    },
    contentText: {
        width: 86,
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Medium',
        color: '#191919',
        fontSize: 14,
        textAlign: 'center'
    }
});


export default BabyBtn;

