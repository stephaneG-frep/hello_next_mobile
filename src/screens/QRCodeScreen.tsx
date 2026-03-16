import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  TextInput,
  Image,
  ActivityIndicator,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'QRCode'>;
};

type QRType = 'Email' | 'URL' | 'Texte';

export default function QRCodeScreen({ navigation }: Props) {
  const [type, setType] = useState<QRType>('Email');
  const [input, setInput] = useState('');
  const [qrData, setQrData] = useState('');
  const [loading, setLoading] = useState(false);

  const buildContent = (): string => {
    const value = input.trim();
    if (!value) return '';
    if (type === 'Email') return `mailto:${value}`;
    return value;
  };

  const generate = () => {
    const content = buildContent();
    if (!content) return;
    setLoading(true);
    setQrData(content);
  };

  const getPlaceholder = () => {
    if (type === 'Email') return 'exemple@domaine.com';
    if (type === 'URL') return 'https://exemple.com';
    return 'Votre texte ici...';
  };

  const qrUrl = qrData
    ? `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrData)}&margin=10`
    : null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.title}>Générateur QR Code</Text>

        <View style={styles.tabs}>
          {(['Email', 'URL', 'Texte'] as QRType[]).map((t) => (
            <Pressable
              key={t}
              style={[styles.tab, type === t && styles.tabActive]}
              onPress={() => { setType(t); setInput(''); setQrData(''); }}
            >
              <Text style={[styles.tabText, type === t && styles.tabTextActive]}>{t}</Text>
            </Pressable>
          ))}
        </View>

        <TextInput
          style={styles.input}
          value={input}
          onChangeText={(v) => { setInput(v); setQrData(''); }}
          placeholder={getPlaceholder()}
          placeholderTextColor="#4a5a7a"
          keyboardType={type === 'Email' ? 'email-address' : type === 'URL' ? 'url' : 'default'}
          autoCapitalize="none"
        />

        <Pressable
          style={({ pressed }) => [styles.generateBtn, pressed && { opacity: 0.85 }]}
          onPress={generate}
        >
          <Text style={styles.generateBtnText}>Générer le QR Code</Text>
        </Pressable>

        {qrUrl && (
          <View style={styles.qrContainer}>
            {loading && <ActivityIndicator color="#fbbf24" style={styles.loader} />}
            <Image
              source={{ uri: qrUrl }}
              style={styles.qrImage}
              onLoadStart={() => setLoading(true)}
              onLoadEnd={() => setLoading(false)}
              onError={() => setLoading(false)}
            />
            <View style={styles.qrDataBox}>
              <Text style={styles.qrDataLabel}>Contenu encodé</Text>
              <Text style={styles.qrDataText} selectable>{qrData}</Text>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a2035' },
  content: { padding: 16, paddingBottom: 48 },
  backButton: { padding: 12, marginBottom: 16 },
  backText: { fontSize: 16, color: '#94a3b8' },
  card: {
    backgroundColor: '#242d42',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#e2e8f0',
    textAlign: 'center',
    marginBottom: 24,
  },
  tabs: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: '#2d3855',
    borderRadius: 10,
    alignItems: 'center',
  },
  tabActive: { backgroundColor: '#fbbf24' },
  tabText: { fontSize: 14, fontWeight: '600', color: '#94a3b8' },
  tabTextActive: { color: '#fff' },
  input: {
    backgroundColor: '#2d3855',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#e2e8f0',
    marginBottom: 16,
  },
  generateBtn: {
    backgroundColor: '#fbbf24',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  generateBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  qrContainer: { alignItems: 'center' },
  loader: { position: 'absolute', zIndex: 1 },
  qrImage: {
    width: 250,
    height: 250,
    borderRadius: 12,
    backgroundColor: '#2d3855',
    marginBottom: 16,
  },
  qrDataBox: {
    width: '100%',
    backgroundColor: '#2d2a1a',
    borderRadius: 12,
    padding: 14,
  },
  qrDataLabel: { fontSize: 12, color: '#fbbf24', fontWeight: '600', marginBottom: 4 },
  qrDataText: { fontSize: 13, color: '#e2e8f0' },
});
