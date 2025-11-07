import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../component/Header';
import axios from 'axios';
import { Image } from 'react-native';
import { SvgUri } from 'react-native-svg';
import { ImageBackground } from 'react-native';
import { FlatList } from 'react-native';
import ListHeader from '../component/ListHeader';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../navigation/Routes';
const { width, height } = Dimensions.get('window');
import {
    LineChart,
    BarChart,
    PieChart,
    ProgressChart,
    ContributionGraph,
    StackedBarChart
} from "react-native-chart-kit";
import { useSelector } from 'react-redux';
import { CURRNCY_SYB } from '../utils/strings';
import { getFileTypeFromURL } from '../utils/helpers/helper';
import moment from 'moment';
import { ActivityIndicator } from 'react-native';

const DetailsScreen = ({ route }) => {
    const navigation = useNavigation();
    const { uuid } = route.params;
    console.log(uuid);
    const [coin, setCoin] = useState([]);
    const [graphloader, setGraphLoader] = useState(false);
    const [graphdata, setGraphData] = useState([]);
    const [period, setPeriod] = useState('24h');
    const [periods, setPeriods] = useState(['3h', '24h', '7d', '30d', '3m', '1y', '3y', '5y']);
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
    const [xdata, setXData] = useState([]);
    const { exchangeRateInr } = useSelector(state => state.Wallet);

    useEffect(() => {
        getDetailsData(uuid);
    }, [uuid]);

    useEffect(() => {
        getHistoricalData(uuid);

    }, [uuid, period]);


    const getDetailsData = async (uuid) => {

        const options = {
            method: 'GET',
            url: 'https://coinranking1.p.rapidapi.com/coin/' + uuid,
            params: {
                referenceCurrencyUuid: 'yhjMzLPhuIDl',
                timePeriod: '7d'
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
                console.log(result.data?.coin);
                setCoin(result.data?.coin);

            }


        } catch (error) {
            console.error(error);
        }
    }

    const getHistoricalData = async (uuid) => {
        setGraphLoader(true);
        const options = {
            method: 'GET',
            url: 'https://coinranking1.p.rapidapi.com/coin/' + uuid + '/history',
            params: {
                referenceCurrencyUuid: 'yhjMzLPhuIDl',
                timePeriod: period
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
                setGraphLoader(false);
                // console.log("His to",result.data);                                
                const gdata = result.data.history.map((item) => {
                    return item.price;
                });
                setGraphData(gdata);

                let divarr = [];
                let divnum = 6;
                if (period == '3h') {
                    divnum = 6;
                    divarr = chunkIntoN(result.data.history, divnum);
                } else if (period == '24h') {
                    divnum = 6;
                    divarr = chunkIntoN(result.data.history, divnum);
                } else if (period == '7d') {
                    divnum = 7;
                    divarr = chunkIntoN(result.data.history, divnum);
                } else if (period == '30d') {
                    divnum = 6;
                    divarr = chunkIntoN(result.data.history, divnum);
                } else if (period == '3m') {
                    divnum = 6;
                    divarr = chunkIntoN(result.data.history, divnum);
                } else if (period == '1y') {
                    divnum = 12;
                    divarr = chunkIntoN(result.data.history, divnum);
                } else if (period == '3y') {
                    divnum = 6;
                    divarr = chunkIntoN(result.data.history, divnum);
                } else {
                    divnum = 5;
                    divarr = chunkIntoN(result.data.history, divnum);
                }


                let xLabel = [];
                for (let index = 0; index < divnum; index++) {
                    console.log(moment(divarr[index][0].timestamp).format('ddd D'));

                    if (period == '3h') {
                        xLabel.push(moment.unix(divarr[index][0].timestamp).format('h a'));
                    } else if (period == '24h') {
                        xLabel.push(moment.unix(divarr[index][0].timestamp).format('h a'));
                    } else if (period == '7d') {
                        xLabel.push(moment.unix(divarr[index][0].timestamp).format('ddd D'));
                    } else if (period == '30d') {
                        xLabel.push(moment.unix(divarr[index][0].timestamp).format('ddd D'));
                    } else if (period == '3m') {
                        xLabel.push(moment.unix(divarr[index][0].timestamp).format('MMM D'));
                    } else if (period == '1y') {
                        xLabel.push(moment.unix(divarr[index][0].timestamp).format('MMM'));
                    } else if (period == '3y') {
                        xLabel.push(moment.unix(divarr[index][0].timestamp).format('YYYY'));
                    } else {
                        xLabel.push(moment.unix(divarr[index][0].timestamp).format('YYYY'));
                    }

                }
                setXData(xLabel);


                //    console.log(divarr);
                // console.log(result);
            }

        } catch (error) {
            console.error(error);
            setGraphLoader(false);
        }
    }

    const chunkIntoN = (arr, n) => {
        const size = Math.ceil(arr.length / n);
        return Array.from({ length: n }, (v, i) =>
            arr.slice(i * size, i * size + size)
        );
    }


    const changeRate = (amnt) => {

        const nAmnt = amnt * exchangeRateInr;
        return nAmnt; // 
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>

            <Header title={coin.symbol} iconStat={true} img={require('../../assets/Image/star.png')} onBackPress={() => navigation.goBack()} />
            <ScrollView >
                <View style={{ width: width - 50, alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, alignItems: 'center' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <View style={{ justifyContent: 'center', alignItems: 'center', width: 45, height: 45, borderRadius: 6 }}>
                            {coin.iconUrl ?

                                getFileTypeFromURL(coin.iconUrl) == 'png' &&
                                <Image source={{ uri: coin.iconUrl }} style={{ width: 32, height: 32, borderRadius: 50 }} resizeMode='contain' />

                                :
                                <Image source={require('./../../assets/Image/bitcoin-logo.png')} width={16} height={22} />
                            }
                            {/* <Image source={require('./../../assets/Image/bitcoin-logo.png')} width={16} height={22} /> */}
                            {/* <SvgUri
                                width="32"
                                height="32"
                                uri={coin.iconUrl ? coin.iconUrl : ''}
                            /> */}

                        </View>
                        <View style={{ marginLeft: 10 }}>
                            <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>{coin.name}</Text>
                            <Text style={{ fontSize: 14, fontWeight: '400', color: '#6C757D' }}>{coin.symbol}</Text>
                        </View>
                    </View>


                    <View>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>{CURRNCY_SYB}{changeRate(parseFloat(coin.price)).toFixed(2)}</Text>
                        <Text style={{ fontSize: 10, fontWeight: '400', color: '#6C757D', alignSelf: 'flex-end' }}>{coin.btcPrice} BTC</Text>
                    </View>
                </View>

                {graphloader &&  <View style={styles.loaderContainer}>
                    <ActivityIndicator size="large" color={'#FFFFFF'} />
                </View>}
                {graphdata.length > 0 && <LineChart
                    data={{
                        labels: xdata,
                        datasets: [
                            {
                                data: graphdata.length > 0 ? graphdata : [
                                    Math.random() * 100,
                                    Math.random() * 100,
                                    Math.random() * 100,
                                    Math.random() * 100,
                                    Math.random() * 100,
                                    Math.random() * 100
                                ]
                            }
                        ]
                    }}
                    width={Dimensions.get("window").width - 10} // from react-native
                    height={220}
                    yAxisLabel={CURRNCY_SYB}
                    yAxisSuffix="k"
                    yAxisInterval={1} // optional, defaults to 1
                    withDots={false}
                    withVerticalLines={false}
                    withHorizontalLines={false}
                    chartConfig={{
                        backgroundColor: "#080A0C",
                        backgroundGradientFrom: "#080A0C",
                        backgroundGradientTo: "#080A0C",
                        decimalPlaces: 0, // optional, defaults to 2dp
                        color: (opacity = 1) => `rgba(101, 82, 254, 1)`,
                        labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                        style: {
                            borderRadius: 16,
                        },
                        propsForDots: {
                            r: "6",
                            strokeWidth: "2",
                            stroke: "#ffa726"
                        }
                    }}
                    style={{
                        marginVertical: 8,
                        borderRadius: 16,
                        marginLeft: 15,
                        marginRight: 25,

                    }}
                />}

                <View style={styles.bottomContainer}>
                    <TouchableOpacity onPress={() => navigation.navigate(Routes.BUY_SCREEN, { symbol: coin.symbol })}>
                        <View style={{ width: (width - 70) / 2, justifyContent: 'center', alignItems: 'center', borderRadius: 12, backgroundColor: '#00BDB0', paddingVertical: 12 }}>
                            <Text style={{ fontSize: 16, fontWeight: '400', color: '#FFFFFF' }}>Buy</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate(Routes.SELL_SCREEN, { symbol: coin.symbol })}>
                        <View style={{ width: (width - 70) / 2, justifyContent: 'center', alignItems: 'center', borderRadius: 12, backgroundColor: '#F15950', paddingVertical: 12 }}>
                            <Text style={{ fontSize: 16, fontWeight: '400', color: '#FFFFFF' }}>Sell</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                <View style={styles.bottomContainer}>
                    <View style={{ width: (width - 50), justifyContent: 'center', alignItems: 'center', borderRadius: 16, backgroundColor: '#6552FE', paddingVertical: 12 }}>
                        <Text style={{ fontSize: 16, fontWeight: '400', color: '#FFFFFF' }}>Transfer</Text>
                    </View>
                </View>

                <View style={styles.bottomContainer}>
                    <View style={{ width: (width - 50), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderRadius: 12, backgroundColor: 'rgba(255, 255, 255, 0.06)', paddingVertical: 5, paddingHorizontal: 12 }}>
                        {periods.map((perd, index) => {
                            return (
                                <TouchableOpacity key={index} onPress={() => setPeriod(perd)}>
                                    <View style={period == perd ? styles.selectedBck : {}}>
                                        <Text key={index} style={{ fontSize: 16, fontWeight: '400', color: period == perd ? '#FFF' : '#757575' }}>{perd}</Text>
                                    </View>
                                </TouchableOpacity>

                            )
                        })
                        }
                    </View>
                </View>

                <View style={{ width: (width - 50), alignSelf: 'center', marginTop: 30 }}>
                    <Text style={{ fontSize: 20, color: '#FFF', fontWeight: '700' }}>Your {coin.name} Portfolio</Text>
                </View>

                <View style={[styles.bottomContainer, { borderBottomWidth: 1, borderBottomColor: 'rgba(185, 193, 217, 0.2)' }]}>
                    <View style={{ width: (width - 70) / 2, borderRadius: 12, paddingVertical: 12 }}>
                        <Text style={{ fontSize: 13, fontWeight: '400', color: '#B9C1D9' }}>{coin.symbol} Balance</Text>
                        <Text style={{ fontSize: 16, fontWeight: '400', color: '#FFFFFF' }}>0.00</Text>
                    </View>

                    <View style={{ width: (width - 70) / 2, borderRadius: 12, paddingVertical: 12 }}>
                        <Text style={{ fontSize: 13, fontWeight: '400', color: '#B9C1D9' }}>Current Value</Text>
                        <Text style={{ fontSize: 16, fontWeight: '400', color: '#FFFFFF' }}>{CURRNCY_SYB} 0</Text>
                    </View>
                </View>

                <View style={[styles.bottomContainer, { borderBottomWidth: 1, borderBottomColor: 'rgba(185, 193, 217, 0.2)' }]}>
                    <View style={{ width: (width - 70) / 2, borderRadius: 12, paddingVertical: 12 }}>
                        <Text style={{ fontSize: 13, fontWeight: '400', color: '#B9C1D9' }}>Avg Buy Price</Text>
                        <Text style={{ fontSize: 16, fontWeight: '400', color: '#FFFFFF' }}>{CURRNCY_SYB} 0</Text>
                    </View>

                    <View style={{ width: (width - 70) / 2, borderRadius: 12, paddingVertical: 12 }}>
                        <Text style={{ fontSize: 13, fontWeight: '400', color: '#B9C1D9' }}>Gain/Loss</Text>
                        <Text style={{ fontSize: 16, fontWeight: '400', color: '#08D904' }}>00.00%</Text>
                    </View>
                </View>

                <View style={styles.bottomContainer}>
                    <View style={{ width: (width - 50), justifyContent: 'center', alignItems: 'center', borderRadius: 12, backgroundColor: '#35343A', paddingVertical: 12 }}>
                        <Text style={{ fontSize: 16, fontWeight: '400', color: '#9D6CFF' }}>Order & History</Text>
                    </View>
                </View>

                <Text style={{ fontSize: 12, fontWeight: '500', color: '#757575', marginHorizontal: 25, marginTop: 30 }}>Data</Text>
                <View style={{ width: (width - 50), alignSelf: 'center', marginTop: 10 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ justifyContent: 'flex-start', color: '#CBCBCB' }}>Market cap</Text>
                        <Text style={{ justifyContent: 'flex-end', color: '#EEEEEE' }}>{CURRNCY_SYB} {coin.marketCap}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ justifyContent: 'flex-start', color: '#CBCBCB' }}>Circulating supply</Text>
                        <Text style={{ justifyContent: 'flex-end', color: '#EEEEEE' }}>{coin.supply?.circulating | 0}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ justifyContent: 'flex-start', color: '#CBCBCB' }}>Max supply</Text>
                        <Text style={{ justifyContent: 'flex-end', color: '#EEEEEE' }}>230,000,000</Text>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ justifyContent: 'flex-start', color: '#CBCBCB' }}>Total supply</Text>
                        <Text style={{ justifyContent: 'flex-end', color: '#EEEEEE' }}>{coin.supply?.total | 0}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ justifyContent: 'flex-start', color: '#CBCBCB' }}>Issue price</Text>
                        <Text style={{ justifyContent: 'flex-end', color: '#EEEEEE' }}>{CURRNCY_SYB} 0.1</Text>
                    </View>
                </View>

                <View style={{ width: (width - 50), alignSelf: 'center', marginTop: 30 }}>
                    <Text style={{ fontSize: 20, color: '#FFF', fontWeight: '700' }}>Performance</Text>
                </View>

                <View style={{ width: (width - 50), alignSelf: 'center', marginTop: 10 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ justifyContent: 'flex-start', color: '#6C757D', fontWeight: '700' }}>Moving Average</Text>
                        <Text style={{ justifyContent: 'flex-end', color: '#EEEEEE', fontWeight: '700' }}>Strong Sell</Text>
                    </View>
                </View>

                <View style={{ width: (width - 50), alignSelf: 'center', marginTop: 10 }}>
                    <Image source={require('../../assets/Image/bar.png')} />
                </View>

                <View style={{ width: (width - 50), alignSelf: 'center', marginTop: 10 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ justifyContent: 'flex-start', color: '#6C757D', fontWeight: '700' }}>Today’s High</Text>
                        <Text style={{ justifyContent: 'flex-end', color: '#6C757D', fontWeight: '700' }}>Today’s Low</Text>
                    </View>
                </View>
                <View style={{ width: (width - 50), alignSelf: 'center', marginTop: -10 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
                        <Text style={{ justifyContent: 'flex-start', color: '#FFF', fontWeight: '700' }}>44,288.80</Text>
                        <Text style={{ justifyContent: 'flex-end', color: '#FFF', fontWeight: '700' }}>41,953.96</Text>
                    </View>
                </View>


                <ListHeader title={'Bitcoin News'} />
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

                <ListHeader title={'Bitcoin'} />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: (width - 50), alignSelf: 'center' }}>
                    <Text style={{ fontSize: 12, fontWeight: '500', color: '#EEEEEE' }}>Symbol: BTC</Text>
                    <Image source={require('../../assets/Image/bit.png')} />
                </View>
                <View style={{ width: (width - 50), alignSelf: 'center' }}>
                    <Text style={{ fontSize: 12, color: '#AFAFAF' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniamLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniamLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam</Text>
                </View>

                <View style={{ width: (width - 50), alignSelf: 'center', marginTop: 25, marginBottom: 30 }}>
                    <Text style={{ fontSize: 12, color: '#AFAFAF' }}>Lorem ipsum dolor sit amet consectetur. Enim purus consectetur euismod nisl urna ut aliquet
                        Tincidunt leo posuere aliquam fringilla urna. Massa maecenas faucibus dolor amet. .Lorem ipsum dolor sit amet consectetur. Enim purus consectetur euismod nisl urna ut aliquet.</Text>
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}

export default DetailsScreen

const styles = StyleSheet.create({
    bottomContainer: { width: width - 50, alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, },
    selectedBck: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 5, backgroundColor: 'rgba(255, 255, 255, 0.06)' },
    chart: {
        flex: 1
    },
    loaderContainer: {
        width: width * 0.95,
        height: height * 0.3,
        position: 'absolute',
        top: height * 0.1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0, 0.3)',
        alignSelf:'center',
        zIndex: 99999
    }
})