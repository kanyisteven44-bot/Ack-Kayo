import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Avatar } from '../../src/components/common/Avatar';
import { theme } from '../../src/theme/theme';
import { demoDevotionals, demoEvents } from '../../src/lib/mockData';

const VerseCard = ({ verse = 'Psalm 23:1', text = 'The LORD is my shepherd...' }: any) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>Verse of the Day</Text>
    <Text style={styles.cardText}>"{text}" — {verse}</Text>
  </View>
);

const JourneyPreview = () => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>Today's Journey</Text>
    <Text style={styles.cardText}>Bible Reading ✓  Prayer ✓  Reflection ○</Text>
  </View>
);

export default function Home() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning, Asha 👋</Text>
        <Avatar name="Asha" />
      </View>

      <VerseCard />
      <JourneyPreview />

      <View style={{ marginTop: 20 }}>
        <Text style={styles.sectionTitle}>Upcoming</Text>
        {demoEvents.map((e) => (
          <View key={e.id} style={styles.eventCard}>
            <Text style={{ fontWeight: '700' }}>{e.title}</Text>
            <Text style={{ color: theme.colors.muted }}>{new Date(e.date).toLocaleString()} • {e.location}</Text>
          </View>
        ))}
      </View>

      <View style={{ marginTop: 20 }}>
        <Text style={styles.sectionTitle}>For you</Text>
        {demoDevotionals.map((d) => (
          <View key={d.id} style={styles.card}>
            <Text style={styles.cardTitle}>{d.title}</Text>
            <Text style={styles.cardText}>{d.scripture}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  greeting: { fontSize: 20, fontWeight: '800' },
  card: { backgroundColor: theme.colors.surface, padding: 16, borderRadius: 12, marginTop: 12 },
  cardTitle: { fontWeight: '700', marginBottom: 6 },
  cardText: { color: theme.colors.muted },
  sectionTitle: { fontWeight: '800', marginBottom: 8 },
  eventCard: { backgroundColor: theme.colors.surface, padding: 12, borderRadius: 10, marginTop: 8 }
});
