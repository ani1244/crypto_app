import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import Icon from 'react-native-vector-icons/MaterialIcons';

const ProfileOptions = ({title='', onPress}) => {
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={{ marginHorizontal: 25, height: 58, backgroundColor: '#172433', marginVertical: 5, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20 }}>
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#FFFFFF' }}>{title}</Text>
                <Icon name='arrow-forward-ios' size={20} color={'#FFFFFF'} />
            </View>
        </TouchableOpacity>
    )
}

export default ProfileOptions

const styles = StyleSheet.create({})