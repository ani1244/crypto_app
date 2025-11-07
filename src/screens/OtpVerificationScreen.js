import { Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Input from '../component/Input';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../navigation/Routes';

const OtpVerificationScreen = () => {
    const [emailPhone, setEmailPhone] = useState('');
    const navigation = useNavigation();


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>         

            <View style={{ marginTop: 25, marginHorizontal: 25 }}>
                <Text style={{ color: '#FFFFFF', fontSize: 24, fontWeight: '700' }}>OTP Verification</Text>
                <View style={{ flexDirection: 'row', marginTop: 5 }}>
                    <Text style={{ color: '#8C8C8C', fontSize: 14 }}>Please enter the 6-digit verification code that was sent to
                        xyz123@gmail.com. The code is valid for 30 mins</Text>
                </View>

            </View>

            <Input label='Email Verification Code' onchangeText={(txt) => setEmailPhone(txt)} value={emailPhone} placeholder={'Enter OTP'} />

            <TouchableOpacity onPress={() => navigation.navigate(Routes.SET_PASSWORD_SCREEN)}>
                <LinearGradient colors={['#2366B5', '#9D6CFF']} style={styles.loginbtn}>
                    <Text style={styles.buttonText}>
                        Create Password
                    </Text>
                </LinearGradient>
            </TouchableOpacity>


            <View style={{ marginHorizontal: 25, flexDirection: 'row', gap: 5, marginTop: 50, alignSelf: 'center' }}>
                <Text style={{ color: '#AFAFAF' }}>Didn’t received a code? </Text>
                <TouchableOpacity onPress={() => navigation.navigate(Routes.LOGIN_SCREEN)}>
                    <Text style={{ color: '#FFF', fontWeight: '700' }}>Send Again</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}

export default OtpVerificationScreen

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