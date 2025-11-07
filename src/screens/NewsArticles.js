import { Dimensions, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../component/Header'
import { ScrollView } from 'react-native'
import { Image } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { Routes } from '../navigation/Routes'
const { width, height } = Dimensions.get('window');
import { getNews } from './../services/Auth';
import moment from 'moment'

const NewsArticles = () => {
    const navigation = useNavigation();
    const [news, setNews] = useState([]);

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            const result = await getNews();
            console.log(result);
            if (result) {
                // setLoading(false);
                // if (result.status === 'Success') {
                setNews(result);
                // } else {
                //     SimpleToast.show(result?.message, SimpleToast.LONG);
                // }
            }
        } catch (error) {
            // setLoading(false);
        }
    }


    const NewsSection = ({ item }) => {
        return (<TouchableOpacity key={item._id} onPress={() => navigation.navigate(Routes.NEWS_DETAILS, {item: item})}>
            <View style={{ flexDirection: 'row', marginVertical: 15 }}>
                <Image source={{ uri: item?.thumbnail }} style={{ width: (width - 50) * 0.4, height: height * 0.2 }} />
                <View style={{ width: (width - 50) * 0.6, marginLeft: 8 }}>
                    <Text style={{ fontSize: 14, fontWeight: '700', color: '#FFF' }}>{item?.title}</Text>
                    {/* <Text style={{ color: '#909090', fontSize: 13, fontWeight: '500', marginTop: 5 }}>By Andy Corbley</Text> */}
                    <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 5 }}>
                        {/* <Text style={{ color: '#69BDFD', fontSize: 13, fontWeight: '500' }}>World</Text>
                        <View style={{ width: 8, height: 8, borderRadius: 15, backgroundColor: '#909090' }} /> */}
                        <Text style={{ color: '#909090', fontSize: 13, fontWeight: '500' }}>{moment(item?.createdAt, "YYYYMMDD").fromNow()}</Text>
                    </View>
                </View>
            </View>
            <View style={{ borderBottomWidth: 2, borderBottomColor: '#EEEEEE', marginVertical: 5 }} />
        </TouchableOpacity>
        )

    };




    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>

            <Header title={'News & Articles'} />

            {/* <ScrollView>

                {news.map((item, index) => {
                    return (
                       
                            <TouchableOpacity  key={index} onPress={() => navigation.navigate(Routes.NEWS_DETAILS)}>
                                <View  style={{ marginHorizontal: 25, flexDirection: 'row', marginVertical: 15 }}>
                                    <Image source={item.image} style={{ width: (width - 50) * 0.4, height: height * 0.2 }} />
                                    <View style={{ width: (width - 50) * 0.6, marginLeft: 8 }}>
                                        <Text style={{ fontSize: 14, fontWeight: '700', color: '#FFF' }}>{item.title}</Text>
                                        <Text style={{ color: '#909090', fontSize: 13, fontWeight: '500', marginTop: 5 }}>By Andy Corbley</Text>
                                        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 5 }}>
                                            <Text style={{ color: '#69BDFD', fontSize: 13, fontWeight: '500' }}>World</Text>
                                            <View style={{ width: 8, height: 8, borderRadius: 15, backgroundColor: '#909090' }} />
                                            <Text style={{ color: '#909090', fontSize: 13, fontWeight: '500' }}>1m ago</Text>
                                        </View>
                                    </View>
                                </View>
                                <View style={{ marginHorizontal: 25, borderBottomWidth: 2, borderBottomColor: '#EEEEEE', marginVertical: 5 }} />
                            </TouchableOpacity>
                       

                    )
                })
                }

            </ScrollView> */}

            <FlatList
                data={news}
                keyExtractor={(item) => item._id}
                style={{ marginHorizontal: 25, marginVertical: 10 }}
                renderItem={({ item }) => {
                   
                    return (                        
                        <NewsSection item={item} />
                    );
                    
                }}
            />
        </SafeAreaView>
    )
}

export default NewsArticles

const styles = StyleSheet.create({})