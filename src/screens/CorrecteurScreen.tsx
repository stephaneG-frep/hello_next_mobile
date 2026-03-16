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
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Correcteur'>;
};

type LTMatch = {
  message: string;
  offset: number;
  length: number;
  replacements: { value: string }[];
  rule: { description: string };
};

const LANGUAGES = [
  { code: 'fr', label: 'Français' },
  { code: 'en-US', label: 'Anglais' },
  { code: 'es', label: 'Espagnol' },
  { code: 'de-DE', label: 'Allemand' },
  { code: 'it', label: 'Italien' },
  { code: 'pt-PT', label: 'Portugais' },
];

export default function CorrecteurScreen({ navigation }: Props) {
  const [text, setText] = useState('');
  const [lang, setLang] = useState('fr');
  const [matches, setMatches] = useState<LTMatch[]>([]);
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  const [pickingLang, setPickingLang] = useState(false);

  const check = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setMatches([]);
    setChecked(false);
    try {
      const res = await fetch('https://api.languagetool.org/v2/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `text=${encodeURIComponent(text)}&language=${lang}`,
      });
      const data = await res.json();
      setMatches(data.matches ?? []);
      setChecked(true);
    } catch {
      Alert.alert('Erreur', 'Vérifiez votre connexion internet.');
    } finally {
      setLoading(false);
    }
  };

  const getLangLabel = (code: string) => LANGUAGES.find((l) => l.code === code)?.label ?? code;

  const applyFix = (match: LTMatch) => {
    if (match.replacements.length === 0) return;
    const replacement = match.replacements[0].value;
    const newText = text.substring(0, match.offset) + replacement + text.substring(match.offset + match.length);
    setText(newText);
    setMatches([]);
    setChecked(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.title}>Correcteur</Text>

        <Pressable
          style={styles.langBtn}
          onPress={() => setPickingLang(!pickingLang)}
        >
          <Text style={styles.langBtnText}>{getLangLabel(lang)}</Text>
          <Text style={styles.chevron}>▾</Text>
        </Pressable>

        {pickingLang && (
          <View style={styles.picker}>
            {LANGUAGES.map((l) => (
              <Pressable
                key={l.code}
                style={[styles.pickerItem, l.code === lang && styles.pickerItemActive]}
                onPress={() => { setLang(l.code); setPickingLang(false); }}
              >
                <Text style={[styles.pickerText, l.code === lang && styles.pickerTextActive]}>
                  {l.label}
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        <TextInput
          style={styles.textarea}
          value={text}
          onChangeText={(t) => { setText(t); setChecked(false); setMatches([]); }}
          multiline
          numberOfLines={6}
          placeholder="Entrez votre texte à corriger..."
          placeholderTextColor="#4a5a7a"
          textAlignVertical="top"
        />

        <Pressable
          style={({ pressed }) => [styles.checkBtn, pressed && { opacity: 0.85 }]}
          onPress={check}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.checkBtnText}>Vérifier</Text>
          }
        </Pressable>

        {checked && (
          <View style={styles.results}>
            {matches.length === 0 ? (
              <View style={styles.noErrors}>
                <Text style={styles.noErrorsText}>Aucune erreur détectée</Text>
              </View>
            ) : (
              <>
                <Text style={styles.errorsCount}>{matches.length} erreur{matches.length > 1 ? 's' : ''} trouvée{matches.length > 1 ? 's' : ''}</Text>
                {matches.map((match, i) => (
                  <View key={i} style={styles.matchCard}>
                    <Text style={styles.matchWord}>
                      « {text.substring(match.offset, match.offset + match.length)} »
                    </Text>
                    <Text style={styles.matchMessage}>{match.message}</Text>
                    {match.replacements.length > 0 && (
                      <View style={styles.suggestions}>
                        {match.replacements.slice(0, 3).map((r, j) => (
                          <Pressable
                            key={j}
                            style={styles.suggestionBtn}
                            onPress={() => applyFix(match)}
                          >
                            <Text style={styles.suggestionText}>{r.value}</Text>
                          </Pressable>
                        ))}
                      </View>
                    )}
                  </View>
                ))}
              </>
            )}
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
  langBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2d3855',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 8,
  },
  langBtnText: { fontSize: 15, fontWeight: '600', color: '#e2e8f0' },
  chevron: { fontSize: 12, color: '#94a3b8' },
  picker: {
    backgroundColor: '#2d3855',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#3a4a6b',
    overflow: 'hidden',
  },
  pickerItem: { paddingHorizontal: 16, paddingVertical: 10 },
  pickerItemActive: { backgroundColor: '#f472b6' },
  pickerText: { fontSize: 14, color: '#94a3b8' },
  pickerTextActive: { color: '#fff', fontWeight: '600' },
  textarea: {
    backgroundColor: '#2d3855',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#e2e8f0',
    minHeight: 130,
    marginTop: 8,
    marginBottom: 16,
  },
  checkBtn: {
    backgroundColor: '#f472b6',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  checkBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  results: {},
  noErrors: {
    backgroundColor: '#1a3a2a',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  noErrorsText: { fontSize: 16, fontWeight: '600', color: '#4ade80' },
  errorsCount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f87171',
    marginBottom: 12,
  },
  matchCard: {
    backgroundColor: '#3a1a1a',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#f87171',
  },
  matchWord: { fontSize: 15, fontWeight: '700', color: '#f87171', marginBottom: 4 },
  matchMessage: { fontSize: 13, color: '#94a3b8', marginBottom: 8 },
  suggestions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  suggestionBtn: {
    backgroundColor: '#2d3855',
    borderWidth: 1,
    borderColor: '#f472b6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  suggestionText: { fontSize: 13, color: '#f472b6', fontWeight: '600' },
});
