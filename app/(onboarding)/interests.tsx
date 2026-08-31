import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Button } from '../../src/components/common/Button';
import { useRouter } from 'expo-router';

const options = ['Faith', 'Bible', 'Leadership', 'Career', 'Service', 'Relationships', 'Community'];

export default function OnboardingInterests() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>What would you like to explore?</Text>
      <View style={{ marginTop: 12 }}>
        {options.map((o) => (
          <TouchableOpacity key={o} style={styles.chip}>
            <Text>{o}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ marginTop: 20 }}>
        <Button title="Continue" onPress={() => router.push('/(onboarding)/complete')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  chip: { padding: 10, borderWidth: 1, borderColor: '#eee', borderRadius: 8, marginTop: 8 }
});
