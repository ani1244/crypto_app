import { Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Input from '../component/Input';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../navigation/Routes';
import { validateOnlyNumbers } from '../utils/helpers/helper';
import CustomButton from '../component/CustomButton';
import SimpleToast from 'react-native-simple-toast';
import {verifyOtp} from './../services/Auth';
import { useDispatch } from 'react-redux';
import { login, setToken } from './../services/Auth';
import { setUser } from './../redux/reducers/user';

const PhoneVerifyScreen = ({route}) => {
    const dispatch = useDispatch();
    const {emailPhone, loginType} = route.params;
    const [otp, setOtp] = useState('');
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);

    const otpSend = async () => {
        if (!otp) {
            SimpleToast.show('Please enter OTP');
            return;
        }
        if (!validateOnlyNumbers(otp)) {
            SimpleToast.show('OTP should be Numeric digit.');
            return;
        }

        setLoading(true);

        try {
            let sendData = {
                'email': loginType == 'email' ? emailPhone.toLowerCase() : '', 'phonenumber' : loginType == 'phone' ? emailPhone : '', "otp": otp
            };

            const result = await verifyOtp(sendData);
            console.log(result);
            if (result) {
                setLoading(false);
                if (result.status === 'Success') {
                    SimpleToast.show(result?.message);
                    if (result.data) {
                        navigation.navigate(Routes.SET_PASSWORD_SCREEN);
                    } else {
                        SimpleToast.show('Login Successful !');
                        await setToken(result?.token);
                        dispatch(
                            setUser({ user: sendData, accessToken: result?.token }),
                        );
                        navigation.navigate(Routes.BOTTOM_TAB);
                    }

                } else {
                    SimpleToast.show(result?.message);
                }
            }
        } catch (error) {
            setLoading(false);
        }

    }



    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>

            <View style={{ marginTop: 25, marginHorizontal: 25 }}>
                <Text style={{ color: '#FFFFFF', fontSize: 24, fontWeight: '700' }}>Phone Verification</Text>
                <View style={{ flexDirection: 'row', marginTop: 5 }}>
                    <Text style={{ color: '#8C8C8C', fontSize: 14 }}>Please enter the 6-digit verification code that was sent to {emailPhone}. The code is valid for 30 mins</Text>
                </View>

            </View>

            <Input label='Phone Verification Code' keyboardType='numeric' onchangeText={(txt) => setOtp(txt)} value={otp} placeholder={'Enter OTP'} />


            <CustomButton btnTxt='Login' extraBtnStyle={{ marginHorizontal: 15 }} loading={loading} onPress={() => otpSend()} />


            <View style={{ marginHorizontal: 25, flexDirection: 'row', gap: 5, marginTop: 50, alignSelf: 'center' }}>
                <Text style={{ color: '#AFAFAF' }}>Didn’t received a code? </Text>
                <TouchableOpacity onPress={() => navigation.navigate(Routes.LOGIN_SCREEN)}>
                    <Text style={{ color: '#FFF', fontWeight: '700' }}>Send Again</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}

export default PhoneVerifyScreen;

const styles = StyleSheet.create({
    loginbtn: {
        marginHorizontal: 15,
        height: 55,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50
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