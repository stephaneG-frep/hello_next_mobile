import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Traducteur'>;
};

const LANGUAGES = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'Anglais' },
  { code: 'es', label: 'Espagnol' },
  { code: 'de', label: 'Allemand' },
  { code: 'it', label: 'Italien' },
  { code: 'pt', label: 'Portugais' },
  { code: 'nl', label: 'Néerlandais' },
  { code: 'pl', label: 'Polonais' },
  { code: 'ru', label: 'Russe' },
  { code: 'ro', label: 'Roumain' },
];

export default function TraducteurScreen({ navigation }: Props) {
  const [from, setFrom] = useState('fr');
  const [to, setTo] = useState('en');
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [pickingFrom, setPickingFrom] = useState(false);
  const [pickingTo, setPickingTo] = useState(false);

  const translate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult('');
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(input)}&langpair=${from}|${to}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.responseStatus === 200) {
        setResult(data.responseData.translatedText);
      } else {
        Alert.alert('Erreur', 'Traduction indisponible pour le moment.');
      }
    } catch {
      Alert.alert('Erreur', 'Vérifiez votre connexion internet.');
    } finally {
      setLoading(false);
    }
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
    setInput(result);
    setResult('');
  };

  const getLangLabel = (code: string) => LANGUAGES.find((l) => l.code === code)?.label ?? code;

  const LangPicker = ({
    active,
    value,
    onSelect,
    onClose,
  }: {
    active: boolean;
    value: string;
    onSelect: (code: string) => void;
    onClose: () => void;
  }) => (
    active ? (
      <View style={styles.picker}>
        {LANGUAGES.map((lang) => (
          <Pressable
            key={lang.code}
            style={[styles.pickerItem, lang.code === value && styles.pickerItemActive]}
            onPress={() => { onSelect(lang.code); onClose(); }}
          >
            <Text style={[styles.pickerItemText, lang.code === value && styles.pickerItemTextActive]}>
              {lang.label}
            </Text>
          </Pressable>
        ))}
      </View>
    ) : null
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.title}>Traducteur</Text>

        <View style={styles.langRow}>
          <Pressable
            style={styles.langBtn}
            onPress={() => { setPickingFrom(!pickingFrom); setPickingTo(false); }}
          >
            <Text style={styles.langBtnText}>{getLangLabel(from)}</Text>
            <Text style={styles.chevron}>▾</Text>
          </Pressable>

          <Pressable style={styles.swapBtn} onPress={swap}>
            <Text style={styles.swapText}>⇄</Text>
          </Pressable>

          <Pressable
            style={styles.langBtn}
            onPress={() => { setPickingTo(!pickingTo); setPickingFrom(false); }}
          >
            <Text style={styles.langBtnText}>{getLangLabel(to)}</Text>
            <Text style={styles.chevron}>▾</Text>
          </Pressable>
        </View>

        <LangPicker
          active={pickingFrom}
          value={from}
          onSelect={setFrom}
          onClose={() => setPickingFrom(false)}
        />
        <LangPicker
          active={pickingTo}
          value={to}
          onSelect={setTo}
          onClose={() => setPickingTo(false)}
        />

        <TextInput
          style={styles.textarea}
          value={input}
          onChangeText={setInput}
          multiline
          numberOfLines={4}
          placeholder="Texte à traduire..."
          placeholderTextColor="#4a5a7a"
          textAlignVertical="top"
        />

        <Pressable
          style={({ pressed }) => [styles.translateBtn, pressed && { opacity: 0.85 }]}
          onPress={translate}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.translateBtnText}>Traduire</Text>
          }
        </Pressable>

        {result !== '' && (
          <View style={styles.resultBox}>
            <Text style={styles.resultText} selectable>{result}</Text>
            <Pressable
              onPress={async () => {
                await Clipboard.setStringAsync(result);
                Alert.alert('Copié', 'Traduction copiée');
              }}
            >
              <Text style={styles.copyBtn}>Copier</Text>
            </Pressable>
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
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  langBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2d3855',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  langBtnText: { fontSize: 15, fontWeight: '600', color: '#e2e8f0' },
  chevron: { fontSize: 12, color: '#94a3b8' },
  swapBtn: {
    backgroundColor: '#2dd4bf',
    borderRadius: 10,
    padding: 10,
  },
  swapText: { fontSize: 18, color: '#fff' },
  picker: {
    backgroundColor: '#2d3855',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#3a4a6b',
    overflow: 'hidden',
  },
  pickerItem: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  pickerItemActive: { backgroundColor: '#2dd4bf' },
  pickerItemText: { fontSize: 14, color: '#94a3b8' },
  pickerItemTextActive: { color: '#fff', fontWeight: '600' },
  textarea: {
    backgroundColor: '#2d3855',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#e2e8f0',
    minHeight: 100,
    marginTop: 12,
    marginBottom: 16,
  },
  translateBtn: {
    backgroundColor: '#2dd4bf',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  translateBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  resultBox: {
    backgroundColor: '#1a3040',
    borderRadius: 16,
    padding: 16,
  },
  resultText: { fontSize: 16, color: '#e2e8f0', marginBottom: 12 },
  copyBtn: { fontSize: 14, color: '#2dd4bf', fontWeight: '600', textAlign: 'right' },
});
