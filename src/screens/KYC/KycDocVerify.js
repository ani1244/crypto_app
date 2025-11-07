import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react';
import CustomButton from '../../component/CustomButton';
import Input from '../../component/Input'
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DropdownInput from '../../component/DropdownInput';
// import { fontFamily } from '../../theme/typography';
import { countryList } from '../../config/data';
import { Routes } from '../../navigation/Routes';
import { Image } from 'react-native';
import TextRadioOption from '../../component/TextRadioOption';
import { useDispatch, useSelector } from 'react-redux';
import { setKyc } from '../../redux/reducers/kyc';
import SimpleToast from 'react-native-simple-toast';
const { width } = Dimensions.get('window');
const cardWidth = width - 24;


const KycDocVerify = () => {
    const dispatch = useDispatch();
    const [country, setCountry] = useState('IN');
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const { kycData, userCountry } = useSelector(state => state.Kyc);
    const [docTypes, setDocTypes] = useState([
        {
            id: 1,
            type: 'aadhaar',
            label: 'Verify with Aadhaar OTP',
            imgStat: true,
            selectStat: false,
            imgSrc: require('../../../assets/Image/aadhar_logo.png'),
            extraStyle: {}
        },
        {
            id: 2,
            type: 'passport',
            label: 'Passport',
            imgStat: false,
            selectStat: false,
            imgSrc: '',
            extraStyle: { paddingVertical: 20 }
        },
        {
            id: 3,
            type: 'driverlincens',
            label: 'Driving License',
            imgStat: false,
            selectStat: false,
            imgSrc: '',
            extraStyle: { paddingVertical: 20 }
        },
        {
            id: 4,
            type: 'aadhaar',
            label: 'Aadhaar card',
            imgStat: false,
            selectStat: false,
            imgSrc: '',
            extraStyle: { paddingVertical: 20 }
        }
    ]);


    useEffect(() => {
        console.log('kycData', kycData);
        setCountry(userCountry.countryvalue);
        console.log(userCountry);
    }, []);

    const changeDocType = (did) => {
        const ndocType = docTypes.map((item) => {
            if (item.id == did) {
                item.selectStat = true;
            } else {
                item.selectStat = false;
            }
            return item;
        });
        setDocTypes(ndocType);
    }

    const submitContinue = () => {
        const selectDocType = docTypes.filter((item) => item.selectStat == true);
        if (selectDocType.length > 0) {

            dispatch(
                setKyc({ data: {documentupload : selectDocType[0].label, ...kycData} }),
            );
            navigation.navigate(Routes.KYC_DOC_UPLOAD, { 'imagefile': "" });

        } else {
            SimpleToast.show('Please select any doc type');
        }
    }


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <ScrollView >
                <View style={{ marginVertical: 40, marginHorizontal: 25 }}>
                    <Text style={{ color: '#FFFFFF', fontSize: 24, fontWeight: '700' }}>Document Verification</Text>
                    <View style={{ flexDirection: 'row', marginTop: 5 }}>
                        <Text style={{ color: '#8C8C8C', fontSize: 14 }}>Please select a way to complete document Verification</Text>
                    </View>

                </View>

                <View style={styles.card}>
                    <Text style={styles.text}>Document issuing country</Text>
                    <DropdownInput
                        value={country}
                        ontions={countryList}
                        onChange={value => {
                            console.log(value);
                            setCountry(value);
                        }}
                        placeholder={'Select Country'}
                        style={styles.dropDownStyle}

                    />
                </View>

                <View style={{ width: width - 50, marginVertical: 20, alignSelf: 'center' }}>
                    <Text style={{ color: '#FFFFFF' }}>Doucument Type</Text>

                    {docTypes.map((item, index) =>
                        <TouchableOpacity onPress={() => changeDocType(item.id)} key={index}>
                            <TextRadioOption label={item.label} imgStat={item.imgStat} imgSrc={item.imgSrc} selectStat={item.selectStat} extraStyle={item.extraStyle} />
                        </TouchableOpacity>
                    )}

                </View>


                <CustomButton btnTxt='Continue' extraBtnStyle={{ marginHorizontal: 15, marginTop: 5 }} loading={loading} onPress={() => submitContinue()} />





            </ScrollView>



        </SafeAreaView>
    )
}

export default KycDocVerify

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