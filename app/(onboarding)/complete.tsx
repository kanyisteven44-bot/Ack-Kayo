import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../../src/components/common/Button';
import { useRouter } from 'expo-router';

export default function OnboardingComplete() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your journey starts here</Text>
      <Text style={{ color: '#666', marginTop: 8 }}>Discover • Belong • Grow • Build • Serve • Lead • Multiply</Text>
      <View style={{ marginTop: 20 }}>
        <Button title="Continue to app" onPress={() => router.replace('/(tabs)/home')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 20, justifyContent: 'center' }, title: { fontSize: 22, fontWeight: '800' } });
