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
import { useDispatch, useSelector } from 'react-redux';
import { setKyc } from '../../redux/reducers/kyc';
import SimpleToast from 'react-native-simple-toast';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
const { width } = Dimensions.get('window');
const cardWidth = width - 24;


const KycHomeAddress = () => {
    const dispatch = useDispatch();
    const [name, setName] = useState('');
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [resaddress, setResaddress] = useState('');
    const [pin, setPin] = useState('');
    const [city, setCity] = useState('');
    const [country, setCountry] = useState('');
    const { kycData } = useSelector(state => state.Kyc);

    useEffect(() => {
        console.log('kycData', kycData);
        setCountry(kycData.country);
    }, []);


    const submitContinue = () => {
        if (resaddress && pin && city && country) {
            dispatch(
                setKyc({ data: { address: resaddress, pincode: pin, ...kycData } }),
            );
            navigation.navigate(Routes.KYC_DOC_VERIFY);
        } else {
            SimpleToast.show("Please fillup all details");
        }
    }


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <KeyboardAwareScrollView>
                <View style={{ marginVertical: 40, marginHorizontal: 25 }}>
                    <Text style={{ color: '#FFFFFF', fontSize: 24, fontWeight: '700' }}>Home Address</Text>
                    <View style={{ flexDirection: 'row', marginTop: 5 }}>
                        <Text style={{ color: '#8C8C8C', fontSize: 14 }}>This Should be same as per your government issued Identity documents</Text>
                    </View>
                </View>

                <Input label='Residential Address' onchangeText={(txt) => setResaddress(txt)} value={resaddress} placeholder={'Enter your full address'} />
                <Input label='Pincode' keyboardType='numeric' onchangeText={(txt) => setPin(txt)} value={pin} placeholder={'Enter your address pin'} />
                <Input label='City' onchangeText={(txt) => setCity(txt)} value={city} placeholder={'Enter your address city'} />
                <Input label='Country' readOnly={true} onchangeText={(txt) => setCountry(txt)} value={kycData.country} placeholder={'Enter your Country'} />

                <CustomButton btnTxt='Continue' extraBtnStyle={{ marginHorizontal: 15, marginTop: 20 }} loading={loading} onPress={() => submitContinue()} />

            </KeyboardAwareScrollView>

        </SafeAreaView>
    )
}

export default KycHomeAddress;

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