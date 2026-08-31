import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Verify() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify your email</Text>
      <Text style={{ color: '#666', marginTop: 8 }}>Check your inbox for a verification link.</Text>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 20, justifyContent: 'center' }, title: { fontSize: 22, fontWeight: '700' } });
