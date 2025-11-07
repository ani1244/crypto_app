import { Dimensions, PermissionsAndroid, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react';
import CustomButton from '../../component/CustomButton';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { fontFamily } from '../../theme/typography';
import { Routes } from '../../navigation/Routes';
import { Image } from 'react-native';
import SimpleToast from 'react-native-simple-toast';
import { useDispatch, useSelector } from 'react-redux';
import { setKycBackImage, setKycFrontImage } from '../../redux/reducers/kyc';
const { width } = Dimensions.get('window');
const cardWidth = width - 24;


const KycDocUpload = ({ route }) => {
    const dispatch = useDispatch();
    const { imagefile } = route.params;
    console.log("imgfile", imagefile);

    const [country, setCountry] = useState('IN');
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [imgSide, setImageSide] = useState('');
    const [frontFile, setfrontFile] = useState('');
    const [backFile, setbackFile] = useState('');
    const [fFile, setfFile] = useState({});
    const [bFile, setbFile] = useState('');
    const { kycData } = useSelector(state => state.Kyc);

    useEffect(() => {
        requestCameraPermission();
        console.log(imgSide);
        if (imagefile) {
            if (imgSide == 'front') {
                setfrontFile({ uri: imagefile.file.uri });
                setfFile({ data: { name: imagefile.file.fileName, type: imagefile.file.type, uri: Platform.OS === 'ios' ? imagefile.file.uri.replace('file://', '') : imagefile.file.uri }});
                dispatch(
                    setKycFrontImage({ data: { name: imagefile.file.fileName, type: imagefile.file.type, uri: Platform.OS === 'ios' ? imagefile.file.uri.replace('file://', '') : imagefile.file.uri, } }),
                )
            } else {
                dispatch(
                    setKycBackImage({ data: { name: imagefile.file.fileName, type: imagefile.file.type, uri: Platform.OS === 'ios' ? imagefile.file.uri.replace('file://', '') : imagefile.file.uri, } }),
                )
                setbackFile({ uri: imagefile.file.uri });
                setbFile({ data: { name: imagefile.file.fileName, type: imagefile.file.type, uri: Platform.OS === 'ios' ? imagefile.file.uri.replace('file://', '') : imagefile.file.uri, } });
            }
        }
        console.log('kycData', kycData);
    }, [imagefile]);

    const requestCameraPermission = async () => {
        try {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
                {
                    title: "App Camera Permission",
                    message: "App needs access to your camera ",
                    buttonNeutral: "Ask Me Later",
                    buttonNegative: "Cancel",
                    buttonPositive: "OK"
                }
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                console.log("Camera permission given");
            } else {
                console.log("Camera permission denied");
            }
        } catch (err) {
            console.warn(err);
        }
    };

    const submitContinue = () => {
        if (frontFile && backFile) {
            navigation.navigate(Routes.KYC_LIVELINESS_VERIFY, {'frontFile': fFile, 'backFile': bFile});
        } else {
            SimpleToast.show("Please Choose Front and Back Image");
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

                <Text style={{ color: '#AFAFAF', fontSize: 14, marginHorizontal: 25 }}>Upload The front image of the document</Text>
                <TouchableOpacity onPress={() => { navigation.navigate(Routes.KYC_IMG_OPTION); setImageSide('front') }}>

                    <View style={{ width: width - 50, height: 160, backgroundColor: '#172433', borderRadius: 10, alignSelf: 'center', justifyContent: 'center', alignItems: 'center', marginTop: 10 }}>
                        {frontFile ?
                            <Image source={frontFile} resizeMode='stretch' borderRadius={10} width={width - 50} height={160} />
                            :
                            <>
                                <Image source={require('../../../assets/Image/camera.png')} width={24} height={23} />
                                <Text style={{ color: '#A7AEBF', fontSize: 13 }}>Upload front page</Text>
                            </>
                        }
                    </View>
                </TouchableOpacity>


                <Text style={{ color: '#AFAFAF', fontSize: 14, marginHorizontal: 25, marginTop: 20 }}>Upload The Back image of the document</Text>
                <TouchableOpacity onPress={() => { navigation.navigate(Routes.KYC_IMG_OPTION); setImageSide('back') }}>
                    <View style={{ width: width - 50, height: 160, backgroundColor: '#172433', borderRadius: 10, alignSelf: 'center', justifyContent: 'center', alignItems: 'center', marginTop: 10 }}>
                        {backFile ?
                            <Image source={backFile} resizeMode='stretch' borderRadius={10} width={width - 50} height={160} />
                            :
                            <>
                                <Image source={require('../../../assets/Image/camera.png')} width={24} height={23} />
                                <Text style={{ color: '#A7AEBF', fontSize: 13 }}>Upload back page</Text>
                            </>
                        }
                    </View>
                </TouchableOpacity>


                <View style={{ marginHorizontal: 25, marginTop: 10 }}>
                    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                        <Image source={require('../../../assets/Image/right.png')} width={13} height={10} />
                        <Text style={styles.pointTxt}>Goverment-issued</Text>
                    </View>

                    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                        <Image source={require('../../../assets/Image/right.png')} width={13} height={10} />
                        <Text style={styles.pointTxt}>Original full-size, unedited document</Text>
                    </View>

                    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                        <Image source={require('../../../assets/Image/right.png')} width={13} height={10} />
                        <Text style={styles.pointTxt}>Place documents against a single-coloured background</Text>
                    </View>
                </View>


                <CustomButton btnTxt='Continue' extraBtnStyle={{ marginHorizontal: 15, marginTop: 15 }} loading={loading} onPress={() => submitContinue()} />

            </ScrollView>



        </SafeAreaView>
    )
}

export default KycDocUpload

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
    pointTxt: {
        color: '#A7AEBF'
    }
})