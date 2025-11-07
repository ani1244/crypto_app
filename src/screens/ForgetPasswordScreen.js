import { Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from '../component/Input';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../navigation/Routes';

const ForgetPasswordScreen = () => {
    const [emailPhone, setEmailPhone] = useState('');
    const [password, setPassword] = useState('');
    const navigation = useNavigation();

  
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
         

            <View style={{ marginTop: 25, marginHorizontal: 25 }}>
                <Text style={{ color: '#7F49F0', fontSize: 36, fontWeight: '700' }}>Forget</Text>
                <Text style={{ color: '#FFFFFF', fontSize: 36, fontWeight: '700', marginTop: 5 }}>Password</Text>
            </View>

            <Input label='Email ID/Phone' onchangeText={(txt) => setEmailPhone(txt)} value={emailPhone} placeholder={'Enter your email or phone'} />

            <Text style={{ color: '#FFF', alignSelf: 'flex-end', marginHorizontal: 25, marginTop: 10 }}>Forgot password?</Text>


            <TouchableOpacity onPress={() => navigation.navigate(Routes.OTP_VERIFY_SCREEN)}>
                <LinearGradient colors={['#2366B5', '#9D6CFF']} style={styles.loginbtn}>
                    <Text style={styles.buttonText}>
                        Login
                    </Text>
                </LinearGradient>
            </TouchableOpacity>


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
        </SafeAreaView>
    )
}

export default ForgetPasswordScreen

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