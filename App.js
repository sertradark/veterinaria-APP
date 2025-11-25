import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import CadastroAnimal from './src/Telas/CadastroAnimal';
import ListaAnimais from './src/Telas/ListaAnimais'; 

function TelaInicial({ navigation }) {
  return (
    <View style={estilos.container}>
      <Text style={estilos.tituloPrincipal}>AGRO + VET</Text>
      <Text style={estilos.subtituloPrincipal}>Santa Clara</Text>
      
      <View style={estilos.secaoVeterinaria}>
        <Text style={estilos.nomeVeterinaria}>Dra. Ana Carmen</Text>
        <Text style={estilos.formacaoVeterinaria}>Médica Veterinária</Text>
        <Text style={estilos.crmv}>CRMV 0843</Text>
      </View>
      
      <Text style={estilos.descricao}>Sistema de Gestão Animal</Text>
      
      <TouchableOpacity 
        style={estilos.botao}
        onPress={() => navigation.navigate('CadastroAnimal')}
      >
        <Text style={estilos.textoBotao}>Cadastrar Animal</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={estilos.botao}
        onPress={() => navigation.navigate('ListaAnimais')}
      >
        <Text style={estilos.textoBotao}>Lista de Animais</Text>
      </TouchableOpacity>
      
      <Text style={estilos.versao}>Versão 1.0 - Em Desenvolvimento</Text>
    </View>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Inicio"
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: '#1E3A8A',
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: '#FBBF24',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Inicio" 
          component={TelaInicial}
          options={{ 
            headerShown: false,
          }}
        />
        
        <Stack.Screen 
          name="ListaAnimais" 
          component={ListaAnimais}
          options={{ 
            title: 'Animais Cadastrados',
            headerBackTitle: ' ',
          }}
        />

        <Stack.Screen 
          name="CadastroAnimal" 
          component={CadastroAnimal}
          options={{ 
            title: 'Cadastro de Animal',
            headerBackTitle: ' ',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E3A8A',
    padding: 20,
  },
  tituloPrincipal: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FBBF24',
    marginBottom: 5,
    textAlign: 'center',
  },
  subtituloPrincipal: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  secaoVeterinaria: {
    alignItems: 'center',
    marginBottom: 30,
    padding: 15,
  },
  nomeVeterinaria: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
    textAlign: 'center',
  },
  formacaoVeterinaria: {
    fontSize: 14,
    color: '#93C5FD',
    marginBottom: 3,
    textAlign: 'center',
  },
  crmv: {
    fontSize: 13,
    color: '#FBBF24',
    fontWeight: '600',
    textAlign: 'center',
  },
  descricao: {
    fontSize: 16,
    color: '#93C5FD',
    marginBottom: 40,
    textAlign: 'center',
  },
  botao: {
    backgroundColor: '#FBBF24',
    padding: 16,
    borderRadius: 10,
    marginVertical: 10,
    width: '85%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  textoBotao: {
    color: '#1E3A8A',
    fontSize: 16,
    fontWeight: 'bold',
  },
  versao: {
    marginTop: 40,
    fontSize: 12,
    color: '#93C5FD',
  },
});