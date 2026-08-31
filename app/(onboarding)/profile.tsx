import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Button } from '../../src/components/common/Button';
import { useRouter } from 'expo-router';

export default function OnboardingProfile() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your name</Text>
      <TextInput placeholder="Full name" style={styles.input} />
      <Button title="Next" onPress={() => router.push('/(onboarding)/church')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#e6e6e6', padding: 12, borderRadius: 8, marginBottom: 12 }
});
