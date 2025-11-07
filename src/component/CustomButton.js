import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { fontFamily } from '../theme/typography'

const CustomButton = ({
    onPress,
    btnTxt='',
    extraBtnStyle={},
    loading=false
}) => {
    return (
        <TouchableOpacity onPress={onPress}>
            <LinearGradient colors={['#2366B5', '#9D6CFF']} style={[styles.loginbtn, extraBtnStyle]}>
                {!loading ? (
                <Text style={styles.buttonText}>
                    {btnTxt}
                </Text>) :
                (<ActivityIndicator size="small" color={'#FFF'}/>)}
            </LinearGradient>
        </TouchableOpacity>
    )
}

export default CustomButton

const styles = StyleSheet.create({
    loginbtn: {
        height: 55,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFF',
        fontFamily: fontFamily.regular
    },
})