import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../component/Header'
import { useNavigation } from '@react-navigation/native'
import { TextInput } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Routes } from '../navigation/Routes'
import LinearGradient from 'react-native-linear-gradient'
import { useSelector } from 'react-redux'
import WebView from 'react-native-webview'
const { width, height } = Dimensions.get('window');
import { getUserData } from './../services/Auth';
import axios from 'axios'
import { CURRNCY_SYB } from '../utils/strings'
import { TRANSAK_API } from '../config'
import DropdownInput from '../component/DropdownInput'
import SimpleToast from 'react-native-simple-toast';

const BuyScreen = ({ route }) => {
    const { symbol } = route.params;
    const navigation = useNavigation();
    const [moneyValue, setMoneyValue] = useState('0');
    const [submitStat, setSubmitStat] = useState(false);
    const [userdata, setUserData] = useState([]);
    
    const [currencydata, setCurrencydata] = useState({});
    const [encodeuserdata, setEncodeUserData] = useState('');
    const { balance } = useSelector(state => state.Wallet);
    const [networks, setNetworks] = useState();
    const networklist = [
        {
            name: 'Ethereum',
            value: 'ethereum'
        },
        {
            name: 'Polygon',
            value: 'polygon'
        },
        {
            name: 'Terra',
            value: 'terra'
        },
        {
            name: 'Mainnet',
            value: 'mainnet'
        }
    ];

    useEffect(() => {
        fetchUserData();
    }, []);

    useEffect(() => {
        getallCurrency();
    }, [symbol]);




    const getallCurrency = async () => {
        const options = {
            method: 'GET',
            url: 'https://api-stg.transak.com/api/v2/currencies/crypto-currencies',
            headers: { accept: 'application/json' }
        };

        axios
            .request(options)
            .then(function (response) {
                if (symbol) {
                    const curr_datas = response.data;
                    const currenc_data = curr_datas.response.filter((item) => item.symbol == symbol);
                    setCurrencydata(currenc_data[0]);

                    setNetworks(currenc_data[0]?.network?.name);
                }
            })
            .catch(function (error) {
                console.error(error);
            });
    }

    const fetchUserData = async () => {
        const usrdata = await getUserData();

        if (usrdata.status == "Success") {
            const udata = usrdata?.data;
            setUserData(udata);

            const usdata = encodeURIComponent(JSON.stringify({
                firstName: udata.fullname,
                lastName: '',
                email: udata.email,
                mobileNumber: udata.phonenumber,
                dob: udata.DOB,
                address: {
                    addressLine1: udata.address,
                    city: 'San Francisco',
                    state: 'CA',
                    postCode: udata.pincode,
                    countryCode: 'IN',
                },
            }));

            setEncodeUserData(usdata);
        }
    }


    const submit = () => {
        if (networks) {
            setSubmitStat(true);
        }else{
            SimpleToast.show('Please select a Network.');
        }
    }


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            {submitStat ?

                <WebView
                    source={{ uri: `https://global.transak.com/?apiKey=${TRANSAK_API}&cryptoCurrencyCode=${symbol}&network=${networks}&defaultCryptoAmount=${moneyValue}&fiatCurrency=INR&userData=${encodeuserdata}&walletAddress=0xe0E8cD13caa71f9550889211011AED28D1174254&productsAvailed=BUY&themeColor=000000&hideMenu=true` }}
                    enableApplePay
                    allowsInlineMediaPlayback
                />
                :
                <>

                    <Header title={`Buy ${symbol}`} iconStat={true} onBackPress={() => navigation.goBack()} />

                    <KeyboardAwareScrollView>
                        <View style={{ marginTop: 20, height: height * 0.3, justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={{ color: '#D0D5DD', fontSize: 12, fontWeight: '500' }}>Enter Amount in INR</Text>
                            {/* <Text style={{ color: '#FFFFFF', fontSize: 48, fontWeight: '600' }}>₹500</Text> */}
                            <TextInput
                                style={styles.input}
                                onChangeText={(txt) => setMoneyValue(txt)}
                                value={moneyValue}
                                placeholder={'Add Money'}
                                placeholderTextColor='#5A6071'
                                keyboardType='numeric'
                            />
                            <View style={{ flexDirection: 'row' }}>
                                {/* <Text style={{ color: '#FFF', fontSize: 20 }}>Network : </Text> */}
                                {/* <Text style={{ color: '#FFF', fontSize: 20 }}>{currencydata.network?.name}</Text> */}
                                <View style={{ width: width * 0.5 }}>
                                    <DropdownInput
                                        value={networks}
                                        ontions={networklist}
                                        onChange={value => {
                                            setNetworks(value);
                                        }}
                                        placeholder={'Select Network '}
                                        style={styles.dropDownStyle}
                                    />
                                </View>

                            </View>


                            <Text style={{ color: '#D0D5DD', fontSize: 12, fontWeight: '600', marginTop: 30 }}>Min ₹100 - Max ₹10,00000</Text>
                            <Text style={{ color: '#D0D5DD', fontSize: 12, fontWeight: '600', marginTop: 30 }}>Current Balance:  {CURRNCY_SYB}{balance}</Text>
                        </View>

                        <View style={{ marginHorizontal: 25, flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 }}>
                            <View style={styles.moneyContainer}>
                                <Text style={{ fontSize: 12, fontWeight: '600', color: '#9D6CFF' }}>0%</Text>
                            </View>
                            <View style={styles.moneyContainer}>
                                <Text style={{ fontSize: 12, fontWeight: '600', color: '#9D6CFF' }}>10%</Text>
                            </View>
                            <View style={styles.moneyContainer}>
                                <Text style={{ fontSize: 12, fontWeight: '600', color: '#9D6CFF' }}>25%</Text>
                            </View>
                            <View style={styles.moneyContainer}>
                                <Text style={{ fontSize: 12, fontWeight: '600', color: '#9D6CFF' }}>50%</Text>
                            </View>
                            <View style={styles.moneyContainer}>
                                <Text style={{ fontSize: 12, fontWeight: '600', color: '#9D6CFF' }}>75%</Text>
                            </View>
                            <View style={styles.moneyContainer}>
                                <Text style={{ fontSize: 12, fontWeight: '600', color: '#9D6CFF' }}>100%</Text>
                            </View>
                        </View>

                        {/* <TouchableOpacity onPress={() => navigation.navigate(Routes.CHOOSE_PAYMENT_METHOD, { amount: moneyValue })}> */}
                        <TouchableOpacity onPress={() => submit()}>
                            <LinearGradient colors={['#2366B5', '#9D6CFF']} style={{ marginHorizontal: 25, justifyContent: 'center', alignItems: 'center', borderRadius: 8, paddingVertical: 12, marginTop: 50 }}>
                                <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>Buy</Text>
                            </LinearGradient>
                        </TouchableOpacity>


                    </KeyboardAwareScrollView>
                </>
            }

        </SafeAreaView>


    )
}

export default BuyScreen

const styles = StyleSheet.create({
    input: { fontSize: 48, color: '#FFFFFF', textAlign: 'center' },
    moneyContainer: { width: (width - 120) / 5, height: 30, backgroundColor: '#1F1F1F', borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
})