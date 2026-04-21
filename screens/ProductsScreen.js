import React, {useEffect, useState} from 'react';
import {View, Text, FlatList, ActivityIndicator, Button} from 'react-native';
import {getProducts} from '../getproductsApi';

export default function ProductScreen({navigation}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.log('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Loading products...</Text>
      </View>
    );
  }

  return (
    <View style={{flex: 1}}>
      <FlatList
        style={{flex: 1}}
        data={products}
        keyExtractor={item => item._id}
        renderItem={({item}) => (
          <View style={{padding: 10}}>
            <Text>Name: {item.name}</Text>
            <Text>Price: ₹{item.price}</Text>
            <Text>{item.description}</Text>
          </View>
        )}
      />

      {/* FIX: wrap button in container */}
      <View style={{padding: 10}}>
        <Button
          title="Go to Orders"
          onPress={() => navigation.navigate('Orders')}
        />
      </View>
    </View>
  );
}
