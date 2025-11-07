import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native'
import { TouchableOpacity } from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons';
import { fontFamily } from '../theme/typography';

const Header = ({ title, img = '', onpress, iconStat = false, onBackPress }) => {
  return (
    <View style={{
      marginHorizontal: 25,
      backgroundColor: '#080A0C',
      marginTop: 10,
    }}>
        {iconStat && <TouchableOpacity onPress={onBackPress}><Icon name='chevron-back' size={24} color={'#FFFFFF'} style={{marginLeft: -5,marginBottom: 5}}/></TouchableOpacity>}
      <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems:'center'}}>
      
        <Text style={{ fontSize: 28, fontWeight: '500', color: '#FFF', fontFamily: fontFamily.regular }}>{title}</Text>
        {img &&
        <TouchableOpacity onPress={onpress}>
          <Image source={img} />
        </TouchableOpacity>
      }
      </View>

     
    </View>
  )
}

export default Header

const styles = StyleSheet.create({})