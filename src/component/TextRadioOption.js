import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native'

const TextRadioOption = ({
    label,
    imgStat = false,
    imgSrc = "",
    selectStat = false,
    extraStyle = {}
}) => {
    return (
        <View style={[styles.container, extraStyle]}>
            <View style={{ flexDirection: 'row', width: '40%', gap: 10, alignItems: 'center' }}>
                {imgStat && <Image source={imgSrc} width={70} height={70} />}
                <Text style={{ color: '#FFFFFF' }}>{label}</Text>
            </View>

            {!selectStat ?
                <View style={{ borderWidth: 2, width: 20, height: 20, borderColor: '#FFFFFF', borderRadius: 20 }} /> :
                <View style={{ borderWidth: 2, width: 20, height: 20, borderColor: '#2866B8', borderRadius: 20, justifyContent: 'center', alignItems: 'center' }} >
                    <View style={{ width: 12, height: 12, backgroundColor: '#2866B8', borderRadius: 20 }} />
                </View>
            }
        </View>
    )
}

export default TextRadioOption

const styles = StyleSheet.create({
    container: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 5, paddingHorizontal: 20, paddingVertical: 10, backgroundColor: '#172433', borderRadius: 10 }
})