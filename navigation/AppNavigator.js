import React, {useEffect, useState} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Screens
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ProductScreen from '../screens/ProductsScreen';
import OrdersScreen from '../screens/OrdersScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const user = await AsyncStorage.getItem('user');

      if (token) {
        // ✅ token exists → always go to Home
        setInitialRoute('Home');
      } else if (user) {
        // ❌ no token but user exists → Login
        setInitialRoute('Login');
      } else {
        // ❌ no token + no user → Register
        setInitialRoute('Register');
      }
    } catch (error) {
      setInitialRoute('Register');
    }
  };

  // ⛔ Wait until we know where to go
  if (!initialRoute) return null;

  return (
    <Stack.Navigator initialRouteName={initialRoute}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{headerLeft: () => null}}
      />
      <Stack.Screen name="Details" component={DetailsScreen} />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{headerLeft: () => null}}
      />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Products" component={ProductScreen} />
      <Stack.Screen name="Orders" component={OrdersScreen} />
    </Stack.Navigator>
  );
}
