import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const templates = [
  { id: '1', name: 'Golden Diya', hindi: 'सुनहरा दीया', bg: '#FF6B35', emoji: '🪔', desc: 'Classic golden diya design' },
  { id: '2', name: 'Rangoli Special', hindi: 'रंगोली स्पेशल', bg: '#E91E8C', emoji: '🎨', desc: 'Colorful rangoli pattern' },
  { id: '3', name: 'Lakshmi Puja', hindi: 'लक्ष्मी पूजा', bg: '#9C27B0', emoji: '🙏', desc: 'Traditional puja theme' },
  { id: '4', name: 'Family Wishes', hindi: 'परिवार की शुभकामनाएं', bg: '#FF9800', emoji: '👨‍👩‍👧‍👦', desc: 'Add your family photo' },
  { id: '5', name: 'Business Wishes', hindi: 'व्यापार शुभकामनाएं', bg: '#2196F3', emoji: '💼', desc: 'For shops and businesses' },
  { id: '6', name: 'Kids Special', hindi: 'बच्चों का दीवाली', bg: '#4CAF50', emoji: '✨', desc: 'Fun design for children' },
];

export default function DiwaliScreen() {
  const router = useRouter();

  const handleTemplate = (template: any) => {
    router.push({
      pathname: '/customize',
      params: {
        templateName: template.name,
        templateEmoji: template.emoji,
        templateColor: template.bg,
        templateHindi: template.hindi,
      },
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>🪔 Diwali Posters</Text>
        <Text style={styles.subtitle}>दीवाली पोस्टर</Text>
        <Text style={styles.count}>{templates.length} templates available</Text>
      </View>

      <View style={styles.freeRow}>
        <View style={styles.freeBadge}>
          <Text style={styles.freeText}>✅ 2 FREE downloads</Text>
        </View>
        <View style={styles.proBadge}>
          <Text style={styles.proText}>👑 Unlimited – ₹29</Text>
        </View>
      </View>

      <Text style={styles.sectionLabel}>Select a template:</Text>
      <View style={styles.grid}>
        {templates.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.card, { backgroundColor: item.bg }]}
            onPress={() => handleTemplate(item)}
          >
            <Text style={styles.cardEmoji}>{item.emoji}</Text>
            <Text style={styles.cardName}>{item.name}</Text>
            <Text style={styles.cardHindi}>{item.hindi}</Text>
            <Text style={styles.cardDesc}>{item.desc}</Text>
            <View style={styles.selectBtn}>
              <Text style={styles.selectText}>Select →</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Tap any template to customize 🎉</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  header: { paddingTop: 55, paddingBottom: 20, paddingHorizontal: 20, backgroundColor: '#1a1a2e' },
  backBtn: { marginBottom: 12 },
  backText: { color: '#FF6B35', fontSize: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#ffffff' },
  subtitle: { fontSize: 16, color: '#FF6B35', marginTop: 2 },
  count: { fontSize: 13, color: '#888888', marginTop: 6 },
  freeRow: { flexDirection: 'row', gap: 10, padding: 16, paddingHorizontal: 20 },
  freeBadge: { backgroundColor: '#1a3a1a', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, borderWidth: 1, borderColor: '#4CAF50' },
  freeText: { color: '#4CAF50', fontSize: 13, fontWeight: '600' },
  proBadge: { backgroundColor: '#3a2a00', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, borderWidth: 1, borderColor: '#FF9800' },
  proText: { color: '#FF9800', fontSize: 13, fontWeight: '600' },
  sectionLabel: { color: '#aaaaaa', fontSize: 14, paddingHorizontal: 20, marginBottom: 12 },
  grid: { paddingHorizontal: 12, gap: 12 },
  card: { borderRadius: 16, padding: 20, marginBottom: 4 },
  cardEmoji: { fontSize: 44, marginBottom: 8 },
  cardName: { fontSize: 20, fontWeight: 'bold', color: '#ffffff' },
  cardHindi: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  cardDesc: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 6 },
  selectBtn: { marginTop: 14, backgroundColor: 'rgba(0,0,0,0.25)', borderRadius: 10, paddingVertical: 8, paddingHorizontal: 16, alignSelf: 'flex-start' },
  selectText: { color: '#ffffff', fontWeight: '600', fontSize: 14 },
  footer: { padding: 30, alignItems: 'center' },
  footerText: { color: '#666666', fontSize: 13 },
});