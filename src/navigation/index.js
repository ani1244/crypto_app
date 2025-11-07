import { StyleSheet, Text, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import BottomTabs from './BottomTabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import { Routes } from './Routes';
import SignupScreen from '../screens/SignupScreen';
import EmailVerifyScreen from '../screens/EmailVerifyScreen';
import PhoneVerifyScreen from '../screens/PhoneVerifyScreen';
import OtpVerificationScreen from '../screens/OtpVerificationScreen';
import ForgetPasswordScreen from '../screens/ForgetPasswordScreen';
import SetPasswordScreen from '../screens/SetPasswordScreen';
import LoginOtpScreen from '../screens/LoginOtpScreen';
import KycCountry from '../screens/KYC/KycCountry';
import KycName from '../screens/KYC/KycName';
import KycDob from '../screens/KYC/KycDob';
import KycHomeAddress from '../screens/KYC/KycHomeAddress';
import KycDocVerify from '../screens/KYC/KycDocVerify';
import KycDocUpload from '../screens/KYC/KycDocUpload';
import KycChooseImgOption from '../screens/KYC/KycChooseImgOption';
import KycLivelinessVerify from '../screens/KYC/KycLivelinessVerify';
import MarketScreen from '../screens/MarketScreen';
import DetailsScreen from '../screens/DetailsScreen';
import PortfolioScreen from '../screens/PortfolioScreen';
import WalletScreen from '../screens/WALLET/WalletScreen';
import AddMoney from '../screens/WALLET/AddMoney';
import ChoosePaymentMethod from '../screens/WALLET/ChoosePaymentMethod';
import WithdrawMoney from '../screens/WALLET/WithdrawMoney';
import ProfileScreen from '../screens/ProfileScreen';
import ConnectWallet from '../screens/KYC/ConnectWallet';
import NewsArticles from '../screens/NewsArticles';
import BuyScreen from '../screens/BuyScreen';
import SellScreen from '../screens/SellScreen';
import ReceiveScreen from '../screens/ReceiveScreen';
import TestScreen from '../screens/TestScreen';
import TransferScreen from '../screens/TransferScreen';
import SwapScreen from '../screens/SwapScreen';
import CurrencyWalletScreen from '../screens/CurrencyWalletScreen';
import NotificationScreen from '../screens/NotificationScreen';
import TransactionScreen from '../screens/TransactionScreen';
import HistoryScreen from '../screens/HistoryScreen';
import NewsDetails from '../screens/NewsDetails';
import IntroScreen from '../screens/IntroScreen';

const Stack = createStackNavigator();

const authScreens = [
  { name: Routes.LOGIN_SCREEN, Component: LoginScreen },
  { name: Routes.LOGIN_OTP_SCREEN, Component: LoginOtpScreen },
  { name: Routes.SIGNUP_SCREEN, Component: SignupScreen },
  { name: Routes.EMAIL_VERIFY_SCREEN, Component: EmailVerifyScreen },
  { name: Routes.PHONE_VERIFY_SCREEN, Component: PhoneVerifyScreen },
  { name: Routes.OTP_VERIFY_SCREEN, Component: OtpVerificationScreen },
  { name: Routes.FORGOT_PASSWORD_SCREEN, Component: ForgetPasswordScreen },
  { name: Routes.SET_PASSWORD_SCREEN, Component: SetPasswordScreen },
  { name: Routes.KYC_COUNTRY, Component: KycCountry },
  { name: Routes.KYC_NAME, Component: KycName },
  { name: Routes.KYC_DOB, Component: KycDob },
  { name: Routes.KYC_HOME_ADDRESS, Component: KycHomeAddress },
  { name: Routes.KYC_DOC_VERIFY, Component: KycDocVerify },
  { name: Routes.KYC_DOC_UPLOAD, Component: KycDocUpload },
  { name: Routes.KYC_IMG_OPTION, Component: KycChooseImgOption },
  { name: Routes.KYC_LIVELINESS_VERIFY, Component: KycLivelinessVerify },
  { name: Routes.CONNECT_WALLET, Component: ConnectWallet },
];




const stckScreens = [
  { name: Routes.BOTTOM_TAB, Component: BottomTabs, type: '' },
  { name: Routes.MARKET_SCREEN, Component: MarketScreen, type: '' },
  { name: Routes.DETAILS_SCREEN, Component: DetailsScreen, type: '' },
  { name: Routes.PORTFOLIO, Component: PortfolioScreen, type: '' },
  { name: Routes.WALLET_SCREEN, Component: WalletScreen, type: '' },
  { name: Routes.ADD_MONEY_SCREEN, Component: AddMoney, type: '' },
  { name: Routes.CHOOSE_PAYMENT_METHOD, Component: ChoosePaymentMethod, type: '' },
  { name: Routes.WITHDRAW_MONEY, Component: WithdrawMoney, type: '' },
  { name: Routes.PROFILE_SCREEN, Component: ProfileScreen, type: '' },
  { name: Routes.NEWS_ARTICLES, Component: NewsArticles, type: '' },
  { name: Routes.NEWS_DETAILS, Component: NewsDetails, type: '' },
  { name: Routes.BUY_SCREEN, Component: BuyScreen, type: '' },
  { name: Routes.SELL_SCREEN, Component: SellScreen, type: '' },
  { name: Routes.RECEIVE_SCREEN, Component: ReceiveScreen, type: '' },
  { name: Routes.TRANSFER_SCREEN, Component: TransferScreen, type: '' },
  { name: Routes.TEST_SCREEN, Component: TestScreen, type: '' },
  { name: Routes.SWAP_SCREEN, Component: SwapScreen, type: '' },
  { name: Routes.CURRENCY_WALLET, Component: CurrencyWalletScreen, type: '' },
  { name: Routes.TRANSAC_SCREEN, Component: TransactionScreen, type: '' },
  { name: Routes.HISTORY_SCREEN, Component: HistoryScreen, type: '' },
  { name: Routes.NOTI_SCREEN, Component: NotificationScreen, type: '' },
];



const Navigation = ({ setCurrentRoute }) => {
  
 

  const navigationRef = React.createRef();
  const { userData, login, profileComplete, allowPercentage, intro } = useSelector(
    state => state.User,
  );

  const StackNavigator = useCallback(() => {

    console.log("intro", intro);
    
    const screens =
      true
        ? stckScreens
        : authScreens;
    return (
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          statusBarStyle: 'auto',
          gestureEnabled: false,
          gestureDirection: 'horizontal',
          ...TransitionPresets.SlideFromRightIOS,
        }}>
        {screens.map(({ name, Component }) => (
          <Stack.Screen
            key={name}
            name={name}
            component={Component}
            options={{}}
          />
        ))}
      </Stack.Navigator>
    );
  }, [login]);


  return (
    <NavigationContainer
      // linking={linking}
      ref={navigationRef}
      onStateChange={() => {
        const currentRouteName =
          navigationRef?.current?.getCurrentRoute()?.name;
        if (currentRouteName) {
          setCurrentRoute(currentRouteName);
        }
      }}>
      {login ? (
        // <Drawer.Navigator
        //   drawerContent={props => (
        //     <DrawerComponent
        //       {...props}
        //       closeDrawer={() => {
        //         console.log('first');
        //       }}
        //     />
        //   )}
        //   screenOptions={{
        //     headerShown: false,
        //   }}>
        //   <Drawer.Screen
        //     name={'DHome'}
        //     component={StackNavigator}
        //     options={{}}
        //   />
        // </Drawer.Navigator>
        <StackNavigator />
      ) : (
        <StackNavigator />
      )}
    </NavigationContainer>
  );
};

export default Navigation;

const styles = StyleSheet.create({});
