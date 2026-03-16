import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  ScrollView,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

const { width } = Dimensions.get('window');
const BUTTON_SIZE = (width - 72) / 4;

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Calculatrice'>;
};

export default function CalculatriceScreen({ navigation }: Props) {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const calculate = (
    firstValue: number,
    secondValue: number,
    op: string
  ): number => {
    switch (op) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return secondValue !== 0 ? firstValue / secondValue : 0;
      default:
        return secondValue;
    }
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const handlePercentage = () => {
    const value = parseFloat(display) / 100;
    setDisplay(String(value));
  };

  const handlePlusMinus = () => {
    const value = parseFloat(display);
    setDisplay(String(value * -1));
  };

  const Btn = ({
    label,
    onPress,
    variant = 'number',
  }: {
    label: string;
    onPress: () => void;
    variant?: 'number' | 'operation' | 'special';
  }) => (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        variant === 'operation' && styles.buttonOperation,
        variant === 'special' && styles.buttonSpecial,
        pressed && styles.buttonPressed,
        label === '0' && styles.buttonZero,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.buttonText,
          (variant === 'operation' || variant === 'special') &&
            styles.buttonTextLight,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>

      <View style={styles.calculator}>
        <Text style={styles.title}>Calculatrice</Text>

        <View style={styles.display}>
          <Text style={styles.displayText} numberOfLines={1}>
            {display}
          </Text>
        </View>

        <View style={styles.buttons}>
          <Btn label="AC" onPress={clear} variant="special" />
          <Btn label="±" onPress={handlePlusMinus} variant="special" />
          <Btn label="%" onPress={handlePercentage} variant="special" />
          <Btn label="÷" onPress={() => performOperation('÷')} variant="operation" />

          <Btn label="7" onPress={() => inputNumber('7')} />
          <Btn label="8" onPress={() => inputNumber('8')} />
          <Btn label="9" onPress={() => inputNumber('9')} />
          <Btn label="×" onPress={() => performOperation('×')} variant="operation" />

          <Btn label="4" onPress={() => inputNumber('4')} />
          <Btn label="5" onPress={() => inputNumber('5')} />
          <Btn label="6" onPress={() => inputNumber('6')} />
          <Btn label="−" onPress={() => performOperation('-')} variant="operation" />

          <Btn label="1" onPress={() => inputNumber('1')} />
          <Btn label="2" onPress={() => inputNumber('2')} />
          <Btn label="3" onPress={() => inputNumber('3')} />
          <Btn label="+" onPress={() => performOperation('+')} variant="operation" />

          <Btn label="0" onPress={() => inputNumber('0')} />
          <Btn label="." onPress={inputDecimal} />
          <View style={styles.buttonSpacer} />
          <View style={styles.buttonSpacer} />
          <View style={styles.buttonSpacer} />
          <Btn label="=" onPress={handleEquals} variant="operation" />
        </View>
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
  calculator: {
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e2e8f0',
    textAlign: 'center',
    marginBottom: 24,
  },
  display: {
    backgroundColor: '#2d3855',
    borderRadius: 16,
    padding: 20,
    minHeight: 100,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  displayText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#e2e8f0',
  },
  buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  button: {
    width: BUTTON_SIZE,
    height: 64,
    borderRadius: 12,
    backgroundColor: '#2d3855',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonZero: {
    width: BUTTON_SIZE * 2 + 12,
  },
  buttonSpacer: {
    width: BUTTON_SIZE,
    height: 64,
  },
  buttonOperation: {
    backgroundColor: '#fb923c',
  },
  buttonSpecial: {
    backgroundColor: '#3a4a6b',
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#e2e8f0',
  },
  buttonTextLight: {
    color: '#fff',
  },
});
