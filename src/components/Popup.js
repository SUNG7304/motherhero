import React from "react";
import {
  Text,
  View,
  Modal,
  TouchableHighlight,
  StyleSheet,
  Dimensions,
  TouchableOpacity
} from "react-native";

const Popup = props => {
    
    const isPopup = props.isPopup;
    const setIsPopup = props.setIsPopup;
    const modalText = props.modalText;
    const onPressOK = props.onPressOK;
    const onPressNO = props.onPressNO;
    const onPressBack = props.onPressBack;
    const titleNO = props.titleNO;
    const titleOK = props.titleOK;
    const modalStyle = props.modalStyle;
    const nonButton = props.nonButton;
    const nonNoButton = props.nonNoButton;

    return (
        <Modal transparent={true} visible={isPopup} onBackdropPress={() => {setIsPopup(false)}}>
            <TouchableOpacity 
                style={styles.modalBackground}
                onPress={() => {setIsPopup(false); if(onPressBack) onPressBack();}}
            />
            <View style={[styles.modal, modalStyle]} >
                    {modalText ? <Text style={styles.modalText}>{modalText}</Text> : null}
                    {!nonButton ? <View style={styles.modalButtonView}>
                        <TouchableHighlight 
                            style={[styles.modalButton, {backgroundColor: '#92D14F'}]} 
                            onPress={() => {onPressOK()}}
                        >
                            <Text style={[styles.modalButtonText, {color: '#FFFFFF'}]}>{titleOK ? titleOK : '확인'}</Text>
                        </TouchableHighlight>
                        {!nonNoButton ? <TouchableHighlight 
                            style={[styles.modalButton, {backgroundColor: '#DCDCDC'}]} 
                            onPress={() => {onPressNO ? onPressNO() : setIsPopup(false)}}
                        >
                            <Text style={[styles.modalButtonText, {color: '#191919'}]}>{titleNO ? titleNO : '취소'}</Text>
                        </TouchableHighlight>
                        : null}
                    </View>
                    : null}
                </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height
  },
  modal: {
    position: 'absolute',
    top: '40%',
    backgroundColor: '#FFFFFF',
    alignSelf: 'center',
    width: 300,
    // height: 140,
    padding: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center'
  },
  modalText: {
    includeFontPadding:false,
    fontFamily:'NotoSansKR-Regular',
    color: '#191919',
    fontSize: 18,
    marginBottom: 10,
    marginTop: 10,
    textAlign: 'center'
  },
  modalButtonView: {
    flexDirection: 'row'
  },
  modalButton: {
    padding: 5,
    borderRadius: 10,
    margin: 5,
    width: 120,
    alignItems: 'center'
  },
  modalButtonText: {
    includeFontPadding:false,
    fontFamily:'NotoSansKR-Regular',
    color: '#191919',
    fontSize: 18,
  }
});

export default Popup;