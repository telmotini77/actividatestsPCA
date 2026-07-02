import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import RegistroUsuario from './RegistroUsuario';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <RegistroUsuario />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
});

