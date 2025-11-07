import {createSlice} from '@reduxjs/toolkit';
import {setAccount, setToken} from './../../services/Auth';
import Storage from '../../utils/Storage';
const initialState = {
  userData: {},
  token: null,
  login: false,
  loading: true,
  location: {},
  profileComplete: 0,
  allowPercentage: 50,
  greeting: 'Good Morning',
  routeName: '',
  intro: true
};

export const user = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      const {user} = action.payload;
      state.userData = user;     
      state.token = action.payload?.accessToken ?? state.token;
      state.login = true;
      state.loading = false;
      userUpdate(user, action.payload?.accessToken ?? state.token);
    },
    removeUser: (state, action) => {
      state.userData = {};
      state.token = null;
      state.login = false;
      state.userType = '';
      userUpdate('', '');
    },
    setLocation: (state, action) => {
      state.location = action.payload.data;
    },
    setIntro: (state, action) => {
      const {intro} = action.payload;
      console.log(intro);
      state.intro = intro;
    },
    setCurrentRoute: (state, action) => {
      state.routeName = action.payload.data;
    },
  },
});

const userUpdate = async (user, token) => {
  // await setAccount(user);
  // await setToken(token);
  await Storage.set('account', user);
  await Storage.set('token', token);
};

// Action creators are generated for each case reducer function
export const {
  setUser,
  removeUser,
  setLocation,
  setCurrentRoute,
  setIntro
} = user.actions;

export default user.reducer;
