import React from 'react';
import { Image, SafeAreaView, StyleSheet, TouchableOpacity, View, Text } from 'react-native';

const PageNation = props => {
    // props.total, props.page, props.limit, props.changePage(p)
    const endPage = parseInt(((props.total || 1) - 1) / props.limit);
    const pnAry = [];
    if(props.page >= 5) {
        pnAry.push(<TouchableOpacity style={styles.pageNationView} onPress={() => props.changePage(props.page - props.page % 5 - 5)}>
            <Text style={[styles.pageNationText, {color:'#191919'}]}>{" 이전 "}</Text>
        </TouchableOpacity>);
    }
    else {
        pnAry.push(<View style={styles.pageNationView}>
            <Text style={[styles.pageNationText, {color:'#AAA'}]}>{" 이전 "}</Text>
        </View>);
    }
    // if(props.page != 0) {
    //     pnAry.push(<TouchableOpacity onPress={() => props.changePage(props.page - 1)}>
    //         <Text>{" < "}</Text>
    //     </TouchableOpacity>);
    // }
    for(let i = props.page - props.page % 5; i < props.page - props.page % 5 + 5; i++) {
        pnAry.push(<TouchableOpacity style={styles.pageNationView} onPress={() => props.changePage(i)}>
            <Text style={[styles.pageNationText, props.page == i ? {color:'#92D14F'} : {color:'#191919'}]}> {i + 1} </Text>
        </TouchableOpacity>);
        if(i == endPage) break;
    }
    // if(props.page < endPage) {
    //     pnAry.push(<TouchableOpacity onPress={() => props.changePage(props.page + 1)}>
    //         <Text>{" > "}</Text>
    //     </TouchableOpacity>);
    // }
    if(props.page < endPage - endPage % 5) {
        pnAry.push(<TouchableOpacity style={styles.pageNationView} onPress={() => props.changePage(props.page + 5 - props.page % 5)}>
            <Text style={[styles.pageNationText, {color:'#191919'}]}>{" 다음 "}</Text>
        </TouchableOpacity>);
    }
    else {
        pnAry.push(<View style={styles.pageNationView}>
            <Text style={[styles.pageNationText, {color:'#AAA'}]}>{" 다음 "}</Text>
        </View>);
    }

    return (
        <View style={[styles.pageNationContent, styles.Row]}>
            {pnAry}
        </View>
    );
}


const styles = StyleSheet.create({
    Row:{
        flexDirection: "row",
        flexWrap: "wrap",
    },
    pageNationContent: {
        marginTop: 30,
        marginBottom: 50,
        alignSelf: 'center'
    },
    pageNationView: {

    },
    pageNationText: {
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        fontSize: 17,        
    },
});

export default PageNation;