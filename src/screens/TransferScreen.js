import { Dimensions, Image, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../component/Header';
const { width, height } = Dimensions.get('window');
import Input from '../component/Input';
import CustomButton from '../component/CustomButton';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../navigation/Routes';

const TransferScreen = () => {
    const navigation = useNavigation();
    const [walletAddress, setWalletAddress] = useState('');
    const [amount, setAmount] = useState(0);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <Header title={'Transfer'} iconStat={true} onBackPress={() => navigation.goBack()} />


            <View style={{ width: width - 50, alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, alignItems: 'center', backgroundColor: '#11101C', paddingHorizontal: 20, paddingVertical: 20, borderRadius: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: '#212125', width: 45, height: 45, borderRadius: 6 }}>
                        <Image source={require('./../../assets/Image/bitcoin.png')} width={16} height={22} />
                    </View>
                    <View style={{ marginLeft: 10 }}>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>Bitcoin</Text>
                        <Text style={{ fontSize: 14, fontWeight: '400', color: '#6C757D' }}>BTC</Text>
                    </View>
                </View>

                <View>
                    <Text style={{ fontSize: 10, fontWeight: '600', color: '#FFFFFF' }}>Available Balance</Text>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFFFFF' }}>2.23464 BTC</Text>
                </View>
            </View>

            <View style={{ backgroundColor: '#11101C', marginHorizontal: 25, paddingVertical: 20, marginTop: 20, borderRadius: 10 }}>

                <Input label='Enter Address' onchangeText={(txt) => setWalletAddress(txt)} value={walletAddress} placeholder={'Enter wallet address'} />

                <Input label='Enter Amount' onchangeText={(txt) => setAmount(txt)} value={amount} placeholder={'Enter amount'} keyboardType='numeric' />

                <Input label='Enter Remarks' onchangeText={(txt) => setAmount(txt)} value={amount} placeholder={'Enter remarks'} keyboardType='numeric' />

            </View>
            <View style={{ marginHorizontal: 25 }}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#FFF' }}>
                    Transaction fees: 0.0006 BTC
                </Text>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#FFF', marginTop: 10 }}>
                    Min: 0.00061 BTC - Max: 2.0006 BTC
                </Text>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#FFF', textAlign: 'center', marginTop: 10 , marginBottom: 10}}>
                    * Block/Time will be calculated after the transaction
                    is generated and broadcasted
                </Text>
            </View>

            <CustomButton btnTxt='Pay Now' onPress={() => navigation.navigate(Routes.SWAP_SCREEN)} extraBtnStyle={{ marginBottom: 50, marginHorizontal: 25 }} />

        </SafeAreaView>
    )
}

export default TransferScreen

const styles = StyleSheet.create({})