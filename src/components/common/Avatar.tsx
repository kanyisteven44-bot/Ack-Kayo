import React from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';

export const Avatar: React.FC<{ uri?: string; size?: number; name?: string }> = ({ uri, size = 40, name }) => {
  if (uri) return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  return (
    <View style={[styles.fallback, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={styles.text}>{name ? name.charAt(0) : 'A'}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  fallback: { backgroundColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
  text: { color: '#444', fontWeight: '700' }
});
