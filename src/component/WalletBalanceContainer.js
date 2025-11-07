import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { fontFamily } from '../theme/typography';
import { Routes } from '../navigation/Routes';
const { width, height } = Dimensions.get('window');

const WalletBalanceContainer = ({ addMoneyStat = false, balance = 0, extraStyle = {} }) => {
    const navigation = useNavigation();

    return (
      
            <View style={[{ flexDirection: 'row', width: width - 50, alignSelf: 'center', height: 85, backgroundColor: '#172433', borderRadius: 10, marginTop: 20, alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 }, extraStyle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image source={require('../../assets/Image/wallet.png')} width={35} height={35} />
                    <View style={{ marginLeft: 10 }}>
                        <Text style={{ color: '#B9C1D9', fontSize: 10 }}>Wallet Balance</Text>
                        <Text style={{ fontFamily: fontFamily.bold, color: '#FFFFFF', fontSize: 24, fontWeight: '700' }}>₹ {balance}</Text>
                    </View>
                </View>


                {addMoneyStat &&
                    <TouchableOpacity onPress={() => navigation.navigate(Routes.ADD_MONEY_SCREEN)}>
                        <LinearGradient colors={['#FE487C', '#9D6CFF']} style={{ paddingHorizontal: 30, paddingVertical: 10, borderRadius: 8, justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={{ fontSize: 10, color: '#FFFFFF' }}>
                                Add Money
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>}

            </View>
      
    )
}

export default WalletBalanceContainer

const styles = StyleSheet.create({})