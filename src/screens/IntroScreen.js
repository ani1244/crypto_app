import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useDispatch } from 'react-redux'
import { setIntro } from '../redux/reducers/user';

const IntroScreen = () => {
    const dispatch = useDispatch();
    
  return (
    <View style={{justifyContent: 'center', alignItems: 'center'}}>
      <TouchableOpacity onPress={() => dispatch(setIntro({intro: false}))}>
        <Text>click</Text>        
        </TouchableOpacity>
    </View>
  )
}

export default IntroScreen

const styles = StyleSheet.create({})