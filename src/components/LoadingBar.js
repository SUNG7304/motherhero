import * as React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';

const LoadingBar = (params) => {
    return (
        <View style={[styles.container, styles.horizontal]}>
          <ActivityIndicator style={{flex:1}} color='#009b88' size='large' />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
      position:'absolute',
      zIndex:10,
      width:'100%',
      height:'95%',
      backgroundColor: '#FFFFFF',
      justifyContent: "center",
      marginTop: 70,
    },
    horizontal: {
      flexDirection: "row",
      justifyContent: "space-around",
      padding: 10
    }
});

export default LoadingBar;