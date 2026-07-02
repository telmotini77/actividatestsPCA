import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

/**
 * Componente RegistroUsuario
 * Permite ingresar un nombre y correo, y al presionar "Registrar" 
 * imprime un mensaje en consola y actualiza el texto de estado.
 */
export default function RegistroUsuario() {
  // Estados locales para los campos de entrada y el texto de feedback
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [status, setStatus] = useState('Esperando registro...');

  /**
   * Función registrarUsuario
   * Ejecuta la lógica del botón: imprime en consola y actualiza el feedback.
   */
  const registrarUsuario = () => {
    // Imprime el mensaje exacto requerido en consola
    console.log("Usuario registrado");
    // Actualiza el texto de estado al mensaje de éxito
    setStatus("Usuario registrado correctamente");
  };

  return (
    <View style={styles.container}>
      {/* Título de la interfaz */}
      <Text style={styles.title}>Registro de Usuario</Text>

      {/* Campo de Nombre */}
      <TextInput
        style={styles.input}
        placeholder="Ingrese su nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      {/* Campo de Correo */}
      <TextInput
        style={styles.input}
        placeholder="Ingrese su correo"
        value={correo}
        onChangeText={setCorreo}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* Botón de Registro */}
      <TouchableOpacity style={styles.button} onPress={registrarUsuario}>
        <Text style={styles.buttonText}>Registrar</Text>
      </TouchableOpacity>

      {/* Texto de Estado (Feedback) */}
      <Text style={styles.statusText}>{status}</Text>
    </View>
  );
}

// Estilos utilizando StyleSheet según requerimientos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  button: {
    width: '100%',
    backgroundColor: '#007BFF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 16,
    color: '#333',
    marginTop: 8,
  },
});
