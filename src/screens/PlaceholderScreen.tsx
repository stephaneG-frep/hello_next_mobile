import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Convertisseur' | 'Couleurs' | 'Texte' | 'Traducteur' | 'Correcteur' | 'QRCode'
>;

export default function PlaceholderScreen({ navigation, route }: Props) {
  const title = route.params?.title ?? 'Application';
  return (
    <View style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>
      <View style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.placeholder}>
          Cette fonctionnalité sera bientôt disponible.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 16,
  },
  backButton: {
    padding: 12,
    marginBottom: 16,
  },
  backText: {
    fontSize: 16,
    color: '#64748b',
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  placeholder: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
});
