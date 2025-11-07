import { Dimensions, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../component/Header'
import CustomButton from '../component/CustomButton';
import { Routes } from '../navigation/Routes';
import { useNavigation } from '@react-navigation/native';
const { width, height } = Dimensions.get('window');

const SwapScreen = () => {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <Header title={'Swap'} iconStat={true} onBackPress={() => navigation.goBack()} />

            <View style={styles.swapContainer}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ color: '#EEEEEE', fontSize: 28, fontWeight: '600' }}>23.4</Text>
                    <View style={styles.btnContainer}>
                        <Image source={require('../../assets/Image/dash.png')} style={{ width: 16, height: 16 }} />
                        <Text style={{ fontSize: 18, fontWeight: '600', color: '#EEEEEE' }}>DASH</Text>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ color: '#757575', fontSize: 14, fontWeight: '600' }}>~$2,029</Text>
                    <Text style={{ color: '#757575', fontSize: 14, fontWeight: '600', alignSelf: 'flex-end' }}>Bal: 28.29</Text>
                </View>
            </View>

            <View style={{ backgroundColor: '#070707', borderWidth: 2, borderColor: '#000000', justifyContent: 'center', alignItems: 'center', alignSelf: 'center', marginTop: -10,  padding: 10, zIndex: 9999 }}>
                <Image source={require('../../assets/Image/arrows-down.png')} style={{ width: 20, height: 20 }} />
            </View>

            <View style={[styles.swapContainer, {marginTop: -20}]}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ color: '#EEEEEE', fontSize: 28, fontWeight: '600' }}>0.059</Text>
                    <View style={styles.btnContainer}>
                        <Image source={require('../../assets/Image/bitcoin.png')} style={{ width: 16, height: 16 }} />
                        <Text style={{ fontSize: 18, fontWeight: '600', color: '#EEEEEE' }}>BTC</Text>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ color: '#757575', fontSize: 14, fontWeight: '600' }}>~$56,483</Text>
                    <Text style={{ color: '#757575', fontSize: 14, fontWeight: '600', alignSelf: 'flex-end' }}>Bal: 28.29</Text>
                </View>
            </View>

            <View style={{ width: (width - 50), alignSelf: 'center', marginTop: 20 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                    <Text style={{ justifyContent: 'flex-start', color: '#545454', fontWeight: '400' }}>Network Speed</Text>
                    <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ justifyContent: 'flex-end', color: '#545454', fontWeight: '500' }}>Slow</Text>
                        <Image source={require('../../assets/Image/edit.png')} style={{ width: 16, height: 16 }} />
                    </View>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                    <Text style={{ justifyContent: 'flex-start', color: '#545454', fontWeight: '400' }}>Price</Text>
                    <Text style={{ justifyContent: 'flex-end', color: '#545454', fontWeight: '500' }}>1 DASH = 0.345 NEXO</Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                    <Text style={{ justifyContent: 'flex-start', color: '#545454', fontWeight: '400' }}>Minimum received</Text>
                    <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ justifyContent: 'flex-end', color: '#545454', fontWeight: '500' }}>151,732,092 BTC</Text>
                        <Image source={require('../../assets/Image/bitcoin.png')} style={{ width: 16, height: 16 }} />
                    </View>

                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                    <Text style={{ justifyContent: 'flex-start', color: '#545454', fontWeight: '400' }}>Slippage</Text>
                    <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ justifyContent: 'flex-end', color: '#545454', fontWeight: '500' }}>0.05%</Text>
                        <Image source={require('../../assets/Image/edit.png')} style={{ width: 16, height: 16 }} />
                    </View>
                </View>

            </View>

            <CustomButton btnTxt='Swap' onPress={() => navigation.navigate(Routes.CURRENCY_WALLET)} extraBtnStyle={{ marginBottom: 50, marginHorizontal: 25 }} />

            <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'center', alignItems: 'center' }}>
                <Image source={require('../../assets/Image/edit.png')} style={{ width: 16, height: 16 }} />
                <Text style={{color: '#545454', fontSize: 14}}>~2mins processing time</Text>
            </View>

        </SafeAreaView>
    )
}

export default SwapScreen

const styles = StyleSheet.create({
    swapContainer: { marginHorizontal: 25, borderWidth: 1, borderColor: '#1c1c1c', height: 102, marginTop: 20, borderRadius: 12, backgroundColor: '#070707', elevation: 4, paddingHorizontal: 10, paddingVertical: 20 },
    btnContainer: { flexDirection: 'row', gap: 8, width: 114, height: 36, backgroundColor: '#1F1F1F', alignItems: 'center', justifyContent: 'center', borderRadius: 22 }
})