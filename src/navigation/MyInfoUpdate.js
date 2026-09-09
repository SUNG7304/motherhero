import * as React from 'react';
import { useState, useEffect, useContext } from 'react';
import { Dimensions, StyleSheet, ScrollView, View, Image, Text, TouchableOpacity, ImageBackground, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import axios from 'axios';

import PushPopup from './../components/PushPopup';
import HeaderMenu from '../components/HeaderMenu'
import Popup from '../components/Popup'
import Selector from '../components/Selector';
import Button from '../components/Button';
import { Context } from './../context/index';
import { serverURL } from './../../config.json';

const MyInfoUpdate = ({navigation}) => {
    const { state: { uid, id, extra }, dispatch } = useContext( Context );

    
    const [message, setMessage] = useState({
        text: '',
        successText: ''
    });
    const [isPopup, setIsPopup] = useState(false);
    const [ ckPw, setCkPw ] = useState('');
    const [ pw, setPw ] = useState('');
    const [ birth, setBirth ] = useState(extra.Birth != '0' ? extra.Birth : '');
    const [ phone, setPhone ] = useState(extra.Phone);
    const [ originPhone, setOriginPhone ] = useState(extra.Phone);
    const [ originBirth, setOriginBirth ] = useState(extra.Birth != '0' ? extra.Birth : '');
    const [ randNum, setRandNum ] = useState('');
    const [ ckRandNum, setCkRandNum ] = useState('');
    const [ name, setName ] = useState(extra.Name);
    const [ email, setEmail ] = useState(extra.Email);
    const [ nickName, setNickName ] = useState(extra.NickName);
    const [ img, setImg ] = useState();
    const [ userInfo, setUserInfo ] = useState({});

    const sendMsg = async () => {
        if(originPhone != phone) {
            const result = await axios({
                url: serverURL + 'user/phone',
                method: 'get',
                params: {
                    phone: phone
                }
            });
            const data = result?.data;
            console.log(data);
            switch(data.status) {
                case 200:
                    setMessage({text:'', successText: ''});
                    setRandNum(data.rand.toString());
                    break;
                case 101:
                    setMessage({text:data.message, successText: ''});
                    break;
                case 102:
                    setMessage({text: '다시 시도해주세요.', successText: ''});
                    break;
                default:
                    break;
            }        
        }
    }
    const updateUserInfo = async () => {
        console.log('updateUserInfo');

        if(pw && !pwRole(pw)) {
            setMessage({text: '비밀번호는 영문, 숫자, 특수문자를 혼합하여 8~20글자 이상 입력해주세요.'});
            setIsPopup(false);
            return;
        }
        if(pw && pw != ckPw) {
            setMessage({text:'비밀번호를 확인 해주세요.'});
            setIsPopup(false);
            return;
        }
        if(birth.length != 6) {
            setMessage({text: '생년월일을 확인해주세요'});
            setIsPopup(false);
            return;
        }
        if(originPhone != phone && (randNum != ckRandNum || !randNum)) {
            setMessage({text:'핸드폰 인증을 확인해주세요.'});
            setIsPopup(false);
            return;
        }
        if(!name || (originBirth != '' && !birth) || (!phone && originPhone != '') || !email) {
            setMessage({text:'비밀번호를 제외한 기존 입력 정보는 모두 입력해주세요.'});
            setIsPopup(false);
            return;
        }

        var formData = new FormData();
        formData.append('MemberID', id);
        formData.append('MemberPW', pw);
        formData.append('Birth', birth);
        formData.append('Phone', phone);
        formData.append('Email', email);
        formData.append('Name', name);
        formData.append('MemberUID', uid);
        formData.append('NickName', nickName);
        if(userInfo.img) {
            formData.append('profile', userInfo.img);
        }

        const result = await axios({
            url: serverURL + 'user/userInfo',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'multipart/form-data'
            },
            method: 'put',
            data: formData
        });
        const data = result.data;
        console.log(data)
        if(data.status == 200) {
            setMessage({text:'', successText: ''});
            dispatch({
                type: 'SET_EXTRA',
                extra: data.info
            });
            navigation.goBack();
        }
    }

    const pickImg = () => {
        const options = {
            title: 'Select Avatar', //이미지 선택할 때 제목입니다 ( 타이틀 ) 
            customButtons: [{ name: 'fb', title: 'Choose Photo from Facebook' }], // 선택 버튼을 커스텀 할 수 있습니다.
            storageOptions: {
            skipBackup: true,	// ios인 경우 icloud 저장 여부 입니다!
            path: 'images',
            },
        };
        
        /**
         * The first arg is the options object for customization (it can also be null or omitted for default options),
         * The second arg is the callback which sends object: response (more info in the API Reference)
         */
         launchImageLibrary(options, (response) => {        
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.error) {
                console.log('ImagePicker Error: ', response.error);
            } else if (response.customButton) {
                console.log('User tapped custom button: ', response.customButton);
            } else {
            // You can also display the image using data:
            // const source = { uri: 'data:image/jpeg;base64,' + response.data };
                let date = new Date().getTime();
                setUserInfo({
                    ...userInfo,
                    img: { 
                        name: date+id+".png", 
                        type: 'image/png', 
                        uri: response.assets[0].uri
                    }
                })
                
                setImg(response.assets[0].uri); // 저는 여기서 uri 값을 저장 시킵니다 !
            }
        });
    }

    const pwRole = (userPw) => {
        let num = userPw.search(/[0-9]/g);
        let eng = userPw.search(/[a-z]/ig);
        let spe = userPw.search(/[`~!@@#$%^&*|₩₩₩'₩";:₩/?]/gi);

        if(num < 0 || eng < 0 || spe < 0 || userPw.length < 8){
            return false;
        }
        return true;
    }

    return (
        <SafeAreaView  style={styles.SafeAreaView}>
            <View style={styles.ContentView}>
                <Popup 
                    isPopup={isPopup} 
                    setIsPopup={value => setIsPopup(value)} 
                    modalText="수정 하시겠습니까?"
                    onPressOK={() => updateUserInfo()}
                />
                <PushPopup navigate={navigation.navigate}/>
                <HeaderMenu navigation={navigation} id={id} title="마이페이지"/>
                <View style={[styles.Content]}>
                    <KeyboardAwareScrollView style={[styles.userDataList]} showsVerticalScrollIndicator={false}>
                        <TouchableOpacity
                            style={styles.joinProfileUploadImage}
                            onPress={() => pickImg()}
                        >
                        {extra.ProfilePath != '' || img ? <Image source={img ? {uri: img} : {uri: serverURL + extra.ProfilePath}} style={styles.joinProfileImg}  imageStyle={styles.userImageStyle}/>  : 
                            <Image source={require('./../assets/images/icons/login.png')} style={styles.joinNonProfileImg}  imageStyle={styles.userImageStyle}/> }
                        </TouchableOpacity>
                        <View style={styles.joinInputView}>
                            <TextInput
                                style={styles.joinInput}
                                placeholder={"닉네임"}
                                placeholderTextColor = "#AAAAAA"
                                onChangeText={ text => setNickName(text) }
                                value={nickName}
                                secureTextEntry = {false} 
                            />
                        </View>
                        <View style={styles.joinInputView}>
                            <TextInput
                                style={styles.joinInput}
                                placeholder={"비밀번호 영문, 숫자, 특수문자 8자이상 입력"}
                                placeholderTextColor = "#AAAAAA"
                                onChangeText={ text => setPw(text) }
                                value={pw}
                                secureTextEntry = {true} 
                                maxLength={20}
                            />
                        </View>
                        <View style={styles.joinInputView}>
                            <TextInput
                                style={styles.joinInput}
                                placeholder={"비밀번호 확인"}
                                placeholderTextColor = "#AAAAAA"
                                onChangeText={ text => setCkPw(text) }
                                value={ckPw}
                                secureTextEntry = {true} 
                                maxLength={20}
                            />
                        </View>
                        <View style={styles.joinInputView}>
                            <TextInput
                                style={styles.joinInput}
                                placeholder={"이름"}
                                placeholderTextColor = "#AAAAAA"
                                onChangeText={ text => setName(text) }
                                value={name}
                                secureTextEntry = {false} 
                                maxLength={20}
                            />
                        </View>
                        <View style={styles.joinInputView}>
                            <TextInput
                                style={styles.joinInput}
                                placeholder={"생년월일 ex)970525"}
                                placeholderTextColor = "#AAAAAA"
                                onChangeText={ text => setBirth(text) }
                                value={birth}
                                secureTextEntry = {false} 
                                maxLength={6}
                                keyboardType="number-pad"
                            />
                        </View>
                        <View style={[styles.joinPhoneInputView]}>
                            <View style={[styles.joinInputView, {flex: 1}]}>
                                <TextInput
                                    style={styles.joinInput}
                                    placeholder={"연락처"}
                                    placeholderTextColor = "#AAAAAA"
                                    onChangeText={ text => setPhone(text) }
                                    value={phone}
                                    secureTextEntry = {false} 
                                    maxLength={11}
                                    keyboardType="number-pad"
                                />
                            </View>
                            <TouchableOpacity
                                style={styles.joinPhoneInputButton}
                                onPress={() => sendMsg() }
                            >
                                <Text style={styles.joinPhoneInputButtonText}>
                                    인증하기
                                </Text>
                            </TouchableOpacity>
                        </View>
                        {originPhone != phone ? 
                        <View style={styles.joinInputView}>
                            <TextInput
                                style={styles.joinInput}
                                placeholder={"인증번호"}
                                placeholderTextColor = "#AAAAAA"
                                onChangeText={ text => {
                                    if(randNum == text) setMessage({text:'', successText: '인증되셨습니다.'});
                                    setCkRandNum(text);} 
                                }
                                value={ckRandNum}
                                secureTextEntry = {false} 
                            />
                        </View> : null}
                        <View style={styles.joinInputView}>
                            <TextInput
                                style={styles.joinInput}
                                placeholder={"이메일"}
                                placeholderTextColor = "#AAAAAA"
                                onChangeText={ text => setEmail(text) }
                                value={email}
                                secureTextEntry = {false} 
                                maxLength={50}
                            />
                        </View>
                        <View style={styles.messageView}>
                            {message.text ? <Text style={styles.messageText}>
                                {message.text}
                            </Text> : null}
                            {message.successText ? <Text style={styles.messageSuccessText}>
                                {message.successText}
                            </Text> : null}
                        </View>
                        <View style={styles.submitButtonView}>
                            <TouchableOpacity 
                                activeOpacity={0.8} 
                                style={styles.submitButton} 
                                onPress = { () => {setIsPopup(true) }}
                            >
                                <Text style={styles.submitButtonText}>
                                    수정
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </KeyboardAwareScrollView>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    testBorder: {
        borderWidth: 1,
        borderColor: '#191919',
    },
    SafeAreaView:{
        width:'100%',
        height:'100%',
        backgroundColor:'white',
    },
    ContentView:{
        position:'relative',
        height:'100%',
    },
    Content:{
        flex:1,
        marginTop:70,
    },
    profileContent: {
        width: '100%',
        height: 120,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        alignContent: 'center',
        padding: 15,
        borderBottomColor: '#DCDCDC',
        borderBottomWidth: 1,
    },
    userInfoView: {
      flex:1,
      height: 80,
      position: 'relative'
    },
    userNameView: {
      flex: 1,
      justifyContent: 'center',
      flexDirection: 'column',
    },
    userName: {
      includeFontPadding:false,
      fontFamily:'NotoSansKR-Regular',
      color: '#191919',
      fontSize: 20,
    },
    userImage: {
      width: 80,
      height: 80,
      marginRight: 10
    },
    userImageStyle: {
      borderRadius: 90
    },
    userInfoList: {
        flex: 1
    }, 
    userDataList: {
        width: 320,
        marginTop: 30,
        alignSelf: 'center'
    },
    userDataView: {
        flexDirection: 'row'
    },
    userDataTitle: {
        width: 90
    },
    userData: {
        
    },
    joinProfileImg: {
        // borderRadius:100, 
        // borderWidth:2, 
        marginTop:50,
        marginBottom:30,
        width:100,
        height:100,
        padding:15,
        alignSelf: 'center',
        borderRadius: 100
    },
    joinNonProfileImg: {
        // borderRadius:100, 
        // borderWidth:2, 
        marginTop:50,
        marginBottom:30,
        width:100,
        height:100,
        padding:15,
        alignSelf: 'center',
    },
    userDataText: {
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        color: '#191919',
        fontSize: 18,
    },
    submitButtonView: {
        width: 320,
        flexDirection: 'row', 
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    submitButton: {
      marginTop: 20,
      padding:10,
      borderRadius: 10,
      backgroundColor: '#92D14F',
      borderWidth: 0,
      flex: 1,
      alignItems: 'center',
      marginBottom: 30
    }, 
    submitButtonText: {
        fontSize: 17,
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        color: '#FFFFFF',
    },
    joinPhoneInputView: {
        width:320,
        flexDirection: 'row'
    },
    joinPhoneInputButton: {
        borderRadius:5,
        marginTop:10,
        marginLeft: 10,
        borderWidth: 0,
        padding:5,
        width: 70,
        height: 42,
        backgroundColor: '#92D14F',
        justifyContent: 'center'
    },
    joinPhoneInputButtonText: {
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        fontSize: 14,
        color:'#FFFFFF',
        alignSelf: 'center', 
    },
    joinInputView: {
        borderWidth:1,
        paddingTop:5,
        paddingRight:15,
        paddingBottom:5,
        paddingLeft:15,
        borderColor:'#92D14F',
        borderRadius:5,
        marginTop:10,
        width:320
    },
    joinInput: {
        height:30,
        paddingTop:0,
        paddingBottom:0,
    },

    messageView: {
        alignItems: 'center',
    },
    messageText: {
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        fontSize: 13,
        color:'#ED1164',
        marginTop: 10,
        // marginBottom: 10
    },
    messageSuccessText: {
        includeFontPadding:false,
        fontFamily:'NotoSansKR-Regular',
        fontSize: 13,
        color:'#92D14F',
        marginTop: 10,
        // marginBottom: 10
    }
});
export default MyInfoUpdate;