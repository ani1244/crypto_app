import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native'
const { width, height } = Dimensions.get('window');
import Icon from 'react-native-vector-icons/Feather';
import { TouchableOpacity } from 'react-native';

const HomeHeader = ({onPress}) => {
    return (
        <View style={{ flexDirection: 'row' , marginHorizontal: 25, justifyContent: 'space-between', alignItems: 'center'}}>
            <Image source={require('../../assets/Image/prf_img.png')} width={50} height={50} borderRadius={50} />
            <TouchableOpacity onPress={onPress}>
            <Icon name='settings' size={20} color={'#FFFFFF'} />
            </TouchableOpacity>
        </View>
    )
}

export default HomeHeader

const styles = StyleSheet.create({})