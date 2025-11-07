import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native'
const { width, height } = Dimensions.get('window');

const HoldingsItem = ({item}) => {
    return (
        <View style={{ width: width - 50, alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: '#212125', width: 45, height: 45, borderRadius: 6 }}>
                    <Image source={require('./../../assets/Image/bitcoin-logo.png')} width={16} height={22} />
                </View>
                <View style={{ marginLeft: 10 }}>
                    <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>{item.name}</Text>
                    <Text style={{ fontSize: 14, fontWeight: '400', color: '#6C757D' }}>{item.id}</Text>
                </View>
            </View>

            <Image source={require('./../../assets/Image/graph.png')} width={68} height={33} />

            <View>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>${item.price}</Text>
                <Text style={{ fontSize: 10, fontWeight: '400', color: '#6C757D' }}>{item.subprice}</Text>
            </View>
        </View>
    )
}

export default HoldingsItem

const styles = StyleSheet.create({})