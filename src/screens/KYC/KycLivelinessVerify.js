import { Alert, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react';
import CustomButton from '../../component/CustomButton';
import Input from '../../component/Input'
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { setKyc, setKycLiveliImage } from '../../redux/reducers/kyc';
import * as ImagePicker from "react-native-image-picker";
import { Image } from 'react-native';
import { Platform } from 'react-native';
import { BASE_URL } from '../../config';
import { Routes } from '../../navigation/Routes';
import axios from 'axios';
const { width, height } = Dimensions.get('window');
const cardWidth = width - 24;
import { Camera, useCameraDevice, useCameraDevices } from 'react-native-vision-camera';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import MatIcon from 'react-native-vector-icons/MaterialIcons';

const KycLivelinessVerify = ({ route }) => {
    const camera = useRef(null);
    const device = useCameraDevice('front');

    const { backFile, frontFile } = route.params;
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [imgFile, setImgFile] = useState('');
    const { kycData, kycBackImage, kycFrontImage, kycLiveliImage } = useSelector(state => state.Kyc);
    const [showCamera, setShowCamera] = useState(true);
    const [imageSource, setImageSource] = useState('');
    const [imageFile, setImageFile] = useState('');

    useEffect(() => {
        console.log('kycData', kycData);
    }, []);

    useEffect(() => {
        async function getPermission() {
            const newCameraPermission = await Camera.requestCameraPermission();
            console.log(newCameraPermission);
        }
        getPermission();
    }, []);


    launchCamera = () => {
        let options = {
            storageOptions: {
                skipBackup: true,
                path: 'images',
                cameraType: 'front'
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
                console.log(response.assets[0].uri);
                const source = { uri: response.assets[0].uri };
                const imgfile = response.assets[0];
                setImgFile(source);
                console.log('response', JSON.stringify(response));
                dispatch(
                    setKycLiveliImage({ data: { name: imgfile.fileName, type: imgfile.type, uri: Platform.OS === 'ios' ? imgfile.uri.replace('file://', '') : imgfile.uri, } })
                );
            }
        });

    }



    const submitContinue = () => {
        Alert.alert(
            'Confirmation',
            'Are you want to submit finally ?',
            [
                { text: 'NO', onPress: () => { } },
                { text: 'YES', onPress: () => submitForm() },
            ]
        );
    }

    const submitForm = async () => {

        const fFile = { name: frontFile.file.fileName, type: frontFile.file.type, uri: Platform.OS === 'ios' ? frontFile.file.uri.replace('file://', '') : frontFile.file.uri, };

        const bFile = { name: backFile.file.fileName, type: backFile.file.type, uri: Platform.OS === 'ios' ? backFile.file.uri.replace('file://', '') : backFile.file.uri, };

        const data = new FormData();

        data.append('frontimage', fFile);
        data.append('backimage', bFile);
        data.append('selfieimage', kycLiveliImage);

        console.log(fFile);
        console.log(bFile);


        Object.keys(kycData).forEach((key) => {
            data.append(key, kycData[key]);
        });

        try {
            // const res = await fetch(`${BASE_URL}/user_signup`, {
            //     method: 'POST',
            //     body: data,
            //     headers: {
            //         "Content-Type": "multipart/form-data",
            //       },
            // });


            // const result = await res.json();
            // console.log(res);
            // if (result.status == 'Success') {
            //     SimpleToast.show(result.message);
            //     navigation.navigate(Routes.LOGIN_SCREEN);
            // } else {
            //     SimpleToast.show(result.message);
            //     navigation.navigate(Routes.LOGIN_SCREEN);
            // }

            var config = {
                method: 'POST',
                data: data,
                url: `${BASE_URL}/user_signup`,
                headers: { 'Content-Type': 'multipart/form-data' },
            };

            await axios(config)
                .then(function (response) {
                    const data = response.data;
                    console.log(data);
                })


        } catch (error) {
            console.log(error);
        }

    }

    const capturePhoto = async () => {
        if (camera.current !== null) {
            const photo = await camera.current.takePhoto({});
            const sfile = await fetch(`file://${photo.path}`);
            const data = await sfile.blob();
            console.log(data);
            setImageSource(photo.path);
            setShowCamera(false);
            console.log(photo);

            const sffile = { data: { name: data._data.name, type: data._data.type,  uri: Platform.OS === 'ios' ? photo.path : `file://${photo.path}` } };
            setImageFile(sffile);

        }
    };

    if (device == null) {
        return <Text>Camera not available</Text>;
    }


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <ScrollView >
                <View style={{ marginVertical: 40, marginHorizontal: 25 }}>
                    <Text style={{ color: '#FFFFFF', fontSize: 24, fontWeight: '700' }}>Livliness Verification</Text>
                    <View style={{ flexDirection: 'row', marginTop: 5 }}>
                        <Text style={{ color: '#8C8C8C', fontSize: 14 }}>Please click a selfie of yourself </Text>
                    </View>
                </View>


                <View style={{ width: width - 50, height: height * 0.6, borderColor: '#FFFFFF', borderWidth: 2, alignSelf: 'center', borderRadius: 10 }}>
                    {/* {imgFile && <Image source={imgFile} resizeMode='cover' borderRadius={10} width={width - 55} height={(height * 0.6) - 5} />} */}

                    <Camera
                        ref={camera}
                        style={{ width: width - 55, height: (height * 0.6) - 5, borderRadius: 30 }}
                        device={device}
                        isActive={showCamera}
                        photo={true}
                    />
                </View>

                {imgFile ?
                    // <CustomButton btnTxt='Submit' extraBtnStyle={{ marginHorizontal: 15, marginTop: 20 }} loading={loading} onPress={() => submitContinue()} />
                    <CustomButton btnTxt='Submit' extraBtnStyle={{ marginHorizontal: 15, marginTop: 20 }} loading={loading} onPress={() => navigation.navigate(Routes.CONNECT_WALLET)} />
                    :
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 25 }}>
                        <TouchableOpacity onPress={() => setShowCamera(true)}>
                            <Icon name={'camera-retake-outline'} color={'#FFF'} size={50} />
                        </TouchableOpacity>


                        <TouchableOpacity onPress={() => capturePhoto()}>
                            <View style={{ width: 100, height: 100, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 50, alignSelf: 'center', marginTop: 20 }}>
                                <View style={{ width: 70, height: 70, backgroundColor: '#DBDBDB', borderRadius: 50 }} />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => navigation.navigate(Routes.CONNECT_WALLET, {frontImage: frontFile, backImage: backFile, selfieImage: imageFile})}>
                            <MatIcon name={'navigate-next'} color={'#FFF'} size={50} />
                        </TouchableOpacity>
                    </View>
                }





            </ScrollView>



        </SafeAreaView>
    )
}

export default KycLivelinessVerify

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