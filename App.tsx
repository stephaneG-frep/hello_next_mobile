import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import type { RootStackParamList } from './src/navigation/types';
import HomeScreen from './src/screens/HomeScreen';
import CalculatriceScreen from './src/screens/CalculatriceScreen';
import PassephraseScreen from './src/screens/PassephraseScreen';
import ConvertisseurScreen from './src/screens/ConvertisseurScreen';
import CouleursScreen from './src/screens/CouleursScreen';
import TexteScreen from './src/screens/TexteScreen';
import TraducteurScreen from './src/screens/TraducteurScreen';
import CorrecteurScreen from './src/screens/CorrecteurScreen';
import QRCodeScreen from './src/screens/QRCodeScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#1a2035' }} edges={['top']}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Calculatrice" component={CalculatriceScreen} />
          <Stack.Screen name="Passephrase" component={PassephraseScreen} />
          <Stack.Screen name="Convertisseur" component={ConvertisseurScreen} />
          <Stack.Screen name="Couleurs" component={CouleursScreen} />
          <Stack.Screen name="Texte" component={TexteScreen} />
          <Stack.Screen name="Traducteur" component={TraducteurScreen} />
          <Stack.Screen name="Correcteur" component={CorrecteurScreen} />
          <Stack.Screen name="QRCode" component={QRCodeScreen} />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
