import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Button } from '../../src/components/common/Button';
import { useRouter } from 'expo-router';

export default function OnboardingChurch() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Where do you belong?</Text>
      <TextInput placeholder="Parish" style={styles.input} />
      <TextInput placeholder="KAYO group (optional)" style={styles.input} />
      <Button title="Next" onPress={() => router.push('/(onboarding)/interests')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#e6e6e6', padding: 12, borderRadius: 8, marginBottom: 12 }
});
