import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../../src/components/common/Button';
import { authService } from '../../src/services/auth.service';
import { isSupabaseConfigured } from '../../src/services/supabase';
import { demoUser } from '../../src/lib/mockData';
import { useAuthStore } from '../../src/store/auth.store';
import { useRouter } from 'expo-router';

const schema = z.object({ email: z.string().email(), password: z.string().min(6) });

export default function SignIn() {
  const { control, handleSubmit } = useForm({ resolver: zodResolver(schema) });
  const [loading, setLoading] = useState(false);
  const setUser = useAuthStore((s) => s.setUser);
  const router = useRouter();

  const onSubmit = async (vals: any) => {
    setLoading(true);
    try {
      if (!isSupabaseConfigured) {
        setUser(demoUser as any);
        router.replace('/(tabs)/home');
        return;
      }
      const { data, error } = await authService.signIn(vals.email, vals.password);
      if (error) throw error;
      setUser(data.user ? { id: data.user.id, email: data.user.email ?? undefined } : null);
      router.replace('/(tabs)/home');
    } catch (err: any) {
      Alert.alert('Sign in failed', err.message || 'Please try again');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign in</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput placeholder="Email" style={styles.input} value={value} onChangeText={onChange} keyboardType="email-address" />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <TextInput placeholder="Password" style={styles.input} secureTextEntry value={value} onChangeText={onChange} />
        )}
      />
      <Button title={loading ? 'Signing in...' : 'Sign in'} onPress={handleSubmit(onSubmit)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#e6e6e6', padding: 12, borderRadius: 8, marginBottom: 12 }
});
