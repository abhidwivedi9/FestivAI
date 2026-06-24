import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const festivals = [
  { id: '1', name: 'Diwali', emoji: '🪔', color: '#FF6B35', route: '/diwali' },
  { id: '2', name: 'Raksha Bandhan', emoji: '🧡', color: '#E91E8C', route: null },
  { id: '3', name: 'Birthday', emoji: '🎂', color: '#4CAF50', route: null },
  { id: '4', name: 'Eid', emoji: '🌙', color: '#2196F3', route: null },
  { id: '5', name: 'Holi', emoji: '🎨', color: '#9C27B0', route: null },
  { id: '6', name: 'Annaprashan', emoji: '🍚', color: '#FF9800', route: null },
  { id: '7', name: 'New Year', emoji: '🎆', color: '#F44336', route: null },
  { id: '8', name: 'Wedding', emoji: '💍', color: '#795548', route: null },
];

export default function HomeScreen() {
  const router = useRouter();

  const handlePress = (item: any) => {
    if (item.route) {
      router.push(item.route);
    } else {
      alert(`${item.name} templates coming soon!`);
    }
  };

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
            onPress={() => handlePress(item)}
          >
            <Text style={styles.cardEmoji}>{item.emoji}</Text>
            <Text style={styles.cardName}>{item.name}</Text>
            {item.route && (
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>LIVE ✓</Text>
              </View>
            )}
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
  newBadge: {
    marginTop: 6,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  newBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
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