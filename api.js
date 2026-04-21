import axios from 'axios';

const API = axios.create({
  baseURL: 'https://ecommerceproducts-6xjz.onrender.com/api',
});

export default API;
