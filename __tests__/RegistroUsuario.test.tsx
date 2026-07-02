import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import RegistroUsuario from '../RegistroUsuario';

describe('Pruebas del componente RegistroUsuario', () => {
  
  // Prueba 1: Verificar que aparece el título.
  test('Verificar que aparece el título', async () => {
    // Renderizamos el componente (asíncrono en RNTL v14)
    await render(<RegistroUsuario />);
    
    // Buscamos el título exacto
    const titulo = screen.getByText('Registro de Usuario');
    
    // Aserción de existencia en pantalla
    expect(titulo).toBeTruthy();
  });

  // Prueba 2: Verificar que existe el campo nombre.
  test('Verificar que existe el campo nombre', async () => {
    // Renderizamos el componente (asíncrono en RNTL v14)
    await render(<RegistroUsuario />);
    
    // Buscamos el input por su placeholder de nombre
    const campoNombre = screen.getByPlaceholderText('Ingrese su nombre');
    
    // Aserción de existencia
    expect(campoNombre).toBeTruthy();
  });

  // Prueba 3: Verificar que existe el botón.
  test('Verificar que existe el botón', async () => {
    // Renderizamos el componente (asíncrono en RNTL v14)
    await render(<RegistroUsuario />);
    
    // Buscamos el botón/texto "Registrar"
    const boton = screen.getByText('Registrar');
    
    // Aserción de existencia
    expect(boton).toBeTruthy();
  });

  // Prueba 4: Simular escritura en un campo.
  test('Simular escritura en un campo', async () => {
    // Renderizamos el componente (asíncrono en RNTL v14)
    await render(<RegistroUsuario />);
    
    // Capturamos el campo de nombre
    const campoNombre = screen.getByPlaceholderText('Ingrese su nombre');
    
    // Simulamos la escritura de 'Juan Pérez' (asíncrono en RNTL v14)
    await fireEvent.changeText(campoNombre, 'Juan Pérez');
    
    // Verificamos que el valor interno de la prop 'value' haya cambiado correctamente
    expect(campoNombre.props.value).toBe('Juan Pérez');
  });

  // Prueba 5: Simular presión del botón y cambio de estado.
  test('Simular presión del botón y cambio de estado', async () => {
    // Creamos un spy sobre console.log para verificar la salida de consola y evitar ruido en la terminal
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    // Renderizamos el componente (asíncrono en RNTL v14)
    await render(<RegistroUsuario />);
    
    // Captura del botón "Registrar"
    const boton = screen.getByText('Registrar');
    
    // Captura del texto de estado inicial
    const textoEstadoInicial = screen.getByText('Esperando registro...');
    expect(textoEstadoInicial).toBeTruthy();
    
    // Simula la pulsación del botón (asíncrono en RNTL v14)
    await fireEvent.press(boton);
    
    // Verifica que console.log se haya llamado con el texto exacto
    expect(consoleSpy).toHaveBeenCalledWith('Usuario registrado');
    
    // Confirma que en la pantalla ahora aparece el mensaje de éxito
    const textoEstadoFinal = screen.getByText('Usuario registrado correctamente');
    expect(textoEstadoFinal).toBeTruthy();

    // Restauramos el spy de la consola
    consoleSpy.mockRestore();
  });
});
