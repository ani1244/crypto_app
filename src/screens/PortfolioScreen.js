import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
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
import { Routes } from '../navigation/Routes';
import { CURRNCY_SYB } from '../utils/strings';
import WalletBalanceContainer from '../component/WalletBalanceContainer';
import { useSelector } from 'react-redux';


const PortfolioScreen = () => {
    const navigation = useNavigation();
    const { balance } = useSelector(state => state.Wallet);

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

            <Header title={'Portfolio'} />

            <ScrollView>
                <View style={{ marginHorizontal: 25 }}>
                    <Text style={{ color: '#757575' }}>Your balance</Text>
                    <Text style={{ color: '#FFF', fontSize: 24, fontWeight: '700' }}>0.278310822</Text>
                    <Text style={{ color: '#CBCBCB', fontSize: 14 }}>$23,803.72</Text>
                </View>

                <View style={styles.bottomContainer}>
                    <TouchableOpacity onPress={() => navigation.navigate(Routes.TRANSFER_SCREEN)}>
                        <View style={{ width: (width - 70) / 3, flexDirection: 'row', gap: 5, justifyContent: 'center', alignItems: 'center', borderRadius: 12, backgroundColor: '#1F1F1F', paddingVertical: 12 }}>
                            <Icon name={'arrow-up-right'} color={'#FFF'} size={15} />
                            <Text style={{ fontSize: 14, fontWeight: '400', color: '#FFFFFF' }}>Send</Text>
                        </View>
                    </TouchableOpacity>


                    <TouchableOpacity onPress={() => navigation.navigate(Routes.SELL_SCREEN)}>
                        <View style={{ width: (width - 70) / 3, flexDirection: 'row', gap: 5, justifyContent: 'center', alignItems: 'center', borderRadius: 12, backgroundColor: '#1F1F1F', paddingVertical: 12 }}>
                            <Icon name={'plus'} color={'#FFF'} size={15} />

                            <Text style={{ fontSize: 14, fontWeight: '400', color: '#FFFFFF' }}>Sell</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => navigation.navigate(Routes.TEST_SCREEN)}>
                        <View style={{ width: (width - 70) / 3, flexDirection: 'row', gap: 5, justifyContent: 'center', alignItems: 'center', borderRadius: 12, backgroundColor: '#1F1F1F', paddingVertical: 12 }}>
                            <IonIcon name={'swap-vertical'} color={'#FFF'} size={15} />
                            <Text style={{ fontSize: 14, fontWeight: '400', color: '#FFFFFF' }}>Swap</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                <WalletBalanceContainer balance={balance} addMoneyStat={true} />

                <ListHeader title={'Holding'} seeallStat={true} />

                {holdingData.map((item, index) =>
                    <View key={index}>
                        <HoldingsItem item={item} />
                        <View style={{ width: width - 80, alignSelf: 'flex-end', flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: 'rgba(185, 193, 217, 0.2)' }}>
                            <View style={{ width: (width - 70) / 2, borderRadius: 12, paddingVertical: 12 }}>
                                <Text style={{ fontSize: 13, fontWeight: '400', color: '#B9C1D9' }}>Invested Amount</Text>
                                <Text style={{ fontSize: 16, fontWeight: '400', color: '#FFFFFF' }}>#08D904</Text>
                            </View>

                            <View style={{ width: (width - 70) / 2, borderRadius: 12, paddingVertical: 12 }}>
                                <Text style={{ fontSize: 13, fontWeight: '400', color: '#B9C1D9' }}>Gain/Loss</Text>
                                <Text style={{ fontSize: 16, fontWeight: '400', color: '#08D904' }}>18.03%</Text>
                            </View>
                        </View>
                    </View>
                )}

            </ScrollView>

        </SafeAreaView>
    )
}

export default PortfolioScreen

const styles = StyleSheet.create({
    bottomContainer: { width: width - 50, alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, },
})