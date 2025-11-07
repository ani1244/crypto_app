import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../component/Header'
import { useNavigation } from '@react-navigation/native'
import { Image } from 'react-native';
import { getUserData } from './../services/Auth';

import ProfileOptions from '../component/ProfileOptions'
import { Routes } from '../navigation/Routes'

const ProfileScreen = () => {
    const navigation = useNavigation();
    const [username, setUserName] = useState('');
    const [useremail, setUserEmail] = useState('');

    useEffect(()=>{
        fetchUserData();
    },[]);

    const fetchUserData = async () => {
        const usrdata = await getUserData();

        if (usrdata.status == "Success") {
            const udata = usrdata?.data;
            console.log(udata);
            setUserName(udata.fullname);
            setUserEmail(udata.email);
        }
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <Header title={'Profile'} />
            <ScrollView>
                <View style={{ width: '100%', height: 88, justifyContent: 'center', alignItems: 'center', marginTop: 25 }}>
                    <Image source={require('./../../assets/Image/prf.png')} style={{ width: 88, height: 88, borderRadius: 50 }} />
                </View>

                <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center', marginTop: 25 }}>
                    <Text style={{ color: '#FFFFFF', fontSize: 20, fontWeight: '500' }}>{username}</Text>
                    <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>{useremail}</Text>
                </View>

                <View style={{ marginHorizontal: 25, justifyContent: 'center', marginTop: 25 }}>
                    <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '700' }}>Account Information</Text>
                    <Text style={{ color: '#8C8C8C', fontSize: 14, fontWeight: '500' }}>Find all the profile related information.</Text>
                </View>

                <ProfileOptions title='History' onPress={() => navigation.navigate(Routes.HISTORY_SCREEN)} />
                <ProfileOptions title='Wallet' onPress={() => navigation.navigate(Routes.WALLET_SCREEN)} />
                <ProfileOptions title='Transaction' onPress={() => navigation.navigate(Routes.TRANSAC_SCREEN)} />

                <View style={{ marginHorizontal: 25, justifyContent: 'center', marginTop: 25 }}>
                    <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '700' }}>App Settings</Text>
                    <Text style={{ color: '#8C8C8C', fontSize: 14, fontWeight: '500' }}>Find all the settings here.</Text>
                </View>

                <ProfileOptions title='Notifications' onPress={() => navigation.navigate(Routes.NOTI_SCREEN)} />
                <ProfileOptions title='Settings' onPress={() => { }} />
                <ProfileOptions title='Help & Support' onPress={() => { }} />


                <Text style={{ marginVertical: 30, marginHorizontal: 25, color: '#8F98A1' }}>
                    Lorem ipsum dolor sit amet consectetur. Enim purus consectetur euismod nisl urna ut aliquet Tincidunt leo posuere aliquam fringilla urna. Massa maecenas faucibus dolor amet. .Lorem ipsum dolor sit amet consectetur. Enim purus consectetur euismod nisl urna ut aliquet.
                </Text>
            </ScrollView>
        </SafeAreaView>
    )
}

export default ProfileScreen

const styles = StyleSheet.create({

})