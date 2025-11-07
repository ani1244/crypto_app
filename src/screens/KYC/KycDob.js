import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react';
import CustomButton from '../../component/CustomButton';
import Input from '../../component/Input'
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DropdownInput from '../../component/DropdownInput';
// import { fontFamily } from '../../theme/typography';
import { countryList } from '../../config/data';
import { Routes } from '../../navigation/Routes';
import { setKyc } from '../../redux/reducers/kyc';
import { useDispatch, useSelector } from 'react-redux';
import SimpleToast from 'react-native-simple-toast';
const { width } = Dimensions.get('window');
const cardWidth = width - 24;


const KycDob = () => {
    const dispatch = useDispatch();
    const [date, setDate] = useState('');
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const { kycData } = useSelector(state => state.Kyc);


    useEffect(() => {
        console.log('kycData', kycData);
    }, [])

    const submitContinue = () => {
        if(date && month && year){
            dispatch(
                setKyc({ data: {DOB : date+'/'+month+'/'+year, ...kycData} }),
            );
            navigation.navigate(Routes.KYC_HOME_ADDRESS)
        }else{
            SimpleToast.show("Please Enter Date, Month and Year");
        }        
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>

            <View style={{ marginVertical: 40, marginHorizontal: 25 }}>
                <Text style={{ color: '#FFFFFF', fontSize: 24, fontWeight: '700' }}>Date of Birth</Text>
                <View style={{ flexDirection: 'row', marginTop: 5 }}>
                    <Text style={{ color: '#8C8C8C', fontSize: 14 }}>This Should be same as per your government issued Identity documents</Text>
                </View>

            </View>

            <View style={{flexDirection: 'row',marginHorizontal: 25}}>
                <Input maxLength={2} label='Date of Birth' keyboardType='numeric' onchangeText={(txt) => setDate(txt)} value={date} placeholder={'DD'} extraStyle={{width: (width - 40) * 0.3, marginHorizontal: 5}}/>
                <Input maxLength={2} label='' keyboardType='numeric' onchangeText={(txt) => setMonth(txt)} value={month} placeholder={'MM'} extraStyle={{width: (width - 40) * 0.3, marginHorizontal: 5}}/>
                <Input maxLength={4} label='' keyboardType='numeric' onchangeText={(txt) => setYear(txt)} value={year} placeholder={'YYYY'} extraStyle={{width: (width - 40) * 0.3, marginHorizontal: 5}}/>
            </View>

            <CustomButton btnTxt='Continue' extraBtnStyle={{ marginHorizontal: 15, marginTop: 80 }} loading={loading} onPress={() => submitContinue()} />



        </SafeAreaView>
    )
}

export default KycDob;

const styles = StyleSheet.create({
    loginbtn: {
        marginHorizontal: 15,
        height: 55,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFF'
    },
    seperateBorder: { width: 126, borderBottomWidth: 2, borderBottomColor: '#4F4F4F' },
    btn2: {
        marginHorizontal: 50,
        backgroundColor: '#334155',
        flexDirection: 'row',
        gap: 8,
        height: 40,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10
    },
    text: {
        fontSize: 13,
        // fontFamily: fontFamily.bold,
        marginLeft: 12,
        marginBottom: 8,
        color: '#FFFFFF'
    },
    dropDownStyle: {
        borderColor: 'rgba(255,255,255,.1)',
        borderWidth: 0.5,
        marginHorizontal: 10,
        borderRadius: 10,
    },
    card: {
        backgroundColor: '#080A0C',
        paddingTop: 14,
        paddingBottom: 0,
        width: cardWidth,
        marginVertical: 12,
        borderRadius: 8,
        alignSelf: 'center',
        elevation: 2,
    },
})