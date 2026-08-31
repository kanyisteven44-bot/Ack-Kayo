import React from 'react';
import { View, Text, ScrollView } from 'react-native';

const stages = ['Discover', 'Belong', 'Grow', 'Build', 'Serve', 'Lead', 'Multiply'];

export default function Journey() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: '700' }}>Your Discipleship Journey</Text>
      {stages.map((s) => (
        <View key={s} style={{ padding: 12, marginTop: 12, backgroundColor: '#fff', borderRadius: 10 }}>
          <Text style={{ fontWeight: '700' }}>{s}</Text>
          <Text style={{ color: '#666', marginTop: 6 }}>Description for {s} stage.</Text>
        </View>
      ))}
    </ScrollView>
  );
}
