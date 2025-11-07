import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../component/Header'
import { Image } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import { CURRNCY_SYB } from '../utils/strings'
const { width, height } = Dimensions.get('window');

const TransactionScreen = () => {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <Header title={'Transaction'} iconStat={true} onBackPress={() => navigation.goBack()} />


            <View style={{ width: width - 50, alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, alignItems: 'center', backgroundColor: '#172433', paddingHorizontal: 10, paddingVertical: 15, borderRadius: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: '#212125', width: 45, height: 45, borderRadius: 6 }}>
                        <Image source={require('./../../assets/Image/bitcoin.png')} width={16} height={22} />
                    </View>
                    <View style={{ marginLeft: 10 }}>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>Bitcoin / sent</Text>
                        <Text style={{ fontSize: 10, fontWeight: '400', color: '#FFFFFF', marginTop:5 }}>To: Kaiful Haque</Text>
                        <Text style={{ fontSize: 10, fontWeight: '400', color: '#FFFFFF' }}>Price: {CURRNCY_SYB} 24.39 </Text>
                    </View>
                </View>

                <View>
                    <Text style={{ fontSize: 16, fontWeight: '500', color: '#EDF0F4', textAlign: 'right' }}>Qty: 2 BTC</Text>
                    <Text style={{ fontSize: 10, fontWeight: '500', color: '#EDF0F4', textAlign: 'right', marginTop:5 }}>27 May, 09:28 AM</Text>
                    <Text style={{ fontSize: 10, fontWeight: '500', color: '#21BF73', textAlign: 'right' }}>Successfully Completed</Text>
                </View>
            </View>


        </SafeAreaView>

    )
}

export default TransactionScreen

const styles = StyleSheet.create({})