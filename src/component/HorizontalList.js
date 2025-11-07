import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native'
import { fontFamily } from '../theme/typography'
import { getFileTypeFromURL, truncate } from '../utils/helpers/helper'
import { CURRNCY_SYB } from '../utils/strings'
import { useNavigation } from '@react-navigation/native'
import { Routes } from '../navigation/Routes'

const HorizontalList = ({ item }) => {
    const navigation = useNavigation();
    return (
        <TouchableOpacity  onPress={() => navigation.navigate(Routes.DETAILS_SCREEN, { uuid: item.uuid })}>
            <View style={{ height: 140, width: 168, backgroundColor: '#172433', paddingHorizontal: 10, paddingVertical: 10, marginRight: 10, borderRadius: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    {/* <Image source={require('../../assets/Image/bitcoin.png')} style={{ width: 40, height: 40 }} /> */}
                    {getFileTypeFromURL(item.iconUrl) == 'png' &&

                        <Image source={{ uri: item.iconUrl }} style={{ width: 40, height: 40, borderRadius: 50 }} resizeMode='contain' />
                    }
                    <View style={{ marginLeft: 10 }}>
                        <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFF' }}>{item.symbol}</Text>
                        <Text style={{ color: '#FFFFFF', fontSize: 14, fontFamily: fontFamily.regular }}>{truncate(item.name, 7)}</Text>
                    </View>
                </View>

                <View style={{ marginTop: 20 }}>
                    <Text style={{ color: '#FFF' }}>{CURRNCY_SYB} {parseFloat(item.price).toFixed(2)}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        {(parseFloat(item.change) < 0) ?
                            <Image source={require('../../assets/Image/trend-down.png')} width={15} height={15} />
                            :
                            <Image source={require('../../assets/Image/trend-up.png')} width={15} height={15} />
                        }
                        <Text style={{ color: '#08D904', fontSize: 13 }}>{item.change}%</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default HorizontalList

const styles = StyleSheet.create({})