import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { Button } from '../../src/components/common/Button';

export default function Welcome() {
  return (
    <View style={styles.container}>
      <Text style={styles.brand}>ACK KAYO</Text>
      <Text style={styles.headline}>Faith doesn't stop on Sunday.</Text>
      <Text style={styles.sub}>Connect with your community. Grow in faith. Discover your purpose. Serve others.</Text>

      <View style={{ marginTop: 24 }}>
        <Link href="/(auth)/sign-up">
          <Button title="Get started" />
        </Link>
      </View>

      <View style={{ marginTop: 12 }}>
        <Link href="/(auth)/sign-in">
          <Text style={styles.link}>I already have an account</Text>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 28, justifyContent: 'center', backgroundColor: '#FFF7F5' },
  brand: { fontSize: 18, fontWeight: '800', color: '#6C0F12' },
  headline: { fontSize: 26, fontWeight: '800', marginTop: 12 },
  sub: { color: '#666', marginTop: 12, lineHeight: 20 },
  link: { color: '#6C0F12', fontWeight: '600' }
});
