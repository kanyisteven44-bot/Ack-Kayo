import React from 'react';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const tabIcon = (name: string) => ({ color, size }: any) => <Ionicons name={name as any} size={size} color={color} />;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false, tabBarActiveTintColor: '#6C0F12', tabBarStyle: { paddingBottom: Platform.OS === 'ios' ? 20 : 8 } }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: tabIcon('home') }} />
      <Tabs.Screen name="journey" options={{ title: 'Journey', tabBarIcon: tabIcon('path') }} />
      <Tabs.Screen name="reels" options={{ title: 'Reels', tabBarIcon: tabIcon('play') }} />
      <Tabs.Screen name="groups" options={{ title: 'Groups', tabBarIcon: tabIcon('people') }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: tabIcon('person') }} />
    </Tabs>
  );
}
