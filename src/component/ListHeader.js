import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { fontFamily } from '../theme/typography';
const { width, height } = Dimensions.get('window');

const ListHeader = ({ title, subtitle = '', seeallStat= false, onPressSeeAll}) => {
    return (
        <View style={{ width: width - 50, alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 25, alignItems: 'center' }}>
            <View>
            <Text style={{ fontSize: 20, fontWeight: '700', color: '#FFFFFF', fontFamily: fontFamily.regular }}>{title}</Text>
            {subtitle && <Text style={{ fontSize: 12, fontWeight: '500', color: '#757575', fontFamily: fontFamily.regular }}>{subtitle}</Text>}
            </View>
          

            {seeallStat &&
                <TouchableOpacity onPress={onPressSeeAll}>
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#FFFFFF', textDecorationLine: 'underline' }}>See All</Text>
            </TouchableOpacity>
            }
        </View>
    )
}

export default ListHeader

const styles = StyleSheet.create({})