import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function CustomizeScreen() {
  const router = useRouter();
  const { templateName, templateEmoji, templateColor, templateHindi } = useLocalSearchParams();
  const [name, setName] = useState('');
  const [language, setLanguage] = useState<'english' | 'hindi'>('english');

  const wishMessages = {
    english: `Wishing you and your family a very Happy Diwali! 🪔\nMay this festival bring joy, peace and prosperity.\n\n- ${name || 'Your Name'}`,
    hindi: `आपको और आपके परिवार को दीपावली की हार्दिक शुभकामनाएं! 🪔\nयह त्योहार आपके जीवन में खुशियां लाए।\n\n- ${name || 'आपका नाम'}`,
  };

  const handleGenerate = () => {
    if (!name.trim()) {
      Alert.alert('Enter your name', 'Please enter your name to generate the poster');
      return;
    }
    Alert.alert(
      '🎉 Poster Ready!',
      `Your ${templateName} poster with name "${name}" is ready!\n\nDownload feature coming next!`,
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: templateColor as string || '#FF6B35' }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerEmoji}>{templateEmoji}</Text>
        <Text style={styles.headerTitle}>{templateName}</Text>
        <Text style={styles.headerHindi}>{templateHindi}</Text>
      </View>

      <View style={styles.body}>

        {/* Language Toggle */}
        <Text style={styles.label}>Choose Language / भाषा चुनें</Text>
        <View style={styles.langToggle}>
          <TouchableOpacity
            style={[styles.langBtn, language === 'english' && styles.langBtnActive]}
            onPress={() => setLanguage('english')}
          >
            <Text style={[styles.langBtnText, language === 'english' && styles.langBtnTextActive]}>
              English
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.langBtn, language === 'hindi' && styles.langBtnActive]}
            onPress={() => setLanguage('hindi')}
          >
            <Text style={[styles.langBtnText, language === 'hindi' && styles.langBtnTextActive]}>
              हिंदी
            </Text>
          </TouchableOpacity>
        </View>

        {/* Name Input */}
        <Text style={styles.label}>Your Name / आपका नाम</Text>
        <TextInput
          style={styles.input}
          placeholder={language === 'english' ? 'Enter your name...' : 'अपना नाम लिखें...'}
          placeholderTextColor="#666"
          value={name}
          onChangeText={setName}
          maxLength={30}
        />

        {/* Live Preview */}
        <Text style={styles.label}>Live Preview / झलक</Text>
        <View style={[styles.posterPreview, { borderColor: templateColor as string || '#FF6B35' }]}>
          <Text style={styles.previewEmoji}>{templateEmoji}</Text>
          <Text style={styles.previewFestival}>
            {language === 'english' ? 'Happy Diwali! 🪔' : 'शुभ दीपावली! 🪔'}
          </Text>
          <Text style={styles.previewMessage}>{wishMessages[language]}</Text>
          <View style={[styles.previewFooter, { backgroundColor: templateColor as string || '#FF6B35' }]}>
            <Text style={styles.previewFooterText}>Made with FestivAI ✨</Text>
          </View>
        </View>

        {/* Generate Button */}
        <TouchableOpacity style={styles.generateBtn} onPress={handleGenerate}>
          <Text style={styles.generateText}>✨ Generate Poster</Text>
        </TouchableOpacity>

        {/* Free vs Paid */}
        <View style={styles.pricingBox}>
          <Text style={styles.pricingTitle}>Download Options</Text>
          <View style={styles.pricingRow}>
            <View style={styles.pricingFree}>
              <Text style={styles.pricingFreeTitle}>FREE</Text>
              <Text style={styles.pricingFreeDesc}>With watermark{'\n'}2 downloads/day</Text>
            </View>
            <View style={styles.pricingPaid}>
              <Text style={styles.pricingPaidTitle}>₹29</Text>
              <Text style={styles.pricingPaidDesc}>No watermark{'\n'}HD quality</Text>
            </View>
          </View>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  header: { paddingTop: 55, paddingBottom: 24, paddingHorizontal: 20 },
  backBtn: { marginBottom: 16 },
  backText: { color: 'rgba(255,255,255,0.9)', fontSize: 16 },
  headerEmoji: { fontSize: 48, marginBottom: 8 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#ffffff' },
  headerHindi: { fontSize: 15, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  body: { padding: 20 },
  label: { color: '#aaaaaa', fontSize: 13, marginBottom: 8, marginTop: 20 },
  langToggle: { flexDirection: 'row', gap: 10 },
  langBtn: { flex: 1, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#333', alignItems: 'center' },
  langBtnActive: { backgroundColor: '#FF6B35', borderColor: '#FF6B35' },
  langBtnText: { color: '#888', fontWeight: '600' },
  langBtnTextActive: { color: '#ffffff' },
  input: { backgroundColor: '#1a1a1a', borderWidth: 1, borderColor: '#333', borderRadius: 12, padding: 14, color: '#ffffff', fontSize: 16 },
  posterPreview: { backgroundColor: '#1a1a1a', borderRadius: 16, borderWidth: 2, padding: 20, alignItems: 'center', marginTop: 4, overflow: 'hidden' },
  previewEmoji: { fontSize: 50, marginBottom: 10 },
  previewFestival: { fontSize: 22, fontWeight: 'bold', color: '#ffffff', textAlign: 'center' },
  previewMessage: { fontSize: 13, color: '#cccccc', textAlign: 'center', marginTop: 10, lineHeight: 20 },
  previewFooter: { marginTop: 16, paddingVertical: 6, paddingHorizontal: 20, borderRadius: 20 },
  previewFooterText: { color: '#ffffff', fontSize: 11, fontWeight: '600' },
  generateBtn: { backgroundColor: '#FF6B35', borderRadius: 14, padding: 16, alignItems: 'center', marginTop: 24 },
  generateText: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
  pricingBox: { backgroundColor: '#1a1a1a', borderRadius: 16, padding: 16, marginTop: 20 },
  pricingTitle: { color: '#ffffff', fontWeight: '600', fontSize: 15, marginBottom: 12 },
  pricingRow: { flexDirection: 'row', gap: 10 },
  pricingFree: { flex: 1, backgroundColor: '#1a3a1a', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#4CAF50' },
  pricingFreeTitle: { color: '#4CAF50', fontWeight: 'bold', fontSize: 16 },
  pricingFreeDesc: { color: '#888', fontSize: 12, marginTop: 4, lineHeight: 18 },
  pricingPaid: { flex: 1, backgroundColor: '#3a2a00', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#FF9800' },
  pricingPaidTitle: { color: '#FF9800', fontWeight: 'bold', fontSize: 16 },
  pricingPaidDesc: { color: '#888', fontSize: 12, marginTop: 4, lineHeight: 18 },
});