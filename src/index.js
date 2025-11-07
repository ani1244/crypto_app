import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Navigation from './navigation';
import {useDispatch} from 'react-redux';
import {setCurrentRoute} from './redux/reducers/user';

const App = () => {
  const dispatch = useDispatch();

  return (
    <Navigation
      setCurrentRoute={routeName => {
        dispatch(setCurrentRoute(routeName));
      }}
    />
  );
};

export default App;

const styles = StyleSheet.create({});
