import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../component/Header'
const { width, height } = Dimensions.get('window');
import Icon from 'react-native-vector-icons/Feather';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { fontFamily } from '../theme/typography';
import ListHeader from '../component/ListHeader';
import HoldingsItem from '../component/HoldingsItem';
import { useNavigation } from '@react-navigation/native';
import CustomButton from '../component/CustomButton';
import { Routes } from '../navigation/Routes';


const CurrencyWalletScreen = () => {
    const navigation = useNavigation();

    const [holdingData, setHoldingData] = useState([
        {
            id: 'ETH',
            name: 'Ethereum',
            price: '503.12',
            subprice: '50 ETH'
        },
        {
            id: 'BTC',
            name: 'BitCoin',
            price: '26927',
            subprice: '2.05 BTC'
        },
        {
            id: 'LTC',
            name: 'LiteCoin',
            price: '6927',
            subprice: '2.05 LTC'
        },
        {
            id: 'XRP',
            name: 'Ripple',
            price: '6927',
            subprice: '2.05 LTC'
        },

    ]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>

            <Header title={'DOT'} iconStat={true} onBackPress={() => navigation.goBack()} />

            <ScrollView>
                <View style={{ width: '100%', marginTop: 25, backgroundColor: '#141414', paddingVertical: 25 }}>
                    <View style={{ marginHorizontal: 25, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View >
                            <Text style={{ color: '#757575' }}>Your balance</Text>
                            <Text style={{ color: '#FFF', fontSize: 24, fontWeight: '700' }}>0.278310822</Text>
                            <Text style={{ color: '#CBCBCB', fontSize: 14 }}>$23,803.72</Text>
                        </View>

                        <Image source={require('../../assets/Image/pin.png')} style={{ width: 32, height: 32 }} />
                    </View>


                    <View style={styles.bottomContainer}>
                        <View style={{ width: (width - 70) / 3, flexDirection: 'row', gap: 5, justifyContent: 'center', alignItems: 'center', borderRadius: 12, backgroundColor: '#1F1F1F', paddingVertical: 12 }}>
                            <Icon name={'arrow-up-right'} color={'#FFF'} size={15} />
                            <Text style={{ fontSize: 14, fontWeight: '400', color: '#FFFFFF' }}>Send</Text>
                        </View>

                        <View style={{ width: (width - 70) / 3, flexDirection: 'row', gap: 5, justifyContent: 'center', alignItems: 'center', borderRadius: 12, backgroundColor: '#1F1F1F', paddingVertical: 12 }}>
                            <Icon name={'plus'} color={'#FFF'} size={15} />

                            <Text style={{ fontSize: 14, fontWeight: '400', color: '#FFFFFF' }}>Deposit</Text>
                        </View>

                        <View style={{ width: (width - 70) / 3, flexDirection: 'row', gap: 5, justifyContent: 'center', alignItems: 'center', borderRadius: 12, backgroundColor: '#1F1F1F', paddingVertical: 12 }}>
                            <IonIcon name={'swap-vertical'} color={'#FFF'} size={15} />
                            <Text style={{ fontSize: 14, fontWeight: '400', color: '#FFFFFF' }}>Swap</Text>
                        </View>
                    </View>
                </View>

                <ListHeader title={'Trade'} subtitle={'Trade DOT related crypto pairs'} />

                <View style={{ marginHorizontal: 25, alignItems: 'center', marginVertical: 20 }}>
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                        <View style={styles.tradeBoxContainer}>

                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                <View style={{ flexDirection: 'row' }}>
                                    <Image source={require('../../assets/Image/pin.png')} style={{ width: 16, height: 16 }} />
                                    <Image source={require('../../assets/Image/bitcoin.png')} style={{ width: 16, height: 16, marginLeft: -5 }} />
                                </View>
                                <Text style={{ fontSize: 12, fontWeight: '500', color: '#CBCBCB' }}>DOT/USDT</Text>
                            </View>

                            <Text style={{ color: '#EEEEEE', fontSize: 20, fontWeight: '500' }}>
                                0.00209
                            </Text>

                            <Text style={{ color: '#44AC21', fontSize: 12, fontWeight: '400', marginTop: 5 }}>
                                +2.8%
                            </Text>
                        </View>

                        <View style={styles.tradeBoxContainer}>

                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                <View style={{ flexDirection: 'row' }}>
                                    <Image source={require('../../assets/Image/pin.png')} style={{ width: 16, height: 16 }} />
                                    <Image source={require('../../assets/Image/bitcoin.png')} style={{ width: 16, height: 16, marginLeft: -5 }} />
                                </View>
                                <Text style={{ fontSize: 12, fontWeight: '500', color: '#CBCBCB' }}>DOT/USDT</Text>
                            </View>

                            <Text style={{ color: '#EEEEEE', fontSize: 20, fontWeight: '500' }}>
                                0.00209
                            </Text>

                            <Text style={{ color: '#44AC21', fontSize: 12, fontWeight: '400', marginTop: 5 }}>
                                +2.8%
                            </Text>
                        </View>
                    </View>

                    <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
                        <View style={styles.tradeBoxContainer}>

                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                <View style={{ flexDirection: 'row' }}>
                                    <Image source={require('../../assets/Image/pin.png')} style={{ width: 16, height: 16 }} />
                                    <Image source={require('../../assets/Image/bitcoin.png')} style={{ width: 16, height: 16, marginLeft: -5 }} />
                                </View>
                                <Text style={{ fontSize: 12, fontWeight: '500', color: '#CBCBCB' }}>DOT/USDT</Text>
                            </View>

                            <Text style={{ color: '#EEEEEE', fontSize: 20, fontWeight: '500' }}>
                                0.00209
                            </Text>

                            <Text style={{ color: '#44AC21', fontSize: 12, fontWeight: '400', marginTop: 5 }}>
                                +2.8%
                            </Text>
                        </View>

                        <View style={styles.tradeBoxContainer}>

                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                <View style={{ flexDirection: 'row' }}>
                                    <Image source={require('../../assets/Image/pin.png')} style={{ width: 16, height: 16 }} />
                                    <Image source={require('../../assets/Image/bitcoin.png')} style={{ width: 16, height: 16, marginLeft: -5 }} />
                                </View>
                                <Text style={{ fontSize: 12, fontWeight: '500', color: '#CBCBCB' }}>DOT/USDT</Text>
                            </View>

                            <Text style={{ color: '#EEEEEE', fontSize: 20, fontWeight: '500' }}>
                                0.00209
                            </Text>

                            <Text style={{ color: '#44AC21', fontSize: 12, fontWeight: '400', marginTop: 5 }}>
                                +2.8%
                            </Text>
                        </View>
                    </View>
                </View>

                <CustomButton btnTxt='Add Balance' onPress={() => navigation.navigate(Routes.TRANSAC_SCREEN)} extraBtnStyle={{ marginHorizontal: 25 }} />



            </ScrollView>

        </SafeAreaView>
    )
}

export default CurrencyWalletScreen

const styles = StyleSheet.create({
    bottomContainer: { width: width - 50, alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, },
    tradeBoxContainer: { width: (width - 60) / 2, height: 95, backgroundColor: '#1F1F1F', borderRadius: 8, padding: 10, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.18)' }
})