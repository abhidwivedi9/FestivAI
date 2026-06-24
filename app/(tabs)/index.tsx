import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const festivals = [
  { id: '1', name: 'Diwali', emoji: '🪔', color: '#FF6B35' },
  { id: '2', name: 'Raksha Bandhan', emoji: '🧡', color: '#E91E8C' },
  { id: '3', name: 'Birthday', emoji: '🎂', color: '#4CAF50' },
  { id: '4', name: 'Eid', emoji: '🌙', color: '#2196F3' },
  { id: '5', name: 'Holi', emoji: '🎨', color: '#9C27B0' },
  { id: '6', name: 'Annaprashan', emoji: '🍚', color: '#FF9800' },
  { id: '7', name: 'New Year', emoji: '🎆', color: '#F44336' },
  { id: '8', name: 'Wedding', emoji: '💍', color: '#795548' },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>FestivAI</Text>
        <Text style={styles.tagline}>Festival posters in seconds ✨</Text>
      </View>

      {/* Hindi + English toggle hint */}
      <View style={styles.langRow}>
        <Text style={styles.langText}>🇮🇳 Hindi & English supported</Text>
      </View>

      {/* Festival Grid */}
      <Text style={styles.sectionTitle}>Choose a Festival</Text>
      <View style={styles.grid}>
        {festivals.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.card, { backgroundColor: item.color }]}
            onPress={() => alert(`${item.name} templates coming soon!`)}
          >
            <Text style={styles.cardEmoji}>{item.emoji}</Text>
            <Text style={styles.cardName}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Bottom Note */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>More festivals coming soon 🎉</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#1a1a2e',
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FF6B35',
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 14,
    color: '#aaaaaa',
    marginTop: 4,
  },
  langRow: {
    backgroundColor: '#16213e',
    padding: 10,
    paddingHorizontal: 20,
  },
  langText: {
    color: '#ffffff',
    fontSize: 13,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    margin: 20,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 12,
  },
  card: {
    width: '46%',
    aspectRatio: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  cardEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  cardName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
  },
  footer: {
    padding: 30,
    alignItems: 'center',
  },
  footerText: {
    color: '#666666',
    fontSize: 13,
  },
});