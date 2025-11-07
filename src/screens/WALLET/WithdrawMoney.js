import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../../component/Header'
import { setWallet } from '../../redux/reducers/wallet';
import { getWallet } from './../../services/Auth';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import CurrentBalance from '../../component/CurrentBalance';
import Input from '../../component/Input';
import CustomButton from '../../component/CustomButton';
import { useDispatch, useSelector } from 'react-redux';
const { width, height } = Dimensions.get('window');
import SimpleToast from 'react-native-simple-toast';
import {submitWithdraw} from './../../services/Auth';
import { Routes } from '../../navigation/Routes';

const WithdrawMoney = () => {
    const dispatch = useDispatch();
    const { balance } = useSelector(state => state.Wallet);
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [walletBalance, setWalletBalance] = useState(0);
    const [amount, setAmount] = useState(0);
    const isFocused = useIsFocused();

    useEffect(() => {
        fetchWallet();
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


    const submit = async () => {
        if (amount) {
            setLoading(true);
            try {
                let sendData = {
                    "amount":amount
                };
                const result = await submitWithdraw(sendData);
                console.log(result);
                if (result) {
                    setLoading(false);
                    if (result.status === 'Success') {
                        dispatch(
                            setWallet({ balance: (balance - amount) }),
                        );
                        SimpleToast.show("Withdraw Successfully.", SimpleToast.LONG);
                        navigation.navigate(Routes.WALLET_SCREEN);
                    } else {
                        SimpleToast.show(result?.message, SimpleToast.LONG);
                    }
                }
            } catch (error) {
                setLoading(false);
            }
        } else {
            SimpleToast.show('Please enter amount', SimpleToast.LONG);
        }
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <Header title={'Withdraw INR'} iconStat={true} onBackPress={() => navigation.goBack()} />
         
                    <CurrentBalance label={'Current Balance'} amnt={walletBalance} />

                    <Text style={{ color: '#FF487A', marginHorizontal: 25, marginBottom: -30, marginTop: 30 }}>This amount is lower than your wallet balance</Text>
                    <Input label='' keyboardType='numeric' onchangeText={(txt) => setAmount(txt)} value={amount} placeholder={''} />

                    <Text style={{ color: '#999999', marginHorizontal: 25, marginTop: 10 }}>Min : $100   |   Max : $90,000   </Text>

                    <View style={{ marginHorizontal: 25, flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 }}>
                        <View style={styles.moneyContainer}>
                            <Text style={{ fontSize: 12, fontWeight: '600', color: '#ADADAD' }}>25%</Text>
                        </View>
                        <View style={styles.moneyContainer}>
                            <Text style={{ fontSize: 12, fontWeight: '600', color: '#ADADAD' }}>50%</Text>
                        </View>
                        <View style={styles.moneyContainer}>
                            <Text style={{ fontSize: 12, fontWeight: '600', color: '#ADADAD' }}>75%</Text>
                        </View>
                        <View style={styles.moneyContainer}>
                            <Text style={{ fontSize: 12, fontWeight: '600', color: '#ADADAD' }}>100%</Text>
                        </View>
                    </View>


                    <Text style={{ marginHorizontal: 25, color: '#8B8B8B', marginTop: 30 }}>
                        the service of online trading of crypto?VDA is provided by bitcipher labs (LLPIN AAM-0533). Crypto products and NFTs are unregulated and can be highly risky. There may be no regulatory recourse for any loss from such transactions. Terms of use. Trading policy. privacy policy. KYC AML Policy
                    </Text>


                    <CustomButton btnTxt='Withdraw' onPress={() => submit()} loading={loading} extraBtnStyle={{ marginHorizontal: 25, marginTop: 30 }} />


        </SafeAreaView>
    )
}

export default WithdrawMoney

const styles = StyleSheet.create({
    moneyContainer: { width: (width - 80) / 4, height: 30, backgroundColor: '#1F1F1F', borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
})