import { Dimensions, PermissionsAndroid, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react';
import CustomButton from '../../component/CustomButton';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { fontFamily } from '../../theme/typography';
import { Routes } from '../../navigation/Routes';
import { Image } from 'react-native';
import * as ImagePicker from "react-native-image-picker";
const { width, height } = Dimensions.get('window');
const cardWidth = width - 24;

const KycChooseImgOption = () => {
    const [country, setCountry] = useState('IN');
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [imgFile, setImageFile] = useState({});

    useEffect(() => {
        requestCameraPermission();
    }, []);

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

    launchCamera = () => {
        let options = {
            storageOptions: {
                skipBackup: true,
                path: 'images',
            },
        };
        ImagePicker.launchCamera(options, (response) => {
            console.log('Response = ', response);

            if (response.didCancel) {
                console.log('User cancelled image picker by pressing back button');
            } else if (response.error) {
                console.log('ImagePicker Error: ', response.error);
            } else if (response.customButton) {
                console.log('User selected custom button: ', response.customButton);
                alert(response.customButton);
            } else {
                console.log(response.assets.uri);
                const source = { file: response.assets[0] };
                console.log('response', JSON.stringify(response));
                setImageFile({
                    filePath: response,
                    fileData: response.data,
                    fileUri: response.uri
                });

                navigation.navigate(Routes.KYC_DOC_UPLOAD, {'imagefile': source});
            }
        });

    }

    launchImageLibrary = () => {
        let options = {
            storageOptions: {
                skipBackup: true,
                path: 'images',
            },
        };
        ImagePicker.launchImageLibrary(options, (response) => {
            console.log('Response = ', response);

            if (response.didCancel) {
                console.log('User canceled image picker by pressing back button');
            } else if (response.error) {
                console.log('ImagePicker Error: ', response.error);
            } else if (response.customButton) {
                console.log('User selected custom button: ', response.customButton);
                alert(response.customButton);
            } else {
                console.log(response.uri);
                const source = { file: response.assets[0] };
                console.log('response', JSON.stringify(response));
                setImageFile({
                    filePath: response,
                    fileData: response.data,
                    fileUri: response.uri
                });

                navigation.navigate(Routes.KYC_DOC_UPLOAD, {'imagefile': source});
            }
        });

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

                <View style={{ width: width - 50, alignSelf: 'center', flexDirection: 'row', gap: 20 }}>
                    <TouchableOpacity onPress={() => launchCamera()}>
                        <View style={{ width: (width - 70) * 0.5, height: 180, backgroundColor: '#172433', borderRadius: 15, borderWidth: 2, borderColor: '#2C66BA', justifyContent: 'center', alignItems: 'center' }}>
                            <Image source={require('../../../assets/Image/cam-bold.png')} width={30} height={30} />
                            <Text style={{ fontSize: '600', fontSize: 16, color: '#FFFFFF', marginTop: 20 }}>Open Camera</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => launchImageLibrary()}>
                        <View style={{ width: (width - 70) * 0.5, height: 180, backgroundColor: '#172433', borderRadius: 15, justifyContent: 'center', alignItems: 'center' }}>
                            <Image source={require('../../../assets/Image/gallery.png')} width={30} height={30} />
                            <Text style={{ fontSize: '600', fontSize: 16, color: '#FFFFFF', marginTop: 20 }}>Select file</Text>
                        </View>
                    </TouchableOpacity>

                </View>

                <CustomButton btnTxt='Go Back' extraBtnStyle={{ marginTop: 80, marginHorizontal: 15 }} loading={loading} onPress={() => navigation.goBack()} />



            </ScrollView>

        </SafeAreaView>
    )
}

export default KycChooseImgOption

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