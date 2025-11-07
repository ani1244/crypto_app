import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'

const Input = ({
    label,
    onchangeText,
    placeholder = '',
    value = '',
    keyboardType = 'default',
    secureTextEntry = false,
    hideshowPress,
    secureShowBtn = false,
    extraStyle = {},
    extraInputStyle = {},
    readOnly= false,
    maxLength=500
    
}) => {
    return (
        <View style={[{ marginTop: 5, marginHorizontal: 25 }, extraStyle]}>
            <Text style={{ marginVertical: 10, color: '#FFFFFF', fontSize: 14 }}>{label}</Text>
            <View style={styles.container}>
                <TextInput
                    style={[styles.input, extraInputStyle]}
                    onChangeText={onchangeText}
                    value={value}
                    placeholder={placeholder}
                    placeholderTextColor='#5A6071'
                    keyboardType={keyboardType}
                    secureTextEntry={secureTextEntry}
                    readOnly={readOnly}
                    maxLength={maxLength}
                />
                {secureShowBtn &&
                
                (secureTextEntry ? <TouchableOpacity onPress={hideshowPress}>
                    <Image source={require('../../assets/Image/eye-off.png')} width={24} height={24} tintColor={'#FFF'} />
                    </TouchableOpacity>
                    :
                    <TouchableOpacity onPress={hideshowPress}>
                        <Image source={require('../../assets/Image/eye-visble.png')} width={24} height={24} tintColor={'#FFF'} />
                    </TouchableOpacity>)
                    }
                </View>

        </View>
            )
}

            export default Input

            const styles = StyleSheet.create({
                container: {
                width: '100%',
            flexDirection: 'row',
            backgroundColor: '#1C1D23',
            borderRadius: 10,
            height: 60,
            paddingHorizontal: 5,
            justifyContent: 'center',
            alignItems: 'center'

    },
            input: {
                width: '90%',
            fontSize: 16,
            color: '#FFF'
    }
})