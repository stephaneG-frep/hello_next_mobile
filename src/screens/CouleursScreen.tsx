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
import ColorPicker, { Panel1, HueSlider, OpacitySlider } from 'reanimated-color-picker';
import { runOnJS } from 'react-native-reanimated'; // eslint-disable-line
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Couleurs'>;
};

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return null;
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return null;
  return { r, g, b };
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
  else if (max === gn) h = ((bn - rn) / d + 2) / 6;
  else h = ((rn - gn) / d + 4) / 6;
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

const PRESET_COLORS = [
  '#E74C3C', '#E67E22', '#F1C40F', '#2ECC71',
  '#3498DB', '#9B59B6', '#1ABC9C', '#34495E',
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
];

export default function CouleursScreen({ navigation }: Props) {
  const [hex, setHex] = useState('#3498DB');

  const applyHex = (h: string) => {
    setHex(h.substring(0, 7).toUpperCase());
  };

  const rgb = hexToRgb(hex) ?? { r: 0, g: 0, b: 0 };
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

  const copyColor = async (value: string) => {
    await Clipboard.setStringAsync(value);
    Alert.alert('Copié', `${value} copié dans le presse-papiers`);
  };

  const ColorRow = ({ label, value }: { label: string; value: string }) => (
    <Pressable style={styles.colorRow} onPress={() => copyColor(value)}>
      <Text style={styles.colorRowLabel}>{label}</Text>
      <Text style={styles.colorRowValue}>{value}</Text>
      <Text style={styles.copyHint}>copier</Text>
    </Pressable>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.title}>Sélecteur de Couleurs</Text>

        {/* Aperçu */}
        <View style={[styles.preview, { backgroundColor: hex }]} />

        {/* Color Picker */}
        <ColorPicker
          value={hex}
          onComplete={({ hex: h }) => {
            'worklet';
            runOnJS(applyHex)(h);
          }}
          style={styles.picker}
        >
          <Panel1 style={styles.saturationPicker} />
          <HueSlider style={styles.slider} />
          <OpacitySlider style={styles.slider} />
        </ColorPicker>

        {/* Valeurs */}
        <View style={styles.conversions}>
          <ColorRow label="HEX" value={hex} />
          <ColorRow label="RGB" value={`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`} />
          <ColorRow label="HSL" value={`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`} />
        </View>

        {/* Couleurs prédéfinies */}
        <Text style={styles.presetsTitle}>Couleurs prédéfinies</Text>
        <View style={styles.presets}>
          {PRESET_COLORS.map((color) => (
            <Pressable
              key={color}
              style={[
                styles.presetDot,
                { backgroundColor: color },
                hex === color && styles.presetDotActive,
              ]}
              onPress={() => setHex(color)}
            />
          ))}
        </View>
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
  preview: {
    height: 100,
    borderRadius: 16,
    marginBottom: 20,
  },
  picker: {
    marginBottom: 24,
    gap: 16,
  },
  saturationPicker: {
    height: 200,
    borderRadius: 12,
  },
  slider: {
    height: 30,
    borderRadius: 8,
  },
  conversions: {
    gap: 10,
    marginBottom: 24,
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2d3855',
    borderRadius: 12,
    padding: 14,
  },
  colorRowLabel: {
    width: 40,
    fontSize: 13,
    fontWeight: '700',
    color: '#64748b',
  },
  colorRowValue: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#e2e8f0',
  },
  copyHint: { fontSize: 12, color: '#c084fc' },
  presetsTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#94a3b8',
    marginBottom: 12,
  },
  presets: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  presetDot: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  presetDotActive: {
    borderWidth: 3,
    borderColor: '#e2e8f0',
  },
});
