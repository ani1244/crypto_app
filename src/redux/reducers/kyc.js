import {createSlice} from '@reduxjs/toolkit';
const initialState = {
  kycData: {},
  kycFrontImage: {},
  kycBackImage: {},
  kycLiveliImage: {},
  userCountry: {}
};

export const kyc = createSlice({
  name: 'kyc',
  initialState,
  reducers: {
    setKyc: (state, action) => {
      const {data} = action.payload;
      state.kycData = data;     
    },
    setCountryValue: (state, action) => {
      const {data} = action.payload;
      state.userCountry = data;     
    },
    setKycFrontImage: (state, action) => {
      const {data} = action.payload;
      state.kycFrontImage = data;     
    },
    setKycBackImage: (state, action) => {
      const {data} = action.payload;
      state.kycBackImage = data;     
    },
    setKycLiveliImage: (state, action) => {
      const {data} = action.payload;
      state.kycLiveliImage = data;     
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setKyc,
  setCountryValue,
  setKycFrontImage,
  setKycBackImage,
  setKycLiveliImage
} = kyc.actions;

export default kyc.reducer;
