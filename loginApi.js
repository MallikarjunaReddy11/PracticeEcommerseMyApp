import AsyncStorage from '@react-native-async-storage/async-storage';
import API from './api';

export const loginUser = async (email, password) => {
  try {
    const res = await API.post('/auth/login', {
      email,
      password,
    });

    console.log('FULL RESPONSE:', res.data);

    return res.data;
  } catch (err) {
    throw err.response?.data?.message || 'Login failed';
  }
};
