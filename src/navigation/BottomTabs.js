import { Platform, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Routes } from './Routes';
import { Icon } from '@rneui/base';
// import {useTheme} from '@rneui/themed';
import { fontFamily } from '../theme/typography';
import HomeScreen from '../screens/HomeScreen';
import MarketScreen from '../screens/MarketScreen';
import { Image } from 'react-native';
import PortfolioScreen from '../screens/PortfolioScreen';
import ProfileScreen from '../screens/ProfileScreen';
import NewsArticles from '../screens/NewsArticles';

const Tab = createBottomTabNavigator();

const MAIN = [
  {
    name: Routes.HOME_SCREEN,
    title: 'Home',
    component: HomeScreen,
    iconName: 'home',
    type: 'ionicon',
    image: require('../../assets/Image/home.png')
  },
  {
    name: Routes.MARKET_SCREEN,
    title: 'Market',
    component: MarketScreen,
    iconName: 'home',
    type: 'ionicon',
    image: require('../../assets/Image/market.png')
  },
  {
    name: Routes.PORTFOLIO,
    title: 'Portfolio',
    component: PortfolioScreen,
    iconName: 'home',
    type: 'ionicon',
    image: require('../../assets/Image/portfolio.png')
  },
  {
    name: Routes.NEWS_ARTICLES,
    title: 'News',
    component: NewsArticles,
    iconName: 'home',
    type: 'ionicon',
    image: require('../../assets/Image/news.png')
  },
  {
    name: Routes.PROFILE_SCREEN,
    title: 'Profile',
    component: ProfileScreen,
    iconName: 'user',
    type: 'ionicon',
    image: require('../../assets/Image/profile.png')
  },

];


const BottomTabs = () => {
  // const {
  //   theme: {colors},
  // } = useTheme();

  const { userData, token, userType } = useSelector(state => state.User);
  const TAB_SCREENS = MAIN;
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#9D6CFF',
        tabBarInactiveTintColor: '#A4ADB9',
        tabBarActiveBackgroundColor: '#121212',
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: {
          // marginBottom: 15,
          marginTop: -12,
          fontFamily: fontFamily.regular,
          fontSize: 10,
        },
        tabBarItemStyle: {
          alignItems: 'center',
          paddingBottom: 10
        },
        tabBarStyle: {
          alignItems: 'center',
          backgroundColor: '#121212',
          height: Platform.OS === 'ios' ? 85 : 70,
          borderTopColor: 'rgba(132, 146, 186, 1)',
          borderTopWidth: 0.5,
        },
      }}
      initialRouteName={
        Routes.HOME_SCREEN
      }>
      {TAB_SCREENS.map(({ name, title, component, iconName, type, image }) => {
        return (
          <Tab.Screen
            key={name}
            name={title}
            options={{
              tabBarIcon: ({ color, focused }) => (
                // <Icon
                //   name={focused ? iconName : `${iconName}-outline`}
                //   type={type}
                //   color={color}
                // />
                <Image style={{ width: 20, height: 20 }} source={image} tintColor={focused ? '#9D6CFF' : '#FFFFFF'} />
              ),
            }}
            component={component}
          />
        );
      })}
    </Tab.Navigator>
  );
};

export default BottomTabs;

const styles = StyleSheet.create({});
