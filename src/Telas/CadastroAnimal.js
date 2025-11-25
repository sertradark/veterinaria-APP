import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet
} from 'react-native';
import { ArmazenamentoDados } from '../Utilitarios/ArmazenamentoDados';

export default function CadastroAnimal({ navigation }) {
  const [animal, setAnimal] = useState({
    nomeAnimal: '',
    nomeDono: '',
    especie: '',
    raca: '',
    idade: '0',
    peso: '0',
    telefoneDono: '',
    historicoMedico: '',
    alergias: '',
    notasAdicionais: ''
  });

  const atualizarCampo = (campo, valor) => {
    setAnimal(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  const salvarAnimal = async () => {
    // Validação
    if (!animal.nomeAnimal.trim()) {
      Alert.alert('Erro', 'Por favor, informe o nome do animal');
      return;
    }
    if (!animal.nomeDono.trim()) {
      Alert.alert('Erro', 'Por favor, informe o nome do dono');
      return;
    }

    try {
      console.log('Iniciando salvamento do animal...');
      
      let animaisExistentes = [];
      try {
        animaisExistentes = await ArmazenamentoDados.carregarAnimais();
        console.log('Animais existentes carregados:', animaisExistentes);
      } catch (erroCarregar) {
        console.log('Nenhum animal existente, começando lista vazia');
        animaisExistentes = [];
      }

      const novoAnimal = {
        id: Date.now().toString(),
        nomeAnimal: animal.nomeAnimal.trim(),
        nomeDono: animal.nomeDono.trim(),
        especie: animal.especie.trim(),
        raca: animal.raca.trim(),
        idade: parseInt(animal.idade) || 0,
        peso: parseFloat(animal.peso) || 0,
        telefoneDono: animal.telefoneDono.trim(),
        historicoMedico: animal.historicoMedico.trim(),
        alergias: animal.alergias.trim(),
        notasAdicionais: animal.notasAdicionais.trim(),
        dataCadastro: new Date().toISOString()
      };

      console.log('Novo animal a ser salvo:', novoAnimal);

      const novosAnimais = [...animaisExistentes, novoAnimal];
      
      const sucesso = await ArmazenamentoDados.salvarAnimais(novosAnimais);
      
      if (sucesso) {
        Alert.alert('Sucesso', 'Animal cadastrado com sucesso!');
        console.log('Animal salvo com sucesso!');
        
        // Limpa o formulário
        setAnimal({
          nomeAnimal: '',
          nomeDono: '',
          especie: '',
          raca: '',
          idade: '0',
          peso: '0',
          telefoneDono: '',
          historicoMedico: '',
          alergias: '',
          notasAdicionais: ''
        });
        
        // Volta para tela anterior
        setTimeout(() => {
          navigation.goBack();
        }, 1000);
        
      } else {
        Alert.alert('Erro', 'Não foi possível salvar o animal');
      }
    } catch (erro) {
      console.error('Erro detalhado ao salvar:', erro);
      Alert.alert('Erro', 'Erro ao salvar animal: ' + erro.message);
    }
  };

  return (
    <ScrollView style={estilos.container}>
      <Text style={estilos.titulo}>Cadastrar Animal</Text>

      <View style={estilos.grupoFormulario}>
        <Text style={estilos.rotulo}>Nome do Animal</Text>
        <TextInput
          style={estilos.entrada}
          value={animal.nomeAnimal}
          onChangeText={(texto) => atualizarCampo('nomeAnimal', texto)}
          placeholder="Ex: Rex, Luna, etc."
        />
      </View>

      <View style={estilos.grupoFormulario}>
        <Text style={estilos.rotulo}>Nome do Dono</Text>
        <TextInput
          style={estilos.entrada}
          value={animal.nomeDono}
          onChangeText={(texto) => atualizarCampo('nomeDono', texto)}
          placeholder="Nome completo do dono"
        />
      </View>

      <View style={estilos.grupoFormulario}>
        <Text style={estilos.rotulo}>Espécie</Text>
        <TextInput
          style={estilos.entrada}
          value={animal.especie}
          onChangeText={(texto) => atualizarCampo('especie', texto)}
          placeholder="Cachorro, Gato, etc."
        />
      </View>

      <View style={estilos.grupoFormulario}>
        <Text style={estilos.rotulo}>Raça</Text>
        <TextInput
          style={estilos.entrada}
          value={animal.raca}
          onChangeText={(texto) => atualizarCampo('raca', texto)}
          placeholder="Caramelo, Frajola, etc."
        />
      </View>

      <View style={estilos.linha}>
        <View style={estilos.grupoFormularioMetade}>
          <Text style={estilos.rotulo}>Idade (anos)</Text>
          <TextInput
            style={estilos.entrada}
            value={animal.idade}
            onChangeText={(texto) => atualizarCampo('idade', texto)}
            placeholder="0"
            keyboardType="numeric"
          />
        </View>

        <View style={estilos.grupoFormularioMetade}>
          <Text style={estilos.rotulo}>Peso (kg)</Text>
          <TextInput
            style={estilos.entrada}
            value={animal.peso}
            onChangeText={(texto) => atualizarCampo('peso', texto)}
            placeholder="0.0"
            keyboardType="numeric"
          />
        </View>
      </View>

      <View style={estilos.grupoFormulario}>
        <Text style={estilos.rotulo}>Telefone do Dono</Text>
        <TextInput
          style={estilos.entrada}
          value={animal.telefoneDono}
          onChangeText={(texto) => atualizarCampo('telefoneDono', texto)}
          placeholder="(61) 99999-9999"
          keyboardType="phone-pad"
        />
      </View>

      <View style={estilos.grupoFormulario}>
        <Text style={estilos.rotulo}>Notas Adicionais</Text>
        <TextInput
          style={[estilos.entrada, estilos.entradaGrande]}
          value={animal.notasAdicionais}
          onChangeText={(texto) => atualizarCampo('notasAdicionais', texto)}
          placeholder="Observações, comportamentos, cuidados especiais, etc."
          multiline={true}
          numberOfLines={4}
          textAlignVertical="top"
        />
      </View>

      <TouchableOpacity style={estilos.botaoSalvar} onPress={salvarAnimal}>
        <Text style={estilos.textoBotao}>💾 Salvar Animal</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={estilos.botaoVoltar} 
        onPress={() => navigation.goBack()}
      >

      </TouchableOpacity>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#1E3A8A',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'center',
    color: '#FBBF24',
  },
  grupoFormulario: {
    marginBottom: 5,
  },
  grupoFormularioMetade: {
    flex: 1,
    marginBottom: 16,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  rotulo: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#FFFFFF',
  },
  entrada: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  entradaGrande: { 
    height: 70,
    textAlignVertical: 'top',
  },
  botaoSalvar: {
    backgroundColor: '#FBBF24',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  textoBotao: {
    color: '#1E3A8A', 
    fontSize: 18,
    fontWeight: 'bold',
  },
});