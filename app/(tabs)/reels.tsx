import React from 'react';
import { View, Text, FlatList } from 'react-native';

const mock = Array.from({ length: 5 }).map((_, i) => ({ id: String(i + 1), title: `Short testimony ${i + 1}` }));

export default function Reels() {
  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 12 }}>Reels — For You</Text>
      <FlatList data={mock} keyExtractor={(i) => i.id} renderItem={({ item }) => <Text style={{ padding: 12 }}>{item.title}</Text>} />
    </View>
  );
}
