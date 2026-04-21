import AsyncStorage from '@react-native-async-storage/async-storage';
import API from './api';

export const getProducts = async () => {
  const token = await AsyncStorage.getItem('token');
  console.log(token);

  const res = await API.get('/products', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};
