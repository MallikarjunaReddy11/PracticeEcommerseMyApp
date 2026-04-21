import AsyncStorage from '@react-native-async-storage/async-storage';
import API from './api';

export const getOrders = async () => {
  try {
    const token = await AsyncStorage.getItem('token');

    const res = await API.get('/orders', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  } catch (err) {
    console.log('GET ORDERS ERROR:', err.response?.data || err.message);

    // 🚨 return backend error properly
    return {
      error: err.response?.data?.message,
      status: err.response?.status,
    };
  }
};
