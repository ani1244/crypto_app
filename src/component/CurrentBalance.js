import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { Image } from 'react-native'
const { width, height } = Dimensions.get('window');

const CurrentBalance = ({label, amnt, updownValue='' }) => {
    return (
        <LinearGradient colors={['#FFFFFF', '#adacac']} start={{ x: 0, y: 1 }} end={{ x: 1, y: 1 }} style={styles.cValueContainer}>
            <Text style={{ color: '#272727', fontSize: 16 }}>{label}</Text>
            <View style={{ flexDirection: 'row', gap: 30, marginTop: (100 - 90), alignItems: 'center' }}>
                <Text style={{ fontWeight: 700, fontSize: 24, color: '#1D1D1D' }}>${amnt}</Text>
                {updownValue && <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image source={require('../../assets/Image/arrow-up.png')} width={12} height={12} />
                    <Text style={{ color: '#6552FE' }}>{updownValue}%</Text>
                </View>}
            </View>
        </LinearGradient>
    )
}

export default CurrentBalance

const styles = StyleSheet.create({
    cValueContainer: { width: width - 50, height: 100, alignSelf: 'center', backgroundColor: '#FFFFFF', borderRadius: 10, marginTop: 10, padding: 15 }
})