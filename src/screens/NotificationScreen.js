import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../component/Header'
import { Image } from 'react-native'
import { useNavigation } from '@react-navigation/native'
const { width, height } = Dimensions.get('window');

const NotificationScreen = () => {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <Header title={'Notification'} iconStat={true} onBackPress={() => navigation.goBack()} />

            <View style={{marginHorizontal: 25}}>
                <View style={{ width: width-50, alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, alignItems: 'center', paddingVertical: 15 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <View style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(36, 107, 253, 0.08)', width: 60, height: 60, borderRadius: 100 }}>
                            <Image source={require('./../../assets/Image/tick.png')} width={16} height={22} />
                        </View>
                        <View style={{ marginLeft: 10 }}>
                            <Text style={{ fontSize: 16, fontWeight: '500', color: '#FFFFFF' }}>Security Updates!</Text>
                            <Text style={{ fontSize: 14, fontWeight: '500', color: '#E0E0E0', marginTop: 5 }}>Today | 09:24 AM</Text>
                        </View>
                    </View>


                    <Image source={require('./../../assets/Image/new.png')} width={16} height={22} />


                </View>
                <Text style={{fontSize: 12, fontWeight: '400', color: '#FAFAFA', paddingHorizontal:20}}>Now Coino has a Two-Factor Authentication. Try it now to make your account more secure.</Text>

            </View>

        </SafeAreaView>
    )
}

export default NotificationScreen

const styles = StyleSheet.create({})