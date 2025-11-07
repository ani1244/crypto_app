import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useMoonPaySdk } from '@moonpay/react-native-moonpay-sdk';

const MoonpayCom = () => {
    const {openWithInAppBrowser, generateUrlForSigning, updateSignature} =
    useMoonPaySdk({
      flow: 'swap',
      environment: 'sandbox',
      params: {
        apiKey: 'pk_test_QCVjo8cyWqBQBlToskeM1TS7lD9Uy6Q',
      },
    });
}

export default MoonpayCom

const styles = StyleSheet.create({})