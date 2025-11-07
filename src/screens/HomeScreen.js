import { Dimensions, ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { TouchableOpacity } from 'react-native-gesture-handler';
import CustomButton from '../component/CustomButton';
import { updateUser } from '../services/Auth';
import { useDispatch, useSelector } from 'react-redux';
import { removeUser } from '../redux/reducers/user';
import HomeHeader from '../component/HomeHeader';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'react-native';
import HoldingsItem from '../component/HoldingsItem';
import ListHeader from '../component/ListHeader';
import { fontFamily } from '../theme/typography';
import LinearGradient from 'react-native-linear-gradient';
import { FlatList } from 'react-native';
import HorizontalList from '../component/HorizontalList';
const { width, height } = Dimensions.get('window');
import { getData, getWallet } from './../services/Auth';
import { Routes } from '../navigation/Routes';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import CurrentBalance from '../component/CurrentBalance';
import { setWallet } from '../redux/reducers/wallet';
import SimpleToast from 'react-native-simple-toast';
import WalletBalanceContainer from '../component/WalletBalanceContainer';
import { Pressable } from 'react-native';
import { W3mButton, useWeb3Modal } from '@web3modal/wagmi-react-native';
import { useAccount, useContractRead } from 'wagmi';
import { getUserData } from './../services/Auth';

import '@walletconnect/react-native-compat'
import { WagmiConfig } from 'wagmi'
import { mainnet, polygon, arbitrum } from 'viem/chains'
import { createWeb3Modal, defaultWagmiConfig, Web3Modal } from '@web3modal/wagmi-react-native'
import axios from 'axios';
import { capitalizeFirstLetter } from '../utils/helpers/helper';

const projectId = '9e17050625a6537795496cfb6eb657ff'

// 2. Create config
const metadata = {
    name: 'Web3Modal RN',
    description: 'Web3Modal RN Example',
    url: 'https://web3modal.com',
    icons: ['https://avatars.githubusercontent.com/u/37784886'],
    redirect: {
        native: 'YOUR_APP_SCHEME://',
        universal: 'YOUR_APP_UNIVERSAL_LINK.com'
    }
}

const chains = [mainnet, polygon, arbitrum]



const wagmiConfig = defaultWagmiConfig({ chains, projectId, metadata})

// 3. Create modal
createWeb3Modal({
    projectId,
    chains,
    wagmiConfig,
    enableAnalytics: true // Optional - defaults to your Cloud configuration
})

const HomeScreen = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const isFocused = useIsFocused();
    const { balance } = useSelector(state => state.Wallet);
    const { userData } = useSelector(state => state.User);
    console.log(userData);
    const [logoutLoading, setLogoutLoding] = useState(false);
    const [username, setUserName] = useState('');
    const [walletBalance, setWalletBalance] = useState(0);
    const [holdingData, setHoldingData] = useState([
        {
            id: 'ETH',
            name: 'Ethereum',
            price: '503.12',
            subprice: '50 ETH'
        },
        {
            id: 'BTC',
            name: 'BitCoin',
            price: '26927',
            subprice: '2.05 BTC'
        },
        {
            id: 'LTC',
            name: 'LiteCoin',
            price: '6927',
            subprice: '2.05 LTC'
        },
        {
            id: 'XRP',
            name: 'Ripple',
            price: '6927',
            subprice: '2.05 LTC'
        },

    ]);
    const [topGainerData, setTopGainerData] = useState([]);
    const [topLoosersData, setTopLoosersData] = useState([]);
    const [cryptoNews, setCryptoNews] = useState([
        {
            id: 1,
            title: 'Lorem ipsum doler sit amet ',
            image: require('../../assets/Image/news1.png')
        },
        {
            id: 2,
            title: 'Lorem ipsum doler sit amet ',
            image: require('../../assets/Image/news2.png')
        },
        {
            id: 3,
            title: 'Lorem ipsum doler sit amet ',
            image: require('../../assets/Image/news2.png')
        },
    ]);
    const [walletConnect, setWalletConnect] = useState(false);


    const { open } = useWeb3Modal();
   



    useEffect(() => {
        fetchWallet();

    }, [isFocused]);

    useEffect(() => {
        fetchUserData();
        getDataTopGainer();
        getDataTopLooser();
    }, []);

    const fetchWallet = async () => {
        try {
            const result = await getWallet();
            console.log(result);
            if (result) {
                // setLoading(false);
                if (result.status === 'Success') {
                    setWalletBalance(result.data.amount);
                    dispatch(
                        setWallet({ balance: result.data.amount }),
                    );
                } else {
                    SimpleToast.show(result?.message, SimpleToast.LONG);
                }
            }
        } catch (error) {
            // setLoading(false);
        }
    }

    // const getData = async () => {

    //     try {
    //         const res = await fetch(`https://api.exchange.coinbase.com/currencies`, {
    //             method: 'GET',
    //         });

    //         const result = await res.json();
    //         console.log(result);
    //         if (result.status == 'Success') {
    //             SimpleToast.show(result.message);
    //         } else {
    //             SimpleToast.show(result.message);
    //         }


    //     } catch (error) {
    //         console.log(error);
    //     }

    // }
    const fetchUserData = async () => {
        const usrdata = await getUserData();

        if (usrdata.status == "Success") {
            const udata = usrdata?.data;
            console.log(udata);
            setUserName(udata.fullname);
        }
    }

    const getDataTopGainer = async () => {

        const options = {
            method: 'GET',
            url: 'https://coinranking1.p.rapidapi.com/coins',
            params: {
                referenceCurrencyUuid: 'yhjMzLPhuIDl',
                timePeriod: '24h',
                'tiers[0]': '1',
                orderBy: 'change',
                orderDirection: 'desc',
                limit: 20,
                offset: 0
            },
            headers: {
                'X-RapidAPI-Key': '2f25d50709msh37c8c72f48c7421p1b39a6jsn47eefaa9993f',
                'X-RapidAPI-Host': 'coinranking1.p.rapidapi.com'
            }
        };

        console.log(options);
        try {
            const response = await axios.request(options);
            const result = response.data;
            if (result.status == 'success') {
                setTopGainerData(result.data?.coins);
                // console.log(result.data?.coins);
                // setTotal(result.data?.stats.total);
            }


        } catch (error) {
            console.error(error);
        }
    }
    const getDataTopLooser = async () => {
       
        const options = {
            method: 'GET',
            url: 'https://coinranking1.p.rapidapi.com/coins',
            params: {
                referenceCurrencyUuid: 'yhjMzLPhuIDl',
                timePeriod: '24h',
                'tiers[0]': '1',
                orderBy: 'change',
                orderDirection: 'asc',
                limit: 20,
                offset: 0
            },
            headers: {
                'X-RapidAPI-Key': '2f25d50709msh37c8c72f48c7421p1b39a6jsn47eefaa9993f',
                'X-RapidAPI-Host': 'coinranking1.p.rapidapi.com'
            }
        };

        try {
            const response = await axios.request(options);
            const result = response.data;
            if (result.status == 'success') {
                setTopLoosersData(result.data?.coins);
                // console.log(result.data?.coins);
                // setTotal(result.data?.stats.total);
                // setCoins(result.data?.coins);
            }


        } catch (error) {
            console.error(error);
        }
    }


    const logout = async () => {
        // try {
        //     setLogoutLoding(true);
        //     let result = await updateUser(userData?.email, { fcm_tokens: [] });
        //     if (result) {
        //         setLogoutLoding(false);
        //     }
        // } catch (error) {
        //     setLogoutLoding(false);
        // }
        dispatch(removeUser());
    };



    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <ScrollView>
                <ImageBackground source={require('../../assets/Image/home-bck.png')} style={{ flex: 0.5, marginTop: 20 }} resizeMode={'contain'}>



                    <HomeHeader onPress={() => logout()} />
                    <Text style={{ fontSize: 24, color: '#FFFFFF', marginHorizontal: 25, marginTop: 10 }}>Hello {capitalizeFirstLetter(username)}</Text>

                    {walletConnect
                        ?
                        <CurrentBalance label={'Current Value'} amnt={walletBalance} updownValue='10.2' />
                        :
                        <LinearGradient colors={['#FFFFFF', '#adacac']} start={{ x: 0, y: 1 }} end={{ x: 1, y: 1 }} style={styles.cValueContainer}>
                            {/* <CustomButton onPress={() => open({ view: 'Account' })} btnTxt='Add Wallet' extraBtnStyle={{ width: width * 0.4 }} /> */}
                         
                            <WagmiConfig config={wagmiConfig}>
                                    <W3mButton
                                        connectStyle={styles.button}
                                        accountStyle={styles.button}
                                        label="Add Wallet"
                                        loadingLabel="Connecting..."
                                        balance="show"
                                    />
                                    <Web3Modal />
                            </WagmiConfig>
                        </LinearGradient>
                    }

                    {/* <View style={styles.cValueContainer}>

                    </View> */}
                    <View style={styles.bottomContainer}>
                        <TouchableOpacity onPress={() => navigation.navigate(Routes.ADD_MONEY_SCREEN)}>
                            <View style={{ width: (width - 70) / 2, justifyContent: 'center', alignItems: 'center', borderRadius: 20, backgroundColor: '#6552FE', paddingVertical: 12 }}>
                                <Text style={{ fontSize: 16, fontWeight: '400', color: '#FFFFFF' }}>Deposit</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => navigation.navigate(Routes.WITHDRAW_MONEY)}>
                            <View style={{ width: (width - 70) / 2, justifyContent: 'center', alignItems: 'center', borderRadius: 20, borderColor: '#FFFFFF', borderWidth: 2, paddingVertical: 10 }}>
                                <Text style={{ fontSize: 16, fontWeight: '400', color: '#FFFFFF' }}>Withdraw</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </ImageBackground>
                <ListHeader title={'Holdings'} seeallStat={true} />

                {holdingData.map((item, index) =>
                    <HoldingsItem item={item} key={index} />
                )}

                <WalletBalanceContainer balance={balance} addMoneyStat={true} />


                <ListHeader title={'Top Gainers'} />

                <FlatList
                    horizontal
                    data={topGainerData}
                    keyExtractor={(_, index) => index.toString()}
                    style={{ marginHorizontal: 25, marginVertical: 10 }}
                    renderItem={({ item, index }) => {
                        return (
                            <HorizontalList item={item} />
                        );
                    }}
                />

                <ListHeader title={'Top Loosers'} />

                <FlatList
                    horizontal
                    data={topLoosersData}
                    keyExtractor={(_, index) => index.toString()}
                    style={{ marginHorizontal: 25, marginVertical: 10 }}
                    renderItem={({ item, index }) => {
                        return (
                            <HorizontalList item={item} />
                        );
                    }}
                />

                <ListHeader title={'Crypto News'} />

                <FlatList
                    horizontal
                    data={cryptoNews}
                    keyExtractor={(_, index) => index.toString()}
                    style={{ marginHorizontal: 25, marginVertical: 10 }}
                    renderItem={({ item, index }) => {
                        return (
                            // <View style={{ height: 188, width: 155, marginRight: 10, borderRadius: 10}}>
                            <ImageBackground key={index} source={item.image} resizeMode='contain' style={{ height: 188, width: 155, marginRight: 10 }} imageStyle={{ borderRadius: 10 }} >
                                <View style={{ position: 'absolute', bottom: 10, marginHorizontal: 10 }}>
                                    <Text style={{ color: '#FFFFFF', alignSelf: 'flex-end', fontSize: 12 }}>{item.title}</Text>
                                </View>
                            </ImageBackground>
                            // </View>

                        );
                    }}
                />

                <Text style={{ color: '#8F98A1', marginHorizontal: 25, marginVertical: 30 }}>Lorem ipsum dolor sit amet consectetur. Enim purus consectetur euismod nisl urna ut aliquet Tincidunt leo <Text style={{ color: '#2261F6' }}>posuere</Text> aliquam fringilla urna. Massa maecenas faucibus dolor amet. .Lorem ipsum dolor sit amet <Text style={{ color: '#2261F6' }}>posuere</Text>. Enim purus consectetur <Text style={{ color: '#2261F6' }}>posuere</Text> nisl urna ut aliquet.</Text>

                {/* <CustomButton btnTxt={'Connect'} onPress={() => navigation.navigate(Routes.TEST_SCREEN)} extraBtnStyle={{marginHorizontal: 25}}/> */}



            </ScrollView>


        </SafeAreaView>


    )
}

export default HomeScreen;

const styles = StyleSheet.create({
    bottomContainer: { width: width - 50, alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, },
    cValueContainer: { width: width - 50, height: 100, alignSelf: 'center', backgroundColor: '#FFFFFF', borderRadius: 10, marginTop: 10, padding: 15 }

})