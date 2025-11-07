import { Dimensions, Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../component/Header'
import { useNavigation } from '@react-navigation/native'
const { width, height } = Dimensions.get('window');

const NewsDetails = ({route}) => {
    const {item} = route.params;
    const navigation = useNavigation();
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#080A0C' }}>
            <Header title={'News & Articles'} iconStat={true} onBackPress={() => navigation.goBack()} />
            <ScrollView>
                <Image source={require('./../../assets/Image/news_details.jpg')} style={{ width: '100%', height: height * 0.3 , marginTop: 20}} />

                <View style={{ marginHorizontal: 25, marginVertical: 20 }}>
                    <Text style={{ fontSize: 15, fontWeight: '600', color: '#FFFFFF' }}>{item.title}</Text>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 }}>
                        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                            <Image source={require('./../../assets/Image/avatar.png')} style={{ width: 53, height: 53 }} />
                            <Text style={{ fontSize: 13, fontWeight: '500', color: '#909090' }}>By Andy Corbley</Text>
                        </View>
                        <Text style={{ fontSize: 13, fontWeight: '500', color: '#909090' }}>1m ago</Text>
                    </View>

                    <Text style={{fontSize: 13, fontWeight: '400', color: '#FFFFFF', marginTop: 20}}>
                        {item.description}
                        {/* When just 200 Western monarch butterflies arrived in the Pismo Beach Butterfly Grove from their northerly migration last year, park rangers feared the treasured insect would soon be gone forever. {'\n'}{'\n'}
                        
                        This year, however, volunteers tallied their numbers at over 100,000, a spectacular swarm of hope that traveled down from as far north as Canada to the spend the winter on the California coast. It’s expected that the monarch butterfly will be placed on the Endangered Species List soon, due to declines in both western and eastern monarch butterfly numbers. {'\n'}{'\n'}
                        
                        Genetically indistinguishable, they are separate merely for the fact that monarchs living and migrating east of the Rockies overwinter in Mexico, while those on the western side of the Rockies overwinter along California’s west coast. */}
                    </Text>

                </View>


            </ScrollView>
        </SafeAreaView>
    )
}

export default NewsDetails

const styles = StyleSheet.create({})