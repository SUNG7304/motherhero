import React, {useContext} from "react";
import {
  Text,
  View,
  Modal,
  TouchableHighlight,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image
} from "react-native";
import { Context } from './../context/index';

const PushPopup = props => {
  const { state: { pushData }, dispatch } = useContext( Context );
  const title = (pushData.notification) ? pushData.notification.title : null;
  const body = (pushData.notification) ? pushData.notification.body : null;
  const movePage = () => {
    PushType = pushData.data.BoardType;
    if(PushType == 'notice') {
        dispatch({
            type: 'SET_PAGERESET',
            pageReset: 1
        });
        props.navigate('Notice', {});
    }
    if(PushType == 'age') props.navigate('ServiceDetail', {
        text: pushData.data.SubCategoryName,
        boardUID: pushData.data.BoardUID,
        googleForm: pushData.data.GoogleLink
    })
    dispatch({
        type: 'SET_PUSHDATA',
        pushData: {}
    });
  }
  return (
      <TouchableOpacity activeOpacity={0.8}  
      style={[pushData.notification ? styles.Shadow : null, pushData.notification ? styles.modal : null, pushData.data?.pushType == props.routes?.params?.pageType ? {display: 'none'}:null]} 
      onPress={ () => movePage()} >
        {pushData.notification ? <View style={[styles.modalView]} >
          <Image style={[styles.Image]} source={require('./../assets/images/icons/pushPopup.png')} />
          <View style={styles.modalTextView}>
            <Text style={styles.modalTitleText} numberOfLines={1} ellipsizeMode="tail">
              {title}
            </Text>
            <Text style={[styles.modalBodyText]} numberOfLines={1} ellipsizeMode="tail">
              {body}
            </Text>
          </View>
        </View> : null}
      </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  Shadow: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,
  },
  Image: {
    width: 45,
    height: 45,
    zIndex: 1001,
  },
  modal: {
    position: 'absolute',
    top: 10,
    // borderWidth: 1,
    backgroundColor: '#FFFFFF',
    alignSelf: 'center',
    width: '95%',
    height: 70,
    borderRadius: 10,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    flexDirection: 'row',
    paddingLeft: 15,
    paddingRight: 15,
  },
  modalView: {
    alignSelf: 'center',
    width: '100%',
    height: '100%',
    borderRadius: 10,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  modalTextView: {
    marginLeft: 15,
    flex: 1,
  },
  modalTitleText: {
    includeFontPadding: false,
    fontFamily: 'NotoSansKR-Regular',
    color: '#191919',
    fontSize: 15,
  },
  modalBodyText: {
    includeFontPadding: false,
    fontFamily: 'NotoSansKR-Regular',
    color: '#AAAAAA',
    fontSize: 13,
  },
});

export default PushPopup;