import {combineReducers} from 'redux';
import User from './user';
import Kyc from './kyc';
import Wallet from './wallet';

export default combineReducers({
  User,
  Kyc,
  Wallet
});
