import { Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Input from '../component/Input';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../navigation/Routes';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { validateEmail, validatePhone } from '../utils/helpers/helper';
import SimpleToast from 'react-native-simple-toast';
import CustomButton from '../component/CustomButton';
import { login, setToken, googleLoginUserCheck } from './../services/Auth';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from './../redux/reducers/user';
import { setKyc } from './../redux/reducers/kyc';
import { fontFamily } from '../theme/typography';
import {
    GoogleSignin,
    statusCodes,
} from '@react-native-google-signin/google-signin';

const LoginScreen = () => {
    const { kycData } = useSelector(state => state.Kyc);
    const dispatch = useDispatch();
    const [emailPhone, setEmailPhone] = useState('');
    const [loginType, setLoginType] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [passShowStat, setPassShowStat] = useState(true);
    const navigation = useNavigation();

    const loginSend = async () => {
        if (!emailPhone) {
            SimpleToast.show('Please enter your email/phone');
            return;
        }
        if (!password) {
            SimpleToast.show('Please enter your password');
            return;
        }
        if (validateEmail(emailPhone)) {
            // SimpleToast.show('valid email');
            setLoginType('email');
        } else if (validatePhone(emailPhone)) {
            // SimpleToast.show('valid phone');
            setLoginType('phone');
        } else {
            SimpleToast.show('Please enter your valid email/phone');
            return;
        }
        setLoading(true);

        try {
            let sendData = { 'email': emailPhone, 'password': password };
            const result = await login(sendData);

            if (result) {
                setLoading(false);
                if (result.status === 'Success') {
                    SimpleToast.show('Login Successful !');
                    await setToken(result?.token);
                    dispatch(
                        setUser({ user: sendData, accessToken: result?.token }),
                    );
                    navigation.navigate(Routes.BOTTOM_TAB);
                } else {
                    SimpleToast.show(result?.message, SimpleToast.LONG);
                }
            }
        } catch (error) {
            setLoading(false);
        }

    }

    const changeHideVisible = () => {
        setPassShowStat(!passShowStat);
    }

    const googleLogin = () => {
        if (isSignedIn) {
            signOut();
        }

        GoogleSignin.configure({
            androidClientId: '1034172240146-nrd2imvvavqdnvpt2asa0i2290rf2rli.apps.googleusercontent.com',
            iosClientId: 'ADD_YOUR_iOS_CLIENT_ID_HERE',
        });
        GoogleSignin.hasPlayServices().then((hasPlayService) => {
            if (hasPlayService) {
                GoogleSignin.signIn().then((userInfo) => {
                    // console.log(JSON.stringify(userInfo));
                    console.log(userInfo.user);
                    googleLoginCheck(userInfo.user);
                }).catch((e) => {
                    console.log("ERROR IS: " + JSON.stringify(e));
                })
            }
        }).catch((e) => {
            SimpleToast.show("ERROR IS: " + JSON.stringify(e));
            console.log("ERROR IS: " + JSON.stringify(e));
        })
    }

    const isSignedIn = async () => {
        const isSignedIn = await GoogleSignin.isSignedIn();
        // setState({ isLoginScreenPresented: !isSignedIn });
        return isSignedIn;
    };

    const googleLoginCheck = async (user) => {
        let sendData = {
            "email": user.email,
            "fullname": user.name,
            "frontimage": user.photo, 
            "singintype": "google" 
        };
        const result = await googleLoginUserCheck(sendData);
        console.log(result);
        if(result.data.status){
            if(result.data.signup){
                SimpleToast.show('Login Successful !');
                    await setToken(result?.token);
                    dispatch(
                        setUser({ user: sendData, accessToken: result?.token }),
                    );
                    navigation.navigate(Routes.BOTTOM_TAB);
            }else{
                dispatch(
                    setKyc({ data: { password: 'password', ...kycData } }),
                );
                navigation.navigate(Routes.KYC_COUNTRY);
            }
        }
        // return isSignup;
    };

    const signOut = async () => {
        try {
            await GoogleSignin.signOut();
            //   setState({ user: null }); 
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <SafeAreaView
            style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <KeyboardAwareScrollView>
                <View style={{ marginTop: 50, marginHorizontal: 25 }}>
                    <Text style={{ color: '#7F49F0', fontSize: 36, fontWeight: '700', fontFamily: fontFamily.regular }}>AslCrypto</Text>
                    <Text style={{ color: '#FFFFFF', fontSize: 36, fontWeight: '700', marginTop: 5, fontFamily: fontFamily.regular }}>Login</Text>
                </View>

                <Input label='Email ID/Phone' onchangeText={(txt) => setEmailPhone(txt)} value={emailPhone} placeholder={'Enter your email or phone'} />

                <Input label='Password' onchangeText={(txt) => setPassword(txt)} value={password} secureTextEntry={passShowStat} secureShowBtn={true} placeholder={'Enter your password'} hideshowPress={() => changeHideVisible()} extraInputStyle={{ paddingHorizontal: 15 }} />

                <TouchableOpacity onPress={() => navigation.navigate(Routes.FORGOT_PASSWORD_SCREEN)}>
                    <Text style={{ color: '#FFF', alignSelf: 'flex-end', marginHorizontal: 25, marginTop: 10, fontFamily: fontFamily.regular }}>Forgot password?</Text>
                </TouchableOpacity>

                {/* <TouchableOpacity onPress={() => loginSend()}>
                    <LinearGradient colors={['#2366B5', '#9D6CFF']} style={styles.loginbtn}>
                        <Text style={styles.buttonText}>
                            Login
                        </Text>
                    </LinearGradient>
                </TouchableOpacity> */}
                <CustomButton btnTxt='Login' extraBtnStyle={{ marginHorizontal: 15 }} loading={loading} onPress={() => loginSend()} />


                <View style={{ flexDirection: 'row', gap: 20, justifyContent: 'center', alignItems: 'center', marginHorizontal: 30, marginVertical: 25 }}>
                    <View style={styles.seperateBorder} />
                    <Text style={{ color: '#FFF', fontWeight: '400' }}>or</Text>
                    <View style={styles.seperateBorder} />
                </View>

                <TouchableOpacity onPress={() => googleLogin()} style={styles.btn2}>
                    <Image source={require('../../assets/Image/google.png')} style={{ width: 16, height: 16 }} />
                    <Text style={{ fontSize: 12, color: '#FFF', fontFamily: fontFamily.interbold }}>
                        Continue with Google
                    </Text>
                </TouchableOpacity>

                {/* <TouchableOpacity onPress={() => signOut()} style={styles.btn2}>
                    <Text style={{ fontSize: 12, color: '#FFF', fontFamily: fontFamily.interbold }}>
                    signOut
                    </Text>
                </TouchableOpacity> */}


                <TouchableOpacity onPress={() => navigation.navigate(Routes.LOGIN_OTP_SCREEN)} style={styles.btn2}>
                    <Text style={{ fontSize: 12, fontWeight: '500', color: '#FFF', fontFamily: fontFamily.interbold }}>
                        Login with OTP
                    </Text>
                </TouchableOpacity>

                <View style={{ marginHorizontal: 25, flexDirection: 'row', gap: 5, marginTop: 10, alignSelf: 'center' }}>
                    <Text style={{ color: '#AFAFAF' }}>Dont have an account?</Text>
                    <TouchableOpacity onPress={() => navigation.navigate(Routes.SIGNUP_SCREEN)}>
                        <Text style={{ color: '#FFF', fontWeight: '700' }}>Sign up</Text>
                    </TouchableOpacity>

                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    )
}

export default LoginScreen;

const styles = StyleSheet.create({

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