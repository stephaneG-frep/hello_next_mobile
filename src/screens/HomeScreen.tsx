import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2 - 8; // 2 colonnes avec padding

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

interface AppCard {
  id: string;
  title: string;
  description: string;
  color: string;
  screen: keyof RootStackParamList;
}

const apps: AppCard[] = [
  {
    id: 'calculatrice',
    title: 'Calculatrice',
    description: 'Effectuez des calculs rapidement',
    color: '#fb923c',
    screen: 'Calculatrice',
  },
  {
    id: 'passephrase',
    title: 'Générateur de Passe',
    description: 'Phrase de passe sécurisée',
    color: '#60a5fa',
    screen: 'Passephrase',
  },
  {
    id: 'convertisseur',
    title: 'Convertisseur',
    description: 'Mètres, pouces, miles...',
    color: '#4ade80',
    screen: 'Convertisseur',
  },
  {
    id: 'couleurs',
    title: 'Sélecteur Couleurs',
    description: 'HEX, RGB, HSL',
    color: '#c084fc',
    screen: 'Couleurs',
  },
  {
    id: 'texte',
    title: 'Convertisseur Texte',
    description: 'Base64, Hex, JSON',
    color: '#818cf8',
    screen: 'Texte',
  },
  {
    id: 'traducteur',
    title: 'Traducteur',
    description: '10 langues européennes',
    color: '#2dd4bf',
    screen: 'Traducteur',
  },
  {
    id: 'correcteur',
    title: 'Correcteur',
    description: 'Orthographe et grammaire',
    color: '#f472b6',
    screen: 'Correcteur',
  },
  {
    id: 'qrcode',
    title: 'Générateur QR Code',
    description: 'QR code à partir d\'un email',
    color: '#fbbf24',
    screen: 'QRCode',
  },
];

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Bienvenue</Text>
        <Text style={styles.subtitle}>Choisissez une application</Text>
      </View>

      <View style={styles.grid}>
        {apps.map((app) => (
          <Pressable
            key={app.id}
            style={({ pressed }) => [
              styles.card,
              { backgroundColor: pressed ? '#2d3855' : '#242d42' },
            ]}
            onPress={() => navigation.navigate(app.screen)}
          >
            <View style={[styles.iconContainer, { backgroundColor: app.color }]}>
              <Text style={styles.iconText}>{app.title.charAt(0)}</Text>
            </View>
            <Text style={styles.cardTitle}>{app.title}</Text>
            <Text style={styles.cardDescription} numberOfLines={2}>
              {app.description}
            </Text>
          </Pressable>
        ))}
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
    padding: 24,
    paddingBottom: 48,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 16,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#e2e8f0',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#94a3b8',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    padding: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  iconText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e2e8f0',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#94a3b8',
  },
});
