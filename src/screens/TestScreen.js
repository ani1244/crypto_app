import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { useMoonPaySdk } from '@moonpay/react-native-moonpay-sdk';

const TestScreen = () => {
  const { MoonPayWebViewComponent } = useMoonPaySdk({
    sdkConfig: {
      flow: 'swapsCustomerSetup',
      environment: 'sandbox',
      variant: 'overlay',
      params: {
        apiKey: 'pk_test_QCVjo8cyWqBQBlToskeM1TS7lD9Uy6Q',
        amount: '300',
        amountCurrencyCode: 'usd',
      },
      theme: 'dark'
    }
  });

  // useEffect(() => {
  //   // This is just an example of how it might look like.
  //   // You may handle this differently.
  //   fetch('/sign-url', {
  //     headers: {
  //       'Content-Type': 'application/json',
  //       Authorization: 'Bearer <token>'
  //     },
  //     method: 'POST',
  //     body: JSON.stringify({
  //       url: sdk.generateUrlForSigning()
  //     })
  //   })
  //     .then(res => res.json())
  //     .then(data => {
  //       const signature = data.signature;
  //       sdk.updateSignature(data);
  //     });
  // }, [])

  return (
    <View style={{flex: 1}}>
      <MoonPayWebViewComponent />
    </View>
  );


  // const { openWithInAppBrowser, generateUrlForSigning, updateSignature } = useMoonPaySdk({
  //   flow: 'swapsCustomerSetup',
  //   environment: 'sandbox',
  //   variant: 'overlay',
  //   params: {
  //     apiKey: 'pk_test_hn6yJgHGWhQWe1igIhcyOYbkixP7Yu10',
  //     amount: '300',
  //     amountCurrencyCode: 'usd',
  //   },
  // });

  // useEffect(() => {
  //   // The URL for signature should be sent to your backend, which should then
  //   // sign it with your API secret and return the signature.
  //   // Once you have the signature, you can update the SDK with it and show the widget.
  //   fetch('/sign-url', {
  //     headers: {
  //       'Content-Type': 'application/json',
  //       Authorization: 'Bearer 	82623bc9-c624-48c8-941a-3e98361cc7fa'
  //     },
  //     method: 'POST',
  //     body: JSON.stringify({
  //       url: generateUrlForSigning()
  //     })
  //   })
  //     .then(res => res.json())
  //     .then(data => {
  //       const signature = data.signature;
  //       updateSignature(data);
  //     });
  // }, [])

  // return (
  //   <View>
  //     <TouchableOpacity onPress={() => openWithInAppBrowser()}>
  //       <Text>Open in InApp browser</Text>
  //     </TouchableOpacity>
  //   </View>
  // );

}


export default TestScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  dark: {
    backgroundColor: '#141414',
  },
  text: {
    marginBottom: 20,
  },
  button: {
    marginVertical: 6,
  },
});