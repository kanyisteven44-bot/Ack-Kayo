import React from 'react';
import { Link } from 'expo-router';
import { View, Text } from 'react-native';

export default function Index() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Welcome to ACK KAYO (scaffold)</Text>
      <Link href="/(auth)/welcome">Get started</Link>
    </View>
  );
}
