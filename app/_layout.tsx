import React from 'react';
import { Stack } from 'expo-router';
import { SafeAreaView, StatusBar } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useAuthStore } from '../src/store/auth.store';
import { supabase, isSupabaseConfigured } from '../src/services/supabase';

const queryClient = new QueryClient();

function useSupabaseAuthListener() {
  const setUser = useAuthStore((s) => s.setUser);
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? { id: session.user.id, email: session.user.email ?? undefined } : null);
    });
    return () => {
      // @ts-ignore
      sub?.subscription?.unsubscribe && sub.subscription.unsubscribe();
    };
  }, [setUser]);
}

export default function RootLayout() {
  useSupabaseAuthListener();

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" />
        <Stack screenOptions={{ headerShown: false }} />
      </SafeAreaView>
    </QueryClientProvider>
  );
}
