import { Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Input from '../component/Input';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../navigation/Routes';
import CustomButton from '../component/CustomButton';
import { checkContainsNum, checkLowerCase, checkSpecialChar, checkUpperCase, validatePassLen, validatePassword } from '../utils/helpers/helper';
import SimpleToast from 'react-native-simple-toast';
import { useDispatch, useSelector } from 'react-redux';
import { setKyc } from './../redux/reducers/kyc';
import { fontFamily } from '../theme/typography';


const SetPasswordScreen = () => {
    const dispatch = useDispatch();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [uppercaseStat, setUppercaseStat] = useState(false);
    const [lowercaseStat, setLowercaseStat] = useState(false);
    const [numberStat, setNumberStat] = useState(false);
    const [specialCharStat, setSpecialCharStat] = useState(false);
    const [passShowStat, setPassShowStat] = useState(true);
    const navigation = useNavigation();
    const { kycData } = useSelector(state => state.Kyc);


    const setPasswordSend = () => {

        if (uppercaseStat && lowercaseStat && numberStat && specialCharStat) {
            if (validatePassLen(password)) {
                if (validatePassword(password)) {
                    if (password === confirmPassword) {
                        // SimpleToast.show(password, SimpleToast.LONG);
                        dispatch(
                            setKyc({ data: { password: password, ...kycData } }),
                        );
                        navigation.navigate(Routes.KYC_COUNTRY);
                    } else {
                        SimpleToast.show("Password and Confirm Password doesnot Match.");
                    }

                } else {
                    SimpleToast.show("Enter Valid PAssword");
                }
            } else {
                SimpleToast.show("Enter password between 8-16 characters");
            }
        }
        else {
            SimpleToast.show("Enter Correct format of Password.");
        }


    }

    const changePassKeyPress = (txt) => {
        console.log(txt);
        setUppercaseStat(checkUpperCase(txt));
        setLowercaseStat(checkLowerCase(txt));
        setNumberStat(checkContainsNum(txt));
        setSpecialCharStat(checkSpecialChar(txt));
    }

    const changeHideVisible = () => {
        setPassShowStat(!passShowStat);
    }




    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>


            <View style={{ marginVertical: 50, marginHorizontal: 25 }}>
                <Text style={{ color: '#FFFFFF', fontSize: 32, fontFamily: fontFamily.bold }}>Set Password</Text>
            </View>

            <Input label='Password' onchangeText={(txt) => { setPassword(txt); changePassKeyPress(txt) }} value={password} secureTextEntry={passShowStat} secureShowBtn={true} hideshowPress={() => changeHideVisible()} />

            <Input label='Confirm Password' onchangeText={(txt) => setConfirmPassword(txt)} value={confirmPassword} secureTextEntry={passShowStat} secureShowBtn={true} hideshowPress={() => changeHideVisible()} />


            <View style={{ marginHorizontal: 25, marginTop: 10 }}>
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                    <Image source={uppercaseStat ? require('../../assets/Image/CheckRight.png') : require('../../assets/Image/CheckCross.png')} style={{ width: 16, height: 16 }} />
                    <Text style={{ color: '#AFAFAF' }}>Use uppercase</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                    <Image source={lowercaseStat ? require('../../assets/Image/CheckRight.png') : require('../../assets/Image/CheckCross.png')} style={{ width: 16, height: 16 }} />
                    <Text style={{ color: '#AFAFAF' }}>Use lowercase</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                    <Image source={numberStat ? require('../../assets/Image/CheckRight.png') : require('../../assets/Image/CheckCross.png')} style={{ width: 16, height: 16 }} />
                    <Text style={{ color: '#AFAFAF' }}>Add numbers</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                    <Image source={specialCharStat ? require('../../assets/Image/CheckRight.png') : require('../../assets/Image/CheckCross.png')} style={{ width: 16, height: 16 }} />
                    <Text style={{ color: '#AFAFAF' }}>Use symbols such as @&$^!~”</Text>
                </View>
            </View>


            <CustomButton btnTxt='Continue' extraBtnStyle={{ marginHorizontal: 15 }} onPress={() => setPasswordSend()} />



        </SafeAreaView>
    )
}

export default SetPasswordScreen

const styles = StyleSheet.create({
    loginbtn: {
        marginHorizontal: 15,
        height: 55,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 35
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFF'
    },
    seperateBorder: { width: 126, borderBottomWidth: 2, borderBottomColor: '#4F4F4F' },
    btn2: {
        marginHorizontal: 50,
        backgroundColor: '#334155',
        flexDirection: 'row',
        gap: 8,
        height: 40,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10
    },
})