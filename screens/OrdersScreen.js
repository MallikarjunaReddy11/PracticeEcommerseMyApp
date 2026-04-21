import React, {useEffect, useState} from 'react';
import {View, Text, FlatList, Button, ActivityIndicator} from 'react-native';
import {getOrders} from '../orders';

export default function OrdersScreen({navigation}) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await getOrders();
      console.log('orders::', data.orders);

      setOrders(data.orders); // ✅ FIX HERE
    } catch (error) {
      console.log('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Loading orders...</Text>
      </View>
    );
  }

  return (
    <View style={{flex: 1}}>
      <FlatList
        data={orders}
        keyExtractor={item => item._id}
        renderItem={({item}) => (
          <View style={{padding: 10}}>
            <Text>Order ID: {item._id}</Text>
            <Text>Total: ₹{item.totalAmount}</Text>
            <Text>Date: {item.createdAt}</Text>
          </View>
        )}
      />
    </View>
  );
}
