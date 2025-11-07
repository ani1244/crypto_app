import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../../component/Header'
import CurrentBalance from '../../component/CurrentBalance'
import { useNavigation } from '@react-navigation/native'
import WalletBalanceContainer from '../../component/WalletBalanceContainer'
import { useSelector } from 'react-redux'
import Input from '../../component/Input'
import { TextInput } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import LinearGradient from 'react-native-linear-gradient'
import { Routes } from '../../navigation/Routes'
const { width, height } = Dimensions.get('window');

const AddMoney = () => {
    const navigation = useNavigation();
    const [moneyValue, setMoneyValue] = useState('500');
    const { balance } = useSelector(state => state.Wallet);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <Header iconStat={true} onBackPress={() => navigation.goBack()} />

            <WalletBalanceContainer balance={balance} extraStyle={{ marginTop: -25 }} />

            <KeyboardAwareScrollView>
                <View style={{ marginTop: 20, height: height * 0.2, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: '#D0D5DD', fontSize: 12, fontWeight: '500' }}>Enter Amount in INR</Text>
                    {/* <Text style={{ color: '#FFFFFF', fontSize: 48, fontWeight: '600' }}>₹500</Text> */}
                    <TextInput
                        style={styles.input}
                        onChangeText={(txt) => setMoneyValue(txt)}
                        value={moneyValue}
                        placeholder={'Add Money'}
                        placeholderTextColor='#5A6071'
                        keyboardType='numeric'
                    />

                    <Text style={{ color: '#D0D5DD', fontSize: 12, fontWeight: '600', marginTop: 30 }}>Min ₹100 - Max ₹10,00000</Text>
                </View>

                <View style={{ marginHorizontal: 25, flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 }}>
                    <View style={styles.moneyContainer}>
                        <Text style={{ fontSize: 12, fontWeight: '600', color: '#9D6CFF' }}>+500</Text>
                    </View>
                    <View style={styles.moneyContainer}>
                        <Text style={{ fontSize: 12, fontWeight: '600', color: '#9D6CFF' }}>+1000</Text>
                    </View>
                    <View style={styles.moneyContainer}>
                        <Text style={{ fontSize: 12, fontWeight: '600', color: '#9D6CFF' }}>+5,000</Text>
                    </View>
                    <View style={styles.moneyContainer}>
                        <Text style={{ fontSize: 12, fontWeight: '600', color: '#9D6CFF' }}>+10,000</Text>
                    </View>
                </View>

                <TouchableOpacity onPress={() => navigation.navigate(Routes.CHOOSE_PAYMENT_METHOD, {amount: moneyValue})}>
                    <LinearGradient colors={['#2366B5', '#9D6CFF']} style={{ marginHorizontal: 25, justifyContent: 'center', alignItems: 'center', borderRadius: 8, paddingVertical: 12, marginTop: 50 }}>
                        <Text style={{fontSize: 16, fontWeight: '700', color: '#FFFFFF'}}>Deposit</Text>
                    </LinearGradient>
                </TouchableOpacity>


            </KeyboardAwareScrollView>

        </SafeAreaView>
    )
}

export default AddMoney

const styles = StyleSheet.create({
    moneyContainer: { width: (width - 80) / 4, height: 30, backgroundColor: '#1F1F1F', borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
    input: { fontSize: 48, color: '#FFFFFF', textAlign: 'center' }
})