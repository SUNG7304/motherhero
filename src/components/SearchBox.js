import * as React from 'react';
import { useState, useContext } from 'react';
import { StyleSheet, ScrollView, View, Image, Text } from 'react-native';

import Input from './../components/Input';
import ImageButton from './../components/ImageButton';
import { Context } from './../context/index';

const SearchBox = (props) => {
    const [searchText, setSearchText] = useState();
    const { state: { uid, id }, dispatch } = useContext( Context );

    return (
        <View style={[styles.View, props.isShadow ? styles.Shadow : {}, props.searchViewStyle]} >
            <Input
                styles={styles.Input}
                InputStyle={styles.InputStyle}
                placeholder={props.searchPlaceholder}
                onChangeText={setSearchText}
                value={searchText}
                onEndEditing={() => {
                    if(searchText) {
                        setSearchText()
                        dispatch({
                            type: 'SET_PAGERESET',
                            pageReset: 1
                        })
                        props.navigation.navigate('SearchPage', {
                            text: searchText,
                            searchType: props.searchType
                        })
                    }
                }}
            />
            <ImageButton
                image={require('./../assets/images/icons/search.png')}
                styles={styles.SearchButton}
                onPress={() => {
                    if(searchText) {
                        setSearchText()
                        dispatch({
                            type: 'SET_PAGERESET',
                            pageReset: 1
                        })
                        props.navigation.navigate('SearchPage', {
                            text: searchText
                        })
                    }
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    View: {
        width:'90%',
        height:50,
        paddingTop:5,
        paddingBottom:5,
        // paddingLeft:10,
        flexWrap: "wrap",
        flexDirection: "row",
        position:'absolute',
        top:225,
        alignSelf: 'center',
        backgroundColor:'white',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 10,
        paddingRight: 10,
        borderRadius:10,
    },
    Shadow: { 
        ...Platform.select({ 
            ios: { 
                shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 1,
                },
                shadowOpacity: 0.20,
                shadowRadius: 1.41,
            }, 
            android: { 
                shadowColor: "#000000",
                
                elevation: 2,
            }, 
        }), 
    },
    SearchButton:{
      width:24,
      height:24,
      paddingLeft:0,
      paddingRight:0,
    },
    Input:{
      flex: 1,
      marginLeft:1,
      paddingTop:0,
      paddingBottom:0,
      height:'100%',
      borderWidth:0,
    },
    InputStyle:{
      height:'100%',
      fontSize:13,
      color:'#191919'
    },
  });

export default SearchBox;