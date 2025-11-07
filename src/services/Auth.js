import HttpClient from '../utils/HttpClient';
import Storage from '../utils/Storage';



const login = async data => {
  let endpoint = '/user_login';
  return HttpClient.post(endpoint, data);
};

const loginWithOtp = async data => {
  let endpoint = '/get_user_otp';
  return HttpClient.post(endpoint, data);
};

const submitDeposit = async data => {
  let endpoint = '/wallet_deposit';
  return HttpClient.post(endpoint, data);
};

const submitWithdraw = async data => {
  let endpoint = '/wallet_withdrow';
  return HttpClient.post(endpoint, data);
};

const verifyOtp = async data => {
  let endpoint = '/user_otp_verify';
  return HttpClient.post(endpoint, data);
};

const getWallet = async id => {
  let endpoint = `/get_wallet`;
  return HttpClient.get(endpoint);
};

const getTranscHis = async id => {
  let endpoint = `/get_all_wallet_transiction`;
  return HttpClient.get(endpoint);
};

const getUserData = () => {
  let endpoint = `/get_user_data`;
  return HttpClient.get(endpoint);
};

const getNews = async  => {
  let endpoint = `/news`;
  return HttpClient.get(endpoint);
};

const googleLoginUserCheck = async data => {
  let endpoint = '/user_google_login';
  return HttpClient.post(endpoint, data);
};




const updateUser = async (id, data) => {
  let endpoint = `/users/${id}`;
  return HttpClient.patch(endpoint, data);
};



const getUser = async id => {
  let endpoint = `/users/${id}`;
  return HttpClient.get(endpoint);
};

const snedOtpFP = async data => {
  let endpoint = '/forget-password';
  return HttpClient.post(endpoint, data);
};

const verifyOtpFP = async (otp, email) => {
  let endpoint = `/forget-password?otp=${otp}&email=${email}`;
  return HttpClient.get(endpoint);
};

const snedOtpMV = async data => {
  let endpoint = '/mobile-verify';
  return HttpClient.post(endpoint, data);
};

const verifyOtpMV = async (otp, user_id) => {
  let endpoint = `/mobile-verify?user_id=${user_id}&otp=${otp}`;
  return HttpClient.get(endpoint);
};

const updatePassword = async (id, data) => {
  let endpoint = `/update-password/${id}`;
  return HttpClient.patch(endpoint, data);
};



const findOpenUser = async userId => {
  let endpoint = `/openuser?user_id=${userId}`;
  return HttpClient.get(endpoint);
};

const getAccount = async () => {
  return await Storage.get('account');
};

const setAccount = async data => {
  return await Storage.set('account', data);
};

const getToken = async () => {
  return await Storage.get('token');
};

const setToken = async data => {
  return await Storage.set('token', data);
};

const removeAccount = async () => {
  return await Storage.remove('account');
};

const getIntroViewStat = async () => {
  return await Storage.get('intro_review');
};

const setIntroViewStat = async data => {
  return await Storage.set('intro_review', data);
};


module.exports = {
  login,
  verifyOtp,
  getTranscHis,
  getWallet,
  getUserData,
  submitDeposit,
  submitWithdraw,
  findOpenUser,
  updateUser,
  getUser,
  getNews,
  googleLoginUserCheck,

  getAccount,
  setAccount,
  getToken,
  setToken,
  removeAccount,
  snedOtpFP,
  verifyOtpFP,
  updatePassword,
  snedOtpMV,
  verifyOtpMV,
  loginWithOtp,
  getIntroViewStat,
  setIntroViewStat
};
