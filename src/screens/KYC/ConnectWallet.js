import { Alert, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CustomButton from '../../component/CustomButton'
import { useSelector } from 'react-redux';
import { BASE_URL } from '../../config';
import axios from 'axios';
const { width, height } = Dimensions.get('window');
import SimpleToast from 'react-native-simple-toast';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../../navigation/Routes';

const ConnectWallet = ({ route }) => {
    const navigation = useNavigation();
    const { frontImage, backImage, selfieImage } = route.params;

    const { kycData } = useSelector(state => state.Kyc);
    const [loading, setLoading] = useState(false);
    const [wallets, setWallets] = useState([
        {
            name: 'Metamask',
            url: require('../../../assets/Image/metamask.png')
        },
        {
            name: 'Phantom',
            url: require('../../../assets/Image/phantom.png')
        },
        {
            name: 'Coinbase',
            url: require('../../../assets/Image/coinbase.png')
        },
        {
            name: 'Walletconnect',
            url: require('../../../assets/Image/walletconnect.png')
        },
        {
            name: '1inch',
            url: require('../../../assets/Image/1inch.png')
        },
        {
            name: 'Temple',
            url: require('../../../assets/Image/1inch.png')
        },
        {
            name: 'Glow',
            url: require('../../../assets/Image/glow.png')
        },
        {
            name: 'Slope',
            url: require('../../../assets/Image/slope.png')
        },
        {
            name: 'Torus',
            url: require('../../../assets/Image/torus.png')
        },
    ]);
    const [selectedWallet, setSelectedWallet] = useState('metamask');


    const submitContinue = () => {
        Alert.alert(
            'Confirmation',
            'Are you want to submit finally ?',
            [
                { text: 'NO', onPress: () => { } },
                { text: 'YES', onPress: () => submitForm() },
            ]
        );
    }

    const submitForm = async () => {
        setLoading(true);

        const fFile = frontImage;

        const bFile = backImage;

        const sFile = selfieImage;

        const data = new FormData();

        data.append('frontimage', fFile.data);
        data.append('backimage', bFile.data);
        data.append('selfieimage', sFile.data);

        Object.keys(kycData).forEach((key) => {
            data.append(key, kycData[key]);
        });

        // console.log(data)

        try {
            // const res = await fetch(`${BASE_URL}/user_signup`, {
            //     method: 'POST',
            //     body: data,
            //     headers: {
            //         "Content-Type": "multipart/form-data",
            //       },
            // });


            // const result = await res.json();
            // console.log(res);
            // if (result.status == 'Success') {
            //     SimpleToast.show(result.message);
            //     // navigation.navigate(Routes.LOGIN_SCREEN);
            // } else {
            //     SimpleToast.show(result.message);
            //     // navigation.navigate(Routes.LOGIN_SCREEN);
            // }

            var config = {
                method: 'POST',
                data: data,
                url: `${BASE_URL}/user_signup`,
                headers: { 'Content-Type': 'multipart/form-data' },
            };

            await axios(config)
                .then(function (response) {
                    setLoading(false);
                    const result = response.data;
                    console.log(result);
                    if (result.status == 'Success') {
                        SimpleToast.show(result.message, SimpleToast.LONG);
                        // navigation.navigate(Routes.LOGIN_SCREEN);
                        Alert.alert('Message', 'Your account is under verification Please login after some time.', [                           
                            {text: 'OK', onPress: () => navigation.navigate(Routes.LOGIN_SCREEN)},
                          ]);
                    } else {
                        SimpleToast.show(result.message, SimpleToast.LONG);
                        navigation.navigate(Routes.LOGIN_SCREEN);
                    }
                })


        } catch (error) {
            setLoading(false);
            // console.log(error.response.data);
            // console.log(error.response.status);
            SimpleToast.show(error.response.data?.message, SimpleToast.LONG);
            if(error.response.status == 400)
            {navigation.navigate(Routes.LOGIN_SCREEN);}
        }

    }


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>

            <View style={{ marginVertical: 40, marginHorizontal: 25 }}>
                <Text style={{ color: '#FFFFFF', fontSize: 24, fontWeight: '700' }}>Connect a Wallet</Text>
                <View style={{ flexDirection: 'row', marginTop: 5 }}>
                    <Text style={{ color: '#8C8C8C', fontSize: 14 }}>Connect your wallet to Buy, Sell, Send, Receive Cryptos</Text>
                </View>
            </View>
            <ScrollView>
                {wallets.map((item, index) => {
                    return (
                        <TouchableOpacity key={index} onPress={() => setSelectedWallet((item.name).toLowerCase())}>
                            <View style={{ flexDirection: 'row', height: 60, borderColor: selectedWallet == (item.name).toLowerCase() ? '#1984FF' : '#1F1F1F', borderWidth: 1, marginVertical: 5, marginHorizontal: 25, alignItems: 'center', paddingHorizontal: 15 }}>
                                <Image source={item.url} style={{ width: 40, height: 40, borderRadius: 50, }} />
                                <View style={{ width: width - (width * 0.3), alignItems: 'center' }}>
                                    <Text style={{ color: '#FFF', fontWeight: '600', fontSize: 16 }}>{item.name}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    )
                })

                }



                <CustomButton btnTxt='Continue' extraBtnStyle={{ marginHorizontal: 15, marginTop: 20, marginBottom: 30 }} loading={loading} onPress={() => submitContinue()} />


            </ScrollView>



        </SafeAreaView>
    )
}

export default ConnectWallet

const styles = StyleSheet.create({})