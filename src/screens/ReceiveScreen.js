import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, Vibration, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../component/Header'
import { useNavigation } from '@react-navigation/native'
import { TextInput } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Routes } from '../navigation/Routes'
import LinearGradient from 'react-native-linear-gradient'
import CustomButton from '../component/CustomButton'
const { width, height } = Dimensions.get('window');
import QRCodeScanner from 'react-native-qrcode-scanner';
import Input from '../component/Input';
import RNSystemSounds from '@dashdoc/react-native-system-sounds';
import Clipboard from '@react-native-clipboard/clipboard';
import SimpleToast from 'react-native-simple-toast';

const ReceiveScreen = () => {
    const navigation = useNavigation();
    const [moneyValue, setMoneyValue] = useState('0');
    const [qrData, setQrData] = useState('');

    onSuccess = async (e) => {
        console.log(e.data);
        Vibration.vibrate();
        RNSystemSounds.beep();
        setQrData(e.data);
    };

    const copyToClipboard = () => {
        Clipboard.setString(qrData);
        SimpleToast.show('Copied!');
      };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <Header title={'Receive'} iconStat={true} onBackPress={() => navigation.goBack()} />

            <KeyboardAwareScrollView>
                <QRCodeScanner
                    onRead={onSuccess}
                    // topViewStyle={{ marginTop: 0 }}
                    topContent={
                        <View style={{ marginHorizontal: 25, alignItems: 'center' }}>

                            <Image source={require('../../assets/Image/bitcoin.png')} style={{ width: 40, height: 40 }} />

                            <Text style={{ fontSize: 16, fontWeight: '500', color: '#FFFFFF' }}>Scan the QR code to get Receive address</Text>
                        </View>
                    }
                    cameraStyle={{ width: 200, height: 200 }}
                    cameraContainerStyle={{ alignItems: 'center', marginTop: 40 }}
                    bottomContent={
                        <>
                            <View style={{ width: width - 50, borderBottomWidth: 1, borderBottomColor: '#DFE2E4', marginTop: 40 }} />
                            <View style={{ width: width - 50, alignItems: 'center', marginTop: 40 }}>
                                <Text style={{ fontSize: 16, fontWeight: '500', color: '#FFFFFF' }}>
                                    Your Bitcoin Address
                                </Text>
                                <TextInput
                                    style={{color:'#000000', backgroundColor: '#FFFFFF', width: width * 0.8, borderRadius: 10 }}
                                    onChangeText={(txt) => setQrData(txt)}
                                    value={qrData}
                                    placeholder={'Address'}
                                    placeholderTextColor='#5A6071'
                                    editable={false}
                                />
                                {/* <Input extraInputStyle={{ backgroundColor: '#FFF', width: '100%', marginTop: -50, color: '#000000' }} value={qrData} /> */}
                                <TouchableOpacity onPress={() => copyToClipboard()} style={{ backgroundColor: '#FFF', width: 132, height: 41, justifyContent: 'center', alignItems: 'center', borderRadius: 10, marginTop: 10 }}>
                                    <Text> Copy Address</Text>
                                </TouchableOpacity>

                                <Text style={{ color: '#6C757D', fontSize: 12, marginTop: 20 }}>* Block/Time will be calculated after the transaction
                                    is generated and broadcasted</Text>
                            </View>

                        </>
                    }
                />
                <CustomButton btnTxt='Share Address' onPress={() => navigation.navigate(Routes.TRANSFER_SCREEN)} extraBtnStyle={{ marginBottom: 50, marginHorizontal: 25 }} />
            </KeyboardAwareScrollView>
        </SafeAreaView>
    )
}

export default ReceiveScreen

const styles = StyleSheet.create({
    input: { fontSize: 48, color: '#FFFFFF', textAlign: 'center' },
    moneyContainer: { width: (width - 120) / 5, height: 30, backgroundColor: '#1F1F1F', borderRadius: 20, alignItems: 'center', justifyContent: 'center' },

    centerText: {
        flex: 1,
        fontSize: 18,
        padding: 32,
        color: '#777'
    },
    textBold: {
        fontWeight: '500',
        color: '#000'
    },
    buttonText: {
        fontSize: 21,
        color: 'rgb(0,122,255)'
    },
    buttonTouchable: {
        padding: 16
    }
})