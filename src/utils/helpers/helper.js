import { useSelector } from "react-redux";

export const readMoreText = (string, length = 100) => {
  let newString = '';
  if (string && string.length > length) {
    newString = `${string.slice(0, length)}...`;
  } else newString = string;

  return newString;
};

export const validateEmail = email => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    );
};

export const validatePhone = phone => {
  return String(phone)
    .toLowerCase()
    .match(
      /^\d{10}$/,
    );
};

export const checkUpperCase = txt => {  
    return Boolean(txt.match(/[A-Z]/));
};

export const checkLowerCase = txt => {
  return Boolean(txt.match(/[a-z]/));
};

export const checkSpecialChar = txt => {
  return Boolean(txt.match(/[@$!%*?&]/));
};

export const checkContainsNum = txt => {
  return Boolean(txt.match(/[0-9]/));
};

export const validatePassLen = text => {
  console.log(text.length);
  if(text.length >= 8 && text.length <= 16){
    return true;
  }else{
    return false;
  }
};

export const validatePassword = txt => {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/;
  return passwordRegex.test(txt);
};

export const capitalizeFirstLetter =(string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export const validateOnlyNumbers = (phone) => {
  return phone.match(/^\d+$/);
}

export const truncate = (str, n) => {
  return (str.length > n) ? str.slice(0, n-1) + '...' : str;
};

export const getFileTypeFromURL = (url) => {
  const segments = url.split('.');
  const extension = segments[segments.length - 1];
  const nextension = extension.split("?");
  return nextension[0].toLowerCase(); // Convert to lowercase for consistency
}

export const getExactUrl = (url) => {
  const nextension = url.split("?");
  return nextension[0].toLowerCase(); // Convert to lowercase for consistency
}


