import API from './api';

export const registerUser = async (name, email, password) => {
  try {
    const res = await API.post('/auth/register', {
      name,
      email,
      password,
    });

    return res.data;
  } catch (err) {
    throw err.response?.data?.message || 'Register failed';
  }
};
