import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  TextInput,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Convertisseur'>;
};

type Category = 'Longueur' | 'Masse' | 'Température';

const units: Record<Category, string[]> = {
  Longueur: ['m', 'cm', 'km', 'in', 'ft', 'mi'],
  Masse: ['kg', 'g', 'lb', 'oz'],
  Température: ['°C', '°F', 'K'],
};

function toBase(value: number, unit: string): number {
  switch (unit) {
    case 'cm': return value / 100;
    case 'km': return value * 1000;
    case 'in': return value * 0.0254;
    case 'ft': return value * 0.3048;
    case 'mi': return value * 1609.344;
    case 'g':  return value / 1000;
    case 'lb': return value * 0.453592;
    case 'oz': return value * 0.0283495;
    case '°F': return (value - 32) / 1.8;
    case 'K':  return value - 273.15;
    default:   return value;
  }
}

function fromBase(value: number, unit: string): number {
  switch (unit) {
    case 'cm': return value * 100;
    case 'km': return value / 1000;
    case 'in': return value / 0.0254;
    case 'ft': return value / 0.3048;
    case 'mi': return value / 1609.344;
    case 'g':  return value * 1000;
    case 'lb': return value / 0.453592;
    case 'oz': return value / 0.0283495;
    case '°F': return value * 1.8 + 32;
    case 'K':  return value + 273.15;
    default:   return value;
  }
}

function convert(value: number, from: string, to: string): number {
  if (from === to) return value;
  const base = toBase(value, from);
  return fromBase(base, to);
}

export default function ConvertisseurScreen({ navigation }: Props) {
  const [category, setCategory] = useState<Category>('Longueur');
  const [input, setInput] = useState('');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('km');

  const categoryUnits = units[category];
  const numericValue = parseFloat(input.replace(',', '.'));
  const result = !isNaN(numericValue) ? convert(numericValue, fromUnit, toUnit) : null;

  const formatResult = (n: number) => {
    if (Math.abs(n) >= 0.001 && Math.abs(n) < 1e9) {
      return parseFloat(n.toPrecision(8)).toString();
    }
    return n.toExponential(4);
  };

  const selectCategory = (cat: Category) => {
    setCategory(cat);
    setFromUnit(units[cat][0]);
    setToUnit(units[cat][1]);
    setInput('');
  };

  const cycleUnit = (current: string, direction: 1 | -1): string => {
    const idx = categoryUnits.indexOf(current);
    const next = (idx + direction + categoryUnits.length) % categoryUnits.length;
    return categoryUnits[next];
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.title}>Convertisseur d'Unités</Text>

        <View style={styles.categories}>
          {(['Longueur', 'Masse', 'Température'] as Category[]).map((cat) => (
            <Pressable
              key={cat}
              style={[styles.catBtn, category === cat && styles.catBtnActive]}
              onPress={() => selectCategory(cat)}
            >
              <Text style={[styles.catBtnText, category === cat && styles.catBtnTextActive]}>
                {cat}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.row}>
          <View style={styles.unitSelector}>
            <Pressable onPress={() => setFromUnit(cycleUnit(fromUnit, -1))}>
              <Text style={styles.arrow}>‹</Text>
            </Pressable>
            <Text style={styles.unitLabel}>{fromUnit}</Text>
            <Pressable onPress={() => setFromUnit(cycleUnit(fromUnit, 1))}>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </View>
          <Text style={styles.arrow2}>→</Text>
          <View style={styles.unitSelector}>
            <Pressable onPress={() => setToUnit(cycleUnit(toUnit, -1))}>
              <Text style={styles.arrow}>‹</Text>
            </Pressable>
            <Text style={styles.unitLabel}>{toUnit}</Text>
            <Pressable onPress={() => setToUnit(cycleUnit(toUnit, 1))}>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </View>
        </View>

        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          keyboardType="numeric"
          placeholder={`Valeur en ${fromUnit}`}
          placeholderTextColor="#4a5a7a"
        />

        {result !== null && (
          <View style={styles.resultBox}>
            <Text style={styles.resultLabel}>Résultat</Text>
            <Text style={styles.resultValue}>
              {formatResult(result)} {toUnit}
            </Text>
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
  categories: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  catBtn: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: '#2d3855',
    borderRadius: 10,
    alignItems: 'center',
  },
  catBtnActive: { backgroundColor: '#4ade80' },
  catBtnText: { fontSize: 12, fontWeight: '600', color: '#94a3b8' },
  catBtnTextActive: { color: '#fff' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  unitSelector: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2d3855',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  unitLabel: { fontSize: 18, fontWeight: 'bold', color: '#e2e8f0' },
  arrow: { fontSize: 24, color: '#94a3b8', paddingHorizontal: 4 },
  arrow2: { fontSize: 20, color: '#4a5a7a' },
  input: {
    backgroundColor: '#2d3855',
    borderRadius: 12,
    padding: 16,
    fontSize: 18,
    color: '#e2e8f0',
    marginBottom: 20,
  },
  resultBox: {
    backgroundColor: '#1a3a2a',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  resultLabel: { fontSize: 14, color: '#4ade80', marginBottom: 6 },
  resultValue: { fontSize: 28, fontWeight: 'bold', color: '#4ade80' },
});
