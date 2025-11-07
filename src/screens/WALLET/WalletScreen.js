import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../component/Header';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import CurrentBalance from '../../component/CurrentBalance';
import { SectionList } from 'react-native';
const { width, height } = Dimensions.get('window');
import { getTranscHis, getWallet } from './../../services/Auth';
import SimpleToast from 'react-native-simple-toast';
import Loader from '../../component/ui/Loader/Index';
import { useDispatch, useSelector } from 'react-redux';
import { setWallet } from '../../redux/reducers/wallet';
import moment from 'moment';
import _ from 'lodash';
import { capitalizeFirstLetter } from '../../utils/helpers/helper';
import LinearGradient from 'react-native-linear-gradient';
import { Routes } from '../../navigation/Routes';

const WalletScreen = () => {
    const dispatch = useDispatch();
    const isFocused = useIsFocused();
    const { balance } = useSelector(state => state.Wallet);
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [walletBalance, setWalletBalance] = useState(0);
    const [transacData, setTransacData] = useState([]);

    const DATA = [
        {
            title: 'Main dishes',
            data: ['Pizza', 'Burger', 'Risotto'],
        },
        {
            title: 'Sides',
            data: ['French Fries', 'Onion Rings', 'Fried Shrimps'],
        },
        {
            title: 'Drinks',
            data: ['Water', 'Coke', 'Beer'],
        },
        {
            title: 'Desserts',
            data: ['Cheese Cake', 'Ice Cream'],
        },
    ];

    useEffect(() => {
        fetchWallet();
        fetchTrans();
    }, [isFocused]);


    const fetchWallet = async () => {
        try {
            // setLoading(true);
            const result = await getWallet();
            console.log(result);
            if (result) {
                // setLoading(false);
                if (result.status === 'Success') {
                    setWalletBalance(result.data.amount);
                    dispatch(
                        setWallet({ balance: result.data.amount }),
                    );
                } else {
                    SimpleToast.show(result?.message, SimpleToast.LONG);
                }
            }
        } catch (error) {
            // setLoading(false);
        }
    }
    const fetchTrans = async () => {
        try {
            setLoading(true);
            const result = await getTranscHis();
            console.log(result);
            if (result) {
                setLoading(false);
                if (result.status === 'Success') {
                    if (result.data.length > 0) {
                        const datas = result.data;

                        let res = _.chain(datas)
                            .groupBy(datum => moment(datum.createdAt).format("MMM DD YYYY").toLocaleUpperCase())
                            .map((data, title) => ({ title, data })).value();
                        console.log("result", res);
                        setTransacData(res);

                    }
                } else {
                    SimpleToast.show(result?.message, SimpleToast.LONG);
                }
            }
        } catch (error) {
            setLoading(false);
        }
    }



    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <Header title={'Wallet'} iconStat={true} onBackPress={() => navigation.goBack()} />
            {loading ? <Loader /> :
                <>

                    <CurrentBalance label={'Current Balance'} amnt={walletBalance} />

                    <View style={{ marginHorizontal: 25 }}>
                        <Text style={{ color: '#FFF', fontSize: 18, fontWeight: '500', marginTop: 20 }}>Transaction history</Text>
                    </View>

                    <SectionList
                        sections={transacData}
                        keyExtractor={(item, index) => item + index}
                        style={{ marginBottom: 100 }}
                        renderItem={({ item }) => (
                            <View style={{ marginHorizontal: 25, borderRadius: 16, height: 75, borderBottomWidth: 1, borderBottomColor: 'rgba(56, 58, 70, 1)', flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15, paddingHorizontal: 8 }}>
                                <View style={{ flexDirection: 'row' }}>
                                    <Image source={require('./../../../assets/Image/sent.png')} />
                                    <View style={{ marginLeft: 8 }}>
                                        <Text style={{ color: '#FFFFFF', fontWeight: '500', fontSize: 16 }}>{capitalizeFirstLetter(item.transictiontype)}</Text>
                                        <Text style={{ color: '#9493AC', fontWeight: '400', fontSize: 14 }}>{moment(item.createdAt).format('hh:mm:ss')}</Text>

                                    </View>
                                </View>
                                <View>
                                    <Text style={{ color: '#FF7A68', fontWeight: '400', fontSize: 16 }}>{(item.transictiontype == 'deposit') ? '+' : '-'}{item.amount}</Text>
                                    <Text style={{ color: '#9493AC', fontWeight: '400', fontSize: 14, alignSelf: 'flex-end' }}>$99.99</Text>
                                </View>
                            </View>
                        )}
                        renderSectionHeader={({ section: { title } }) => (
                            <View style={{ marginVertical: 15, justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={{ color: '#FFFFFF' }}>{title}</Text>
                            </View>
                        )}
                    />




                    <View style={{ position: 'absolute', bottom: 0, width: width - 50, height: 100, alignSelf: 'center', backgroundColor: '#172433', borderTopLeftRadius: 16, borderTopRightRadius: 16, flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 25, paddingHorizontal: 25 }}>

                        <TouchableOpacity onPress={() => navigation.navigate(Routes.ADD_MONEY_SCREEN)}>
                            <LinearGradient colors={['#2366B5', '#9D6CFF']} style={{ width: (width - 120) / 2, justifyContent: 'center', alignItems: 'center', borderRadius: 10, backgroundColor: '#6552FE', paddingVertical: 12 }}>
                                <Text style={{ fontSize: 13, fontWeight: '700', color: '#FFFFFF' }}>Add Money</Text>
                            </LinearGradient>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => navigation.navigate(Routes.WITHDRAW_MONEY)}>
                            <View style={{ width: (width - 120) / 2, justifyContent: 'center', alignItems: 'center', borderRadius: 10, borderColor: '#9D6CFF', borderWidth: 2, paddingVertical: 10 }}>
                                <Text style={{ fontSize: 13, fontWeight: '700', color: '#FFFFFF' }}>Withdraw</Text>
                            </View>
                        </TouchableOpacity>

                    </View>

                </>

            }
        </SafeAreaView>
    )
}

export default WalletScreen

const styles = StyleSheet.create({
    item: { marginHorizontal: 25 },
    title: { color: '#FFF' },
    header: { color: '#FFF' }
})