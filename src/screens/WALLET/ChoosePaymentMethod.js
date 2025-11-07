import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../../component/Header'
import CurrentBalance from '../../component/CurrentBalance'
import { useNavigation } from '@react-navigation/native'
import WalletBalanceContainer from '../../component/WalletBalanceContainer'
import { useDispatch, useSelector } from 'react-redux'
import Input from '../../component/Input'
import { TextInput } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import LinearGradient from 'react-native-linear-gradient'
import { Routes } from '../../navigation/Routes'
import Icon from 'react-native-vector-icons/MaterialIcons';
const { width, height } = Dimensions.get('window');
import {submitDeposit} from './../../services/Auth';
import SimpleToast from 'react-native-simple-toast';
import CustomButton from '../../component/CustomButton'
import { setWallet } from '../../redux/reducers/wallet';
import { CURRNCY_SYB } from '../../utils/strings'


const ChoosePaymentMethod = ({ route }) => {
    const dispatch = useDispatch();
    const { amount } = route.params;
    const navigation = useNavigation();
    const { balance } = useSelector(state => state.Wallet);
    const [loading, setLoading] = useState(false);

    const submit = async () => {
        setLoading(true);
        try {
            let sendData = {
                "bankdetails":"65d98928b460cb4665b0b4f3",
                "amount": amount
            };
            const result = await submitDeposit(sendData);
            console.log(result);
            if (result) {
                setLoading(false);
                if (result.status === 'Success') {
                    dispatch(
                        setWallet({ balance: (balance + amount) }),
                    );
                    SimpleToast.show("Deposit Successfully.", SimpleToast.LONG);
                    navigation.navigate(Routes.WALLET_SCREEN);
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
            <Header iconStat={true} title={'Deposit INR'} onBackPress={() => navigation.goBack()} />



            <KeyboardAwareScrollView>
                <View style={{ marginTop: 20, height: height * 0.2, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: '#D0D5DD', fontSize: 12, fontWeight: '500' }}>Depositing</Text>
                    <Text style={{ color: '#FFFFFF', fontSize: 48, fontWeight: '600' }}>{CURRNCY_SYB}{amount}</Text>
                    {/* <TextInput
                        style={styles.input}
                        onChangeText={(txt) => setMoneyValue(txt)}
                        value={moneyValue}
                        placeholder={'Add Money'}
                        placeholderTextColor='#5A6071'
                    /> */}

                    <Text style={{ color: '#D0D5DD', fontSize: 12, fontWeight: '600', marginTop: 30 }}>Set Payment Method</Text>
                </View>


                <View style={{ marginHorizontal: 25, height: height * 0.2, backgroundColor: '#c4cccc', borderRadius: 15, paddingHorizontal: 20, paddingVertical: 15, marginTop: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={{ color: '#000000', fontWeight: '600', fontSize: 16 }}>Bank Transfer</Text>
                        <Icon name='arrow-forward-ios' size={20} />
                    </View>
                    <Text style={{ color: '#35343A', marginTop: 20 }}>
                        Transfer up to 50,00,000 via NEFT, RTGS or IMPS by adding Coin Switch
                    </Text>
                </View>


                <CustomButton btnTxt='Deposit' onPress={()=>  submit()} loading={loading} extraBtnStyle={{marginHorizontal: 25, marginTop: 30}}/>



            </KeyboardAwareScrollView>

        </SafeAreaView>
    )
}

export default ChoosePaymentMethod

const styles = StyleSheet.create({})