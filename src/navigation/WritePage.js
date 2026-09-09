import * as React from 'react';
import { useState, useEffect, useRef, useContext } from 'react';
import { 
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import {
  actions,
  RichEditor,
  RichToolbar,
} from "react-native-pell-rich-editor";

import PushPopup from './../components/PushPopup';
import Button from './../components/Button';
import HeaderPopup from './../components/HeaderPopup';
import Selector from './../components/Selector';

import { Context } from './../context/index';
import { webURL } from './../../config.json';

const WritePage = ({route, navigation}) => {

    const { state: { uid, id }, dispatch } = useContext( Context );

    let MemberID = id;
    let url = webURL + 'writeBoard.html';
    let richText = useRef();
    const [MainCategory, setMainCategory] = useState(route.params.MainCategory);
    const [BoardType, setBoardType] = useState(route.params.BoardType);
    const [descHTML, setDescHTML] = useState("");
    const [showDescError, setShowDescError] = useState(false);

    /*
    들어왔을때
    MemberID, BoardType, MainCategory를 가지고 글쓸 준비하기
    나갈때 = 등록완료 혹은 뒤로가기
    뒤로가기 = 그냥 뒤로가기
    등록완료 = switch case BoardType, MainCategory navigation.navgate('list', 리셋)
    */
    const richTextHandle = (descriptionText) => {
        if (descriptionText) {
          setShowDescError(false);
          setDescHTML(descriptionText);
        } else {
          setShowDescError(true);
          setDescHTML("");
        }
      };
      const submitContentHandle = () => {
        const replaceHTML = descHTML.replace(/<(.|\n)*?>/g, "").trim();
        const replaceWhiteSpace = replaceHTML.replace(/&nbsp;/g, "").trim();
    
        if (replaceWhiteSpace.length <= 0) {
          setShowDescError(true);
        } else {
          // send data to your server!
        }
      };

    // const inputTitle = () => {
    //     return (
    //         <View>

    //         </View>
    //     );
    // }
    // const selectBoardType = () => {
    //     return ();
    // }
    // const selectMainCategory = () => {
    //     return ();
    // }
    // const selectReviewType = () => {
    //     return ();
    // }
    const inputDetail = () => {
        return (
            <View style={{marginTop:300}}>
                <Pressable onPress={() => richText.current?.dismissKeyboard()}>
                <Text style={styles.headerStyle}>Your awesome Content</Text>
                <View style={styles.htmlBoxStyle}>
                    <Text>{descHTML}</Text>
                </View>
                </Pressable>
                <RichToolbar
                    editor={richText}
                    selectedIconTint="#873c1e"
                    iconTint="#312921"
                    actions={[
                        actions.insertImage,
                        actions.setBold,
                        actions.setItalic,
                        actions.insertBulletsList,
                        actions.insertOrderedList,
                        actions.insertLink,
                        actions.setStrikethrough,
                        actions.fontSize,
                    ]}
                    style={styles.richTextToolbarStyle}
                />
                 <RichEditor
                    ref={richText} // from useRef()
                    onChange={richTextHandle}
                    placeholder="Write your cool content here :)"
                    androidHardwareAccelerationDisabled={true}
                    style={styles.richTextEditorStyle}
                    initialHeight={250}
                />

            </View>
        );
    }
    // const appendSubmit = () => {
    //     return ();
    // }

    return (
        <SafeAreaView>
            <View style={styles.ContentView}>
                <PushPopup navigate={navigation.navigate}/>
                <HeaderPopup
                    navigation={navigation}
                    title={'글쓰기'}
                />
                {/* {inputTitle()} */}
                {/* {selectBoardType()} */}
                {/* {selectMainCategory()} */}
                {/* {BoardType == 'review' ? selectReviewType() : null} */}
                {inputDetail()}
                {/* {appendSubmit()} */}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    SafeAreaView:{
        width:'100%',
        height:'100%',
        backgroundColor:'white',
    },
    ContentView:{
        position:'relative',
        height:'100%'
    },
    Content:{
        marginTop:50,
    },
    Row:{
        flexDirection: "row",
        flexWrap: "wrap",
    },
    Header: {
        backgroundColor: 'white',
        paddingTop: 15,
        paddingBottom: 15,
        paddingLeft: 10,
        paddingRight: 10,
        borderBottomWidth:1,
        borderBottomColor:'#9e9e9e'
    },
});

export default WritePage;