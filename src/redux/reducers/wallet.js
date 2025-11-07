import {createSlice} from '@reduxjs/toolkit';
const initialState = {
  balance: 0,
  exchangeRateInr: 82.93
};

export const wallet = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    setWallet: (state, action) => {
      const {balance} = action.payload;
      state.balance = balance;     
    }, 
    setExgRate: (state, action) => {
      const {rate} = action.payload;
      state.exchangeRateInr = rate;     
    },    
  },
});

// Action creators are generated for each case reducer function
export const {
    setWallet,
    setExgRate
} = wallet.actions;

export default wallet.reducer;
