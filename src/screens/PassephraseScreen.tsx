import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Passephrase'>;
};

const wordList = [
  'chat', 'chien', 'maison', 'jardin', 'arbre', 'fleur', 'soleil', 'lune',
  'étoile', 'voiture', 'livre', 'porte', 'fenêtre', 'table', 'chaise',
  'montagne', 'rivière', 'océan', 'plage', 'forêt', 'ville', 'rue', 'parc',
  'manger', 'boire', 'dormir', 'lire', 'écrire', 'jouer', 'courir', 'marcher',
  'rouge', 'bleu', 'vert', 'jaune', 'orange', 'violet', 'rose', 'noir', 'blanc',
  'pomme', 'banane', 'fraise', 'cerise', 'raisin', 'tomate', 'carotte',
  'bateau', 'train', 'avion', 'vélo', 'bus', 'moto', 'oiseau', 'poisson',
  'café', 'thé', 'eau', 'lait', 'jus', 'pain', 'fromage', 'beurre',
  'ami', 'famille', 'père', 'mère', 'frère', 'sœur', 'enfant', 'bébé',
  'école', 'classe', 'cahier', 'stylo', 'crayon', 'jour', 'nuit', 'matin',
];

export default function PassephraseScreen({ navigation }: Props) {
  const [passphrase, setPassphrase] = useState('');
  const [wordCount, setWordCount] = useState(4);

  const generatePassphrase = () => {
    const words: string[] = [];
    const availableWords = [...wordList];

    for (let i = 0; i < wordCount; i++) {
      const randomIndex = Math.floor(Math.random() * availableWords.length);
      words.push(availableWords[randomIndex]);
      availableWords.splice(randomIndex, 1);
    }

    setPassphrase(words.join(' '));
  };

  const copyToClipboard = async () => {
    if (passphrase) {
      await Clipboard.setStringAsync(passphrase);
      Alert.alert('Copié', 'Phrase de passe copiée dans le presse-papiers !');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.title}>Générateur de Phrase de Passe</Text>

        <View style={styles.config}>
          <Text style={styles.label}>Nombre de mots : {wordCount}</Text>
          <View style={styles.controls}>
            <Pressable
              style={[styles.controlBtn, wordCount <= 4 && styles.controlBtnDisabled]}
              onPress={() => setWordCount(Math.max(4, wordCount - 1))}
              disabled={wordCount <= 4}
            >
              <Text style={styles.controlBtnText}>−</Text>
            </Pressable>
            <View style={styles.slider}>
              <View
                style={[styles.sliderFill, { width: `${((wordCount - 4) / 1) * 100}%` }]}
              />
            </View>
            <Pressable
              style={[styles.controlBtn, wordCount >= 5 && styles.controlBtnDisabled]}
              onPress={() => setWordCount(Math.min(5, wordCount + 1))}
              disabled={wordCount >= 5}
            >
              <Text style={styles.controlBtnText}>+</Text>
            </Pressable>
          </View>
          <Text style={styles.hint}>Entre 4 et 5 mots</Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.generateBtn, pressed && styles.btnPressed]}
          onPress={generatePassphrase}
        >
          <Text style={styles.generateBtnText}>Générer une phrase de passe</Text>
        </Pressable>

        {passphrase ? (
          <View style={styles.result}>
            <View style={styles.passphraseBox}>
              <Text style={styles.passphraseText}>{passphrase}</Text>
            </View>
            <Pressable
              style={({ pressed }) => [styles.copyBtn, pressed && styles.btnPressed]}
              onPress={copyToClipboard}
            >
              <Text style={styles.copyBtnText}>Copier dans le presse-papiers</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a2035',
  },
  content: {
    padding: 16,
    paddingBottom: 48,
  },
  backButton: {
    padding: 12,
    marginBottom: 16,
  },
  backText: {
    fontSize: 16,
    color: '#94a3b8',
  },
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
  config: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#cbd5e1',
    marginBottom: 12,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  controlBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#2d3855',
    borderRadius: 8,
  },
  controlBtnDisabled: {
    opacity: 0.4,
  },
  controlBtnText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e2e8f0',
  },
  slider: {
    flex: 1,
    height: 12,
    backgroundColor: '#2d3855',
    borderRadius: 6,
    overflow: 'hidden',
  },
  sliderFill: {
    height: '100%',
    backgroundColor: '#60a5fa',
  },
  hint: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 8,
    textAlign: 'center',
  },
  generateBtn: {
    backgroundColor: '#60a5fa',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  generateBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  btnPressed: {
    opacity: 0.85,
  },
  result: {
    marginTop: 8,
  },
  passphraseBox: {
    backgroundColor: '#2d3855',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  passphraseText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#e2e8f0',
    textAlign: 'center',
  },
  copyBtn: {
    backgroundColor: '#4ade80',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  copyBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
