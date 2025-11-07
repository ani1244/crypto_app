import { Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Input from '../component/Input';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../navigation/Routes';
import CustomButton from '../component/CustomButton';
import {loginWithOtp} from './../services/Auth';
import SimpleToast from 'react-native-simple-toast';
import { validateEmail, validatePhone } from '../utils/helpers/helper';

const LoginOtpScreen = () => {
   
    const [emailPhone, setEmailPhone] = useState('');
    const [loading, setLoading] = useState(false);
    const [loginType, setLoginType] = useState('');
    const navigation = useNavigation();

    const loginSend = async () => {
        let etype = '';
        console.log('dfgg');
        if (!emailPhone) {
            SimpleToast.show('Please enter your email/phone');
            return;
        }      
        if (validateEmail(emailPhone)) {
            // SimpleToast.show('valid email');
            setLoginType('email');
            etype = 'email';
        } else if (validatePhone(emailPhone)) {
            // SimpleToast.show('valid phone');
            setLoginType('phone');
            etype = 'phone';
        } else {
            SimpleToast.show('Please enter your valid email/phone');
            return;
        }
        setLoading(true);

        try {
            console.log(loginType);
            let sendData = { 'email': etype == 'email' ? emailPhone.toLowerCase() : '', 'phonenumber' : etype == 'phone' ? emailPhone : '' };
            const result = await loginWithOtp(sendData);
            console.log(result);
            if (result) {
                setLoading(false);
                if (result.status === 'Success') {
                    SimpleToast.show(`OTP: ${result?.data}`, SimpleToast.LONG);
                    if(etype == 'email'){
                        navigation.navigate(Routes.EMAIL_VERIFY_SCREEN, {'emailPhone': emailPhone, 'loginType': etype});
                        dispatch(
                            setKyc({ data: {email : emailPhone, phonenumber: ''} }),
                        );
                    }else{
                        navigation.navigate(Routes.PHONE_VERIFY_SCREEN, {'emailPhone': emailPhone, 'loginType': etype});
                        dispatch(
                            setKyc({ data: {email : '', phonenumber: emailPhone} }),
                        );
                    }                    
                }else{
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
                <Text style={{ color: '#7F49F0', fontSize: 36, fontWeight: '700' }}>AslCoin</Text>
                <Text style={{ color: '#FFFFFF', fontSize: 36, fontWeight: '700', marginTop: 5 }}>Login</Text>
            </View>

            <Input label='Email ID/Phone' onchangeText={(txt) => setEmailPhone(txt)} value={emailPhone} placeholder={'Enter your email or phone'} />

            <Text style={{ color: '#FFF', alignSelf: 'flex-end', marginHorizontal: 25, marginTop: 10 }}>Forgot password?</Text>

            <CustomButton btnTxt='Login' extraBtnStyle={{ marginHorizontal: 15 }} loading={loading} onPress={() => loginSend()} />

            <View style={{ flexDirection: 'row', gap: 20, justifyContent: 'center', alignItems: 'center', marginHorizontal: 30, marginVertical: 25 }}>
                <View style={styles.seperateBorder} />
                <Text style={{ color: '#FFF', fontWeight: '400' }}>or</Text>
                <View style={styles.seperateBorder} />
            </View>

            <TouchableOpacity onPress={() => { }} style={styles.btn2}>
                <Image source={require('../../assets/Image/google.png')} style={{ width: 16, height: 16 }} />
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#FFF' }}>
                    Continue with Google
                </Text>
            </TouchableOpacity>


            <View style={{ marginHorizontal: 25, flexDirection: 'row', gap: 5, marginTop: 10, alignSelf: 'center' }}>
                <Text style={{ color: '#AFAFAF' }}>Dont have an account?</Text>
                <TouchableOpacity onPress={() => navigation.navigate(Routes.SIGNUP_SCREEN)}>
                    <Text style={{ color: '#FFF', fontWeight: '700' }}>Sign up</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}

export default LoginOtpScreen

const styles = StyleSheet.create({

    loginbtn: {
        marginHorizontal: 15,
        height: 55,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10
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