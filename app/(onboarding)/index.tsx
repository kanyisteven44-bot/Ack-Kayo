import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../../src/components/common/Button';
import { useRouter } from 'expo-router';

export default function OnboardingStart() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tell us about yourself</Text>
      <Text style={styles.body}>We'll guide you through a short setup to personalise your experience.</Text>
      <Button title="Get started" onPress={() => router.push('/(onboarding)/profile')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '800', marginBottom: 12 },
  body: { color: '#666', marginBottom: 20 }
});
