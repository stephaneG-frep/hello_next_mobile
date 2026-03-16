import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Texte'>;
};

type ConversionType =
  | 'base64-encode' | 'base64-decode'
  | 'hex-encode' | 'hex-decode'
  | 'binary-encode' | 'binary-decode'
  | 'url-encode' | 'url-decode'
  | 'html-encode' | 'html-decode'
  | 'json-prettify' | 'json-minify'
  | 'uppercase' | 'lowercase'
  | 'reverse' | 'camel-case' | 'kebab-case' | 'snake-case'
  | 'rot13';

type Mode = 'developpeur' | 'hacker' | 'etudiant';

const modeLabels: Record<Mode, string> = {
  developpeur: '👨‍💻 Développeur',
  hacker: '🕵️ Hacker',
  etudiant: '🎓 Étudiant',
};

const conversionLabels: Record<ConversionType, string> = {
  'base64-encode': 'Base64 → Encoder',
  'base64-decode': 'Base64 → Décoder',
  'hex-encode': 'Hexadécimal → Encoder',
  'hex-decode': 'Hexadécimal → Décoder',
  'binary-encode': 'Binaire → Encoder',
  'binary-decode': 'Binaire → Décoder',
  'url-encode': 'URL → Encoder',
  'url-decode': 'URL → Décoder',
  'html-encode': 'HTML → Encoder',
  'html-decode': 'HTML → Décoder',
  'json-prettify': 'JSON → Formater',
  'json-minify': 'JSON → Minifier',
  'uppercase': 'Majuscules',
  'lowercase': 'Minuscules',
  'reverse': 'Inverser',
  'camel-case': 'camelCase',
  'kebab-case': 'kebab-case',
  'snake-case': 'snake_case',
  'rot13': 'ROT13',
};

const conversionsByMode: Record<Mode, ConversionType[]> = {
  developpeur: [
    'base64-encode', 'base64-decode',
    'hex-encode', 'hex-decode',
    'url-encode', 'url-decode',
    'html-encode', 'html-decode',
    'json-prettify', 'json-minify',
    'uppercase', 'lowercase',
    'camel-case', 'kebab-case', 'snake-case',
  ],
  hacker: [
    'base64-encode', 'base64-decode',
    'hex-encode', 'hex-decode',
    'binary-encode', 'binary-decode',
    'url-encode', 'url-decode',
    'rot13',
  ],
  etudiant: [
    'base64-encode', 'base64-decode',
    'hex-encode', 'hex-decode',
    'binary-encode', 'binary-decode',
    'url-encode', 'url-decode',
    'uppercase', 'lowercase',
    'reverse',
  ],
};

const explanations: Partial<Record<ConversionType, { title: string; description: string; example: string }>> = {
  'base64-encode': {
    title: 'Encodage Base64',
    description: "Base64 convertit les données binaires en texte ASCII. Chaque groupe de 3 bytes est converti en 4 caractères. Utilisé pour transmettre des données via HTTP.",
    example: '"Hello" → "SGVsbG8="',
  },
  'base64-decode': {
    title: 'Décodage Base64',
    description: "Le décodage Base64 convertit les données encodées vers leur forme originale.",
    example: '"SGVsbG8=" → "Hello"',
  },
  'hex-encode': {
    title: 'Encodage Hexadécimal',
    description: "L'hexadécimal représente chaque caractère par deux chiffres (0-9, A-F). Couramment utilisé en développement.",
    example: '"A" → "41"',
  },
  'hex-decode': {
    title: 'Décodage Hexadécimal',
    description: "Le décodage hexadécimal convertit les données hex vers leur forme texte originale.",
    example: '"41" → "A"',
  },
  'binary-encode': {
    title: 'Encodage Binaire',
    description: "L'encodage binaire représente chaque caractère par sa valeur binaire sur 8 bits.",
    example: '"A" → "01000001"',
  },
  'binary-decode': {
    title: 'Décodage Binaire',
    description: "Le décodage binaire convertit les chaînes binaires vers leur représentation texte.",
    example: '"01000001" → "A"',
  },
  'url-encode': {
    title: 'Encodage URL',
    description: "L'encodage URL remplace les caractères spéciaux par leur code hex précédé de %. Un espace devient %20.",
    example: '"hello world" → "hello%20world"',
  },
  'url-decode': {
    title: 'Décodage URL',
    description: "Le décodage URL convertit les séquences %XX vers leurs caractères originaux.",
    example: '"hello%20world" → "hello world"',
  },
  'rot13': {
    title: 'ROT13',
    description: "ROT13 décale chaque lettre de 13 positions. Appliquer ROT13 deux fois donne le texte original.",
    example: '"Hello" → "Uryyb"',
  },
};

function convertText(input: string, type: ConversionType): string {
  try {
    switch (type) {
      case 'base64-encode':
        return btoa(
          encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, (_, p1) =>
            String.fromCharCode(parseInt(p1, 16))
          )
        );
      case 'base64-decode':
        try {
          return decodeURIComponent(
            atob(input).split('').map(c =>
              '%' + c.charCodeAt(0).toString(16).padStart(2, '0')
            ).join('')
          );
        } catch { return 'Erreur : texte Base64 invalide'; }
      case 'hex-encode':
        return Array.from(input).map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' ');
      case 'hex-decode':
        try {
          return input.replace(/\s+/g, '').match(/.{1,2}/g)
            ?.map(hex => String.fromCharCode(parseInt(hex, 16))).join('') || '';
        } catch { return 'Erreur : texte hexadécimal invalide'; }
      case 'binary-encode':
        return Array.from(input).map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
      case 'binary-decode':
        try {
          return input.replace(/\s+/g, '').match(/.{1,8}/g)
            ?.map(bin => String.fromCharCode(parseInt(bin, 2))).join('') || '';
        } catch { return 'Erreur : texte binaire invalide'; }
      case 'url-encode':
        return encodeURIComponent(input);
      case 'url-decode':
        try { return decodeURIComponent(input); }
        catch { return 'Erreur : URL encodée invalide'; }
      case 'html-encode':
        return input
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#039;');
      case 'html-decode':
        return input
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/&#039;/g, "'");
      case 'json-prettify':
        try { return JSON.stringify(JSON.parse(input), null, 2); }
        catch { return 'Erreur : JSON invalide'; }
      case 'json-minify':
        try { return JSON.stringify(JSON.parse(input)); }
        catch { return 'Erreur : JSON invalide'; }
      case 'uppercase':
        return input.toUpperCase();
      case 'lowercase':
        return input.toLowerCase();
      case 'reverse':
        return input.split('').reverse().join('');
      case 'camel-case':
        return input
          .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
            index === 0 ? word.toLowerCase() : word.toUpperCase())
          .replace(/\s+/g, '');
      case 'kebab-case':
        return input
          .replace(/([a-z])([A-Z])/g, '$1-$2')
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^\w\-]/g, '');
      case 'snake-case':
        return input
          .replace(/([a-z])([A-Z])/g, '$1_$2')
          .toLowerCase()
          .replace(/\s+/g, '_')
          .replace(/[^\w_]/g, '');
      case 'rot13':
        return input.replace(/[a-zA-Z]/g, (char) => {
          const code = char.charCodeAt(0);
          const base = code >= 97 ? 97 : 65;
          return String.fromCharCode(((code - base + 13) % 26) + base);
        });
      default:
        return '';
    }
  } catch (e) {
    return `Erreur : ${e instanceof Error ? e.message : 'Erreur inconnue'}`;
  }
}

export default function TexteScreen({ navigation }: Props) {
  const [mode, setMode] = useState<Mode>('developpeur');
  const [conversionType, setConversionType] = useState<ConversionType>('base64-encode');
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    const available = conversionsByMode[newMode];
    if (!available.includes(conversionType)) {
      setConversionType(available[0]);
    }
    setShowExplanation(false);
  };

  const handleConvert = () => {
    if (!inputText.trim()) return;
    setOutputText(convertText(inputText, conversionType));
  };

  const copyToClipboard = async (text: string) => {
    if (!text) return;
    await Clipboard.setStringAsync(text);
    Alert.alert('Copié', 'Texte copié dans le presse-papiers');
  };

  const explanation = explanations[conversionType];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.title}>Convertisseur de Texte</Text>

        {/* Mode selector */}
        <View style={styles.modeRow}>
          {(['developpeur', 'hacker', 'etudiant'] as Mode[]).map((m) => (
            <Pressable
              key={m}
              style={[styles.modeBtn, mode === m && styles.modeBtnActive]}
              onPress={() => handleModeChange(m)}
            >
              <Text style={[styles.modeBtnText, mode === m && styles.modeBtnTextActive]}>
                {modeLabels[m]}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Input */}
        <View style={styles.fieldHeader}>
          <Text style={styles.label}>Texte d'entrée</Text>
          <Pressable onPress={() => copyToClipboard(inputText)}>
            <Text style={styles.copyBtn}>📋 Copier</Text>
          </Pressable>
        </View>
        <TextInput
          style={styles.textarea}
          value={inputText}
          onChangeText={setInputText}
          multiline
          numberOfLines={5}
          placeholder="Entrez votre texte ici..."
          placeholderTextColor="#4a5a7a"
          textAlignVertical="top"
        />

        {/* Output */}
        <View style={styles.fieldHeader}>
          <Text style={styles.label}>Résultat</Text>
          <Pressable onPress={() => copyToClipboard(outputText)}>
            <Text style={styles.copyBtn}>📋 Copier</Text>
          </Pressable>
        </View>
        <View style={styles.outputBox}>
          <Text style={styles.outputText} selectable>
            {outputText || 'Le résultat apparaîtra ici...'}
          </Text>
        </View>

        {/* Conversion type selector */}
        <View style={styles.fieldHeader}>
          <Text style={styles.label}>Type de conversion</Text>
          {explanation && (
            <Pressable
              style={styles.explainBtn}
              onPress={() => setShowExplanation(!showExplanation)}
            >
              <Text style={styles.explainBtnText}>
                💡 {showExplanation ? 'Masquer' : 'Expliquer'}
              </Text>
            </Pressable>
          )}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.conversionScroll}>
          <View style={styles.conversionList}>
            {conversionsByMode[mode].map((type) => (
              <Pressable
                key={type}
                style={[styles.convBtn, conversionType === type && styles.convBtnActive]}
                onPress={() => { setConversionType(type); setShowExplanation(false); }}
              >
                <Text style={[styles.convBtnText, conversionType === type && styles.convBtnTextActive]}>
                  {conversionLabels[type]}
                </Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>

        {/* Explanation panel */}
        {showExplanation && explanation && (
          <View style={styles.explanationBox}>
            <Text style={styles.explanationTitle}>{explanation.title}</Text>
            <Text style={styles.explanationDesc}>{explanation.description}</Text>
            <Text style={styles.explanationExample}>Exemple : {explanation.example}</Text>
          </View>
        )}

        {/* Convert button */}
        <Pressable style={styles.convertBtn} onPress={handleConvert}>
          <Text style={styles.convertBtnText}>Convertir</Text>
        </Pressable>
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
    marginBottom: 20,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 8,
    backgroundColor: '#2d3855',
    borderRadius: 10,
    alignItems: 'center',
  },
  modeBtnActive: { backgroundColor: '#818cf8' },
  modeBtnText: { fontSize: 11, fontWeight: '600', color: '#94a3b8' },
  modeBtnTextActive: { color: '#fff' },
  fieldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: { fontSize: 13, fontWeight: '600', color: '#94a3b8' },
  copyBtn: { fontSize: 13, color: '#818cf8', fontWeight: '600' },
  textarea: {
    backgroundColor: '#2d3855',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: '#e2e8f0',
    minHeight: 120,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#3a4a6b',
  },
  outputBox: {
    backgroundColor: '#1e2540',
    borderRadius: 12,
    padding: 14,
    minHeight: 100,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#3a4a6b',
  },
  outputText: {
    fontSize: 13,
    color: '#e2e8f0',
    fontFamily: 'monospace',
  },
  explainBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#4ade80',
    borderRadius: 20,
  },
  explainBtnText: { fontSize: 13, color: '#fff', fontWeight: '600' },
  conversionScroll: { marginBottom: 12 },
  conversionList: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 4,
  },
  convBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#2d3855',
    borderRadius: 20,
  },
  convBtnActive: { backgroundColor: '#818cf8' },
  convBtnText: { fontSize: 12, fontWeight: '600', color: '#94a3b8' },
  convBtnTextActive: { color: '#fff' },
  explanationBox: {
    backgroundColor: '#1a3a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#166534',
  },
  explanationTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4ade80',
    marginBottom: 6,
  },
  explanationDesc: {
    fontSize: 13,
    color: '#86efac',
    marginBottom: 8,
    lineHeight: 18,
  },
  explanationExample: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#4ade80',
    backgroundColor: '#0f2a1a',
    padding: 8,
    borderRadius: 6,
  },
  convertBtn: {
    backgroundColor: '#818cf8',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  convertBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
