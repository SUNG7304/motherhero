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

const BottomText = props => {
    return (
      <View style={styles.modalBackground}>
        <Text style={styles.modalText}>{props.text}</Text>
      </View>
    );
};

const styles = StyleSheet.create({
  modalBackground: {
    position: 'absolute',
    justifyContent: "center",
    alignSelf: 'center',
    backgroundColor: "rgba(0,0,0,0.3)",
    bottom: 70,
    // width: 120,
    paddingLeft:15,
    paddingRight:15,
    height: 40,
    zIndex: 1000,
    borderRadius: 40,
    elevation: 2,
  },
  modalText: {
    alignSelf: 'center',
    includeFontPadding:false,
    fontFamily:'NotoSansKR-Regular',
    color: '#FFFFFF',
    fontSize: 13,
  }
});

export default BottomText;