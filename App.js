import { Platform, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import App from './src';
import { View } from 'react-native';
import { useEffect } from 'react';
import { getAccount, getToken, updateUser, getIntroViewStat } from './src/services/Auth';
import { useDispatch } from 'react-redux';
import { setIntro, setUser } from './src/redux/reducers/user';
import SplashScreen from 'react-native-splash-screen';
import messaging from '@react-native-firebase/messaging';
import { handleResponse } from '@coinbase/wallet-mobile-sdk'


const Main = props => {
  const dispatch = useDispatch();

  useEffect(() => {

    setTimeout(() => {
      SplashScreen.hide();
    }, 2000);

    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('A new FCM message arrived!', JSON.stringify(remoteMessage));
    });  

    

    const fetchUser = async () => {
      const accessToken = await getToken();
      const result = await getAccount();
      console.log('result', result);
      if (result && Object.keys(result).length > 0) {
        dispatch(setUser({ user: result, accessToken: accessToken }));
        console.log('accessToken', accessToken);
      }
    };
    fetchIntro();
    fetchUser();
    checkToken();


    // const sub = Linking.addEventListener('url', ({ url }) => {
    //   const handledBySdk = handleResponse(new URL(url))
    //   if (!handledBySdk) {
    //     // Handle other deeplinks
    //   }
    // })
  
    // return () => sub.remove()

    return unsubscribe;
  }, []);

  const checkToken = async () => {
    const fcmToken = await messaging().getToken();
    if (fcmToken) {
       console.log('fcmToken', fcmToken);
    } 
   }

  const fetchIntro = async () => {
    const introstat = await getIntroViewStat();
    console.log("introstat",introstat);
    if (introstat == null) {
      dispatch(setIntro({intro: true}));
    }
  }

  const MyStatusBar = ({ backgroundColor, ...props }) => (
    <View style={[styles.statusBar, { backgroundColor }]}>
      <SafeAreaView>
        <StatusBar translucent backgroundColor={backgroundColor} {...props} />
      </SafeAreaView>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {Platform.OS === 'ios' ? (
        <MyStatusBar backgroundColor="#080A0C" barStyle="default" />
      ) :
        <StatusBar translucent backgroundColor="#080A0C" />
      }
      <App />
    </SafeAreaView>
  );
}

export default Main;

const STATUSBAR_HEIGHT = StatusBar.currentHeight;
const APPBAR_HEIGHT = Platform.OS === 'ios' ? 44 : 20;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  statusBar: {
    height: STATUSBAR_HEIGHT,
  },
  appBar: {
    backgroundColor: '#080A0C',
    height: APPBAR_HEIGHT,
  },
  content: {
    flex: 1,
    backgroundColor: '#080A0C',
  },
});