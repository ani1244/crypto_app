import axios from 'axios';
import SimpleToast from 'react-native-simple-toast';
import {removeUser} from '../redux/reducers/user';
import {store} from '../redux/store';
import {BASE_URL} from './../config';
// import {getToken} from './../services/Auth';
import Storage from './Storage';
function get(endpoint, params) {
  return request(endpoint, params);
}

const getToken = async () => {
  return await Storage.get('token');
};

function post(endpoint, params, stringify = false, imageUpload = false) {
  return request(endpoint, params, 'POST', stringify, imageUpload);
}

function put(endpoint, params) {
  return request(endpoint, params, 'PUT');
}

function patch(endpoint, params) {
  return request(endpoint, params, 'PATCH');
}

function del(endpoint, params) {
  return request(endpoint, params, 'DELETE');
}

async function request(
  endpoint,
  params = null,
  method = 'GET',
  stringify,
  imageUpload,
) {
  console.log('endpoint', endpoint);
  var config = {
    method: method,
    url: `${BASE_URL}${endpoint}`,
    headers: !imageUpload
      ? {
          'Content-Type': 'application/json',
        }
      : {'Content-Type': 'multipart/form-data'},
  };
  let token = await getToken();
  if (token) {
    config.headers.token = token;
  }

  if (method === 'GET' || method === 'DELETE') {
  } else {
    if (imageUpload) {
      config.data = params;
    } else {
      config.data = stringify ? JSON.stringify(params) : params;
    }
  }

  console.log('URL', `${BASE_URL}${endpoint}`);
  // ${JSON.stringify(config)}
  // JSON.stringify(params),
  return await axios(config)
    .then(function (response) {
      const data = response.data;
      if (response.status === 200 || 201) {
        return data;
      } else {
        SimpleToast.show(data.message);
      }
    })
    .catch(function (error) {
      console.log('error?.response?', error?.response);
      console.log('error?.response?.data?', error?.response?.data);
      if (![506, 505, 406].includes(error.response.status)) {
        if (endpoint == '/authentication' && params?.action == 'authenticate') {
        } else {
          SimpleToast.show(error?.response?.data?.message ?? error.message);
        }
      }
      if (error.response.status === 401) {
        if (endpoint == '/authentication') {
          return Promise.reject(error);
        }
        logoutNow();
      }
      if (error.response.status === 505) {
        SimpleToast.show(error?.response?.data?.errors?.reason);
        logoutNow();
        return;
      } else if (error.response.status === 400) {
        return Promise.reject(error);
      } else if (error.response.status === 406) {
        return Promise.reject(error.response?.data);
      } else {
        return Promise.reject(error);
      }
    });
}

export const logoutNow = () => {
  store.dispatch(removeUser());
};



export default {
  get,
  post,
  put,
  del,
  patch,
  logoutNow,
};
