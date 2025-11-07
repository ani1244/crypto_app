import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../component/Header';
import HorizontalList from '../component/HorizontalList';
import axios from 'axios';
const { width, height } = Dimensions.get('window');
import SimpleToast from 'react-native-simple-toast';
import { FlatList } from 'react-native';
import { SvgUri } from 'react-native-svg';
import { getExactUrl, getFileTypeFromURL, truncate } from '../utils/helpers/helper';
import { Routes } from '../navigation/Routes';
import { useNavigation } from '@react-navigation/native';
import { LineChart, Grid } from 'react-native-svg-charts'
import Loader from '../component/ui/Loader/Index';
import { useSelector } from 'react-redux';
import { CURRNCY_SYB } from '../utils/strings';

const MarketScreen = () => {
    const [selectType, setSelectType] = useState('All');
    const [orderby, setOrderby] = useState('marketCap');
    const [orderDir, setOrderDir] = useState('desc');
    const [loading, setLoading] = useState(false);
    const [footerLoading, setFooterLoading] = useState(false);
    const [limit, setLimit] = useState(50);
    const [skip, setSkip] = useState(0);
    const [total, setTotal] = useState(0);
    const [marketType, setMarketType] = useState(['All', 'Top gainers', 'Top loosers', '24h', 'Top 50', 'Market cap']);
    const [coins, setCoins] = useState([]);
    const navigation = useNavigation();
    const { exchangeRateInr } = useSelector(state => state.Wallet);


    useEffect(() => {
        getData();
    }, [selectType]);

    const getData = async () => {
        setLoading(true);
        console.log(orderby);
        console.log(orderDir);
        const options = {
            method: 'GET',
            url: 'https://coinranking1.p.rapidapi.com/coins',
            params: {
                referenceCurrencyUuid: 'yhjMzLPhuIDl',
                timePeriod: '24h',
                'tiers[0]': '1',
                orderBy: orderby,
                orderDirection: orderDir,
                limit: limit,
                offset: skip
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
            setLoading(false);
            if (result.status == 'success') {
                // console.log(result.data?.coins);
                setTotal(result.data?.stats.total);
                setCoins(prevState => [...prevState, ...result.data?.coins]);
                setSkip(prev => prev + 1);
                setFooterLoading(false);
            }


        } catch (error) {
            console.error(error);
        }
    }

    const arrStrToNum = (arr) => {
        let result = arr.map(i => Number(i));
        return result;
    }

    // const Gradient = () => (
    //     <Defs key={'gradient'}>
    //         <LinearGradient id={'gradient'} x1={'0'} y={'0%'} x2={'100%'} y2={'0%'}>
    //             <Stop offset={'0%'} stopColor={'rgb(134, 65, 244)'} />
    //             <Stop offset={'100%'} stopColor={'rgb(66, 194, 244)'} />
    //         </LinearGradient>
    //     </Defs>
    // );


    const changePress = (item) => {
        setSelectType(item);
        setSkip(0);
        setCoins([]);

        if (item == 'Top gainers') {
            setOrderby('change');
            setOrderDir('desc');
        } else if (item == 'Top loosers') {
            setOrderby('change');
            setOrderDir('asc');
        } else {
            setOrderby('marketCap');
            setOrderDir('desc');
        }
    }


    const listFooter = () => {
        return (
            <>
                {coins.length == 0 && !loading ? (
                    //   <NorecordCard />
                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ fontSize: 15, fontWeight: '500', color: '#FFFFFF' }}>No More Record Found.</Text>
                    </View>
                ) : (
                    <View style={{ width: width, height: 70 }}>
                        {footerLoading ? <Loader /> : null}
                    </View>
                )}
            </>
        );
    };

    const handleLoadMore = () => {
        if (total > (skip * limit)) {
            // if (!refreshing) {
            setFooterLoading(true);
            getData();
            // }
        }
    };

    const changeRate = (amnt) => {
       
        const nAmnt = amnt * exchangeRateInr;
        return nAmnt; // 
    }


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <Header title={'Market'} img={require('../../assets/Image/search.png')} />
            <View style={{ height: height * 0.1 }} >
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={{ marginHorizontal: 15, marginTop: 20 }}
                >
                    {marketType.map((item, index) => {
                        return (
                            <TouchableOpacity key={index} onPress={() => changePress(item)}>
                                <View style={{ height: 38, paddingHorizontal: 15, justifyContent: 'center', alignItems: 'center', backgroundColor: selectType == item ? 'rgba(157, 108, 255, 0.22)' : '#1F1F1F', borderWidth: 1, borderColor: selectType == item ? '#9D6CFF' : '#141414', marginRight: 5, borderRadius: 30 }}>
                                    <Text style={{ color: selectType == item ? '#9D6CFF' : '#FFF' }}>{item}</Text>
                                </View>
                            </TouchableOpacity>

                        )
                    })
                    }
                </ScrollView>
            </View>


            <View style={{ width: width - 25, flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 25, alignSelf: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                    <Text style={{ color: '#AFAFAF', textDecorationLine: 'underline' }}>All coins</Text>
                    <Image source={require('../../assets/Image/up-down.png')} />
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                    <Text style={{ color: '#AFAFAF', textDecorationLine: 'underline' }}>Price (INR)</Text>
                    <Image source={require('../../assets/Image/up-down.png')} />
                </View>
            </View>



            <FlatList
                data={coins}
                keyExtractor={(_, index) => index.toString()}
                style={{ marginHorizontal: 25, marginVertical: 10 }}
                ListFooterComponent={listFooter}
                onEndReached={handleLoadMore}
                renderItem={({ item, index }) => {
                    return (
                        <TouchableOpacity onPress={() => navigation.navigate(Routes.DETAILS_SCREEN, { uuid: item.uuid })}>
                            <View style={{ width: width - 50, alignSelf: 'center', flexDirection: 'row', marginTop: 20, alignItems: 'center', borderBottomWidth: 0.6, borderBottomColor: '#1F1F1F' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: (width - 50) * 0.4 }}>
                                    <View style={{ width: 45, height: 45, borderRadius: 6, alignItems: 'center', justifyContent: 'center' }}>
                                        {/* <Image source={require('../../assets/Image/bnb.png')} style={{ width: 32, height: 32 }} resizeMode='cover' /> */}
                                        {getFileTypeFromURL(item.iconUrl) == 'png' &&

                                            <Image source={{ uri: item.iconUrl }} style={{ width: 32, height: 32, borderRadius: 50 }} resizeMode='contain' />
                                            //   :
                                            //   item.iconUrl != '' &&
                                            //   <SvgUri
                                            //     width="32"
                                            //     height="32"
                                            //     uri={getExactUrl(item.iconUrl)}
                                            // />
                                        }

                                        {/* <Text style={{color:'#FFF', fontSize: 18}}>{getFileTypeFromURL(item.iconUrl) === 'svg' ? 'True' : 'False'}</Text> */}
                                    </View>
                                    <View style={{ marginLeft: 10 }}>
                                        <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>{item.symbol}</Text>
                                        <Text style={{ fontSize: 12, fontWeight: '400', color: '#AFAFAF' }}>{truncate(item.name, 7)}</Text>
                                    </View>
                                </View>

                                {/* <Image source={require('./../../assets/Image/graph.png')} width={68} height={33} /> */}
                                <View style={{ width: (width - 50) * 0.3 }}>
                                    {item.sparkline.length > 0 && <LineChart
                                        style={{ width: 70, height: 33 }}
                                        data={arrStrToNum(item.sparkline)}
                                        svg={{ stroke: 'rgba(219, 36, 56, 1)', strokeWidth: 2 }}
                                        contentInset={{ top: 20, bottom: 20 }}
                                    >
                                        <Grid />
                                    </LineChart>}
                                </View>


                                <View style={{ width: (width - 50) * 0.3 }}>
                                    <Text style={{ fontSize: 14, fontWeight: '700', color: '#FFFFFF', textAlign: 'right' }}>{ selectType == 'Market cap' ? item.marketCap : CURRNCY_SYB+changeRate(parseFloat(item.price)).toFixed(2)}</Text>
                                    <Text style={{ fontSize: 10, fontWeight: '400', color: (parseFloat(item.change) < 0) ? '#B71938' : '#44AC21', textAlign: 'right' }}>{(parseFloat(item.change) < 0) ? item.change : '+' + item.change}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    );
                }}
            />


        </SafeAreaView>
    )
}

export default MarketScreen

const styles = StyleSheet.create({})