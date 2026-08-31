import React from 'react';
import { View, Text, FlatList } from 'react-native';

const groups = [
  { id: '1', name: 'Cathedral Youth' },
  { id: '2', name: 'ACK University Fellowship' }
];

export default function Groups() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: '700' }}>My Groups</Text>
      <FlatList data={groups} keyExtractor={(g) => g.id} renderItem={({ item }) => <Text style={{ padding: 12 }}>{item.name}</Text>} />
    </View>
  );
}
