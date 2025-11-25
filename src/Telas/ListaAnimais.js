import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  TextInput
} from 'react-native';
import { ArmazenamentoDados } from '../Utilitarios/ArmazenamentoDados'; 

export default function ListaAnimais({ navigation }) {
  const [animais, setAnimais] = useState([]);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [animalEditando, setAnimalEditando] = useState(null);
  const [campoEditando, setCampoEditando] = useState('');

  useEffect(() => {
    carregarAnimais();
  }, []);

  const carregarAnimais = async () => {
    try {
      const animaisCarregados = await ArmazenamentoDados.carregarAnimais();
      setAnimais(animaisCarregados);
    } catch (erro) {
      console.log('Erro ao carregar animais:', erro);
      setAnimais([]);
    }
  };

  const excluirAnimal = (id) => {
    Alert.alert(
      "Confirmar Exclusão",
      "Tem certeza que deseja excluir este animal?",
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              const sucesso = await ArmazenamentoDados.excluirAnimal(id);
              
              if (sucesso) {
                setAnimais(animais.filter(animal => animal.id !== id));
                Alert.alert("Sucesso", "Animal excluído com sucesso!");
              } else {
                Alert.alert("Erro", "Não foi possível excluir o animal");
              }
            } catch (erro) {
              console.error('Erro ao excluir:', erro);
              Alert.alert("Erro", "Erro ao excluir animal");
            }
          }
        }
      ]
    );
  };

  const abrirEdicaoRapida = (animal, campo) => {
    setAnimalEditando({...animal});
    setCampoEditando(campo);
    setModalVisivel(true);
  };

  const fecharModal = () => {
    setModalVisivel(false);
    setAnimalEditando(null);
    setCampoEditando('');
  };

  const salvarEdicaoRapida = async () => {
    if (!animalEditando) return;

    try {
      const sucesso = await ArmazenamentoDados.editarAnimal(animalEditando);
      
      if (sucesso) {
        setAnimais(animais.map(animal => 
          animal.id === animalEditando.id ? animalEditando : animal
        ));
        fecharModal();
        Alert.alert("Sucesso", "Animal atualizado com sucesso!");
      } else {
        Alert.alert("Erro", "Não foi possível atualizar o animal");
      }
    } catch (erro) {
      console.error('Erro ao editar:', erro);
      Alert.alert("Erro", "Erro ao atualizar animal");
    }
  };

  const atualizarCampo = (valor) => {
    if (animalEditando && campoEditando) {
      setAnimalEditando(prev => ({
        ...prev,
        [campoEditando]: valor
      }));
    }
  };

  const getTituloModal = () => {
    const titulos = {
      'nomeAnimal': 'Editar Nome do Animal',
      'nomeDono': 'Editar Nome do Dono',
      'especie': 'Editar Espécie',
      'raca': 'Editar Raça',
      'idade': 'Editar Idade',
      'peso': 'Editar Peso',
      'telefoneDono': 'Editar Telefone',
      'notasAdicionais': 'Editar Notas'
    };
    return titulos[campoEditando] || 'Editar';
  };

  const getPlaceholder = () => {
    const placeholders = {
      'nomeAnimal': 'Nome do animal',
      'nomeDono': 'Nome do dono',
      'especie': 'Espécie',
      'raca': 'Raça',
      'idade': 'Idade em anos',
      'peso': 'Peso em kg',
      'telefoneDono': 'Telefone',
      'notasAdicionais': 'Notas adicionais'
    };
    return placeholders[campoEditando] || '';
  };

  const Animalx = ({ item }) => (
    <View style={estilos.cardAnimal}>
      <View style={estilos.conteudoCard}>
        <TouchableOpacity onPress={() => abrirEdicaoRapida(item, 'nomeAnimal')}>
          <Text style={estilos.nomeAnimal}>🐾 {item.nomeAnimal}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={() => abrirEdicaoRapida(item, 'nomeDono')}>
          <Text style={estilos.detalhes}>👤 Dono: {item.nomeDono}</Text>
        </TouchableOpacity>

        <View style={estilos.linha}>
          <TouchableOpacity 
            style={estilos.campoEditavel}
            onPress={() => abrirEdicaoRapida(item, 'especie')}
          >
            <Text style={estilos.detalhes}>🐕 Espécie: {item.especie || 'Não informado'}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={estilos.campoEditavel}
            onPress={() => abrirEdicaoRapida(item, 'raca')}
          >
            <Text style={estilos.detalhes}>🏷️ Raça: {item.raca || 'Não informado'}</Text>
          </TouchableOpacity>
        </View>

        <View style={estilos.linha}>
          <TouchableOpacity 
            style={estilos.campoEditavel}
            onPress={() => abrirEdicaoRapida(item, 'idade')}
          >
            <Text style={estilos.detalhes}>🎂 Idade: {item.idade} anos</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={estilos.campoEditavel}
            onPress={() => abrirEdicaoRapida(item, 'peso')}
          >
            <Text style={estilos.detalhes}>⚖️ Peso: {item.peso} kg</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => abrirEdicaoRapida(item, 'telefoneDono')}>
          <Text style={estilos.detalhes}>📞 Telefone: {item.telefoneDono || 'Não informado'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => abrirEdicaoRapida(item, 'notasAdicionais')}>
          <View style={estilos.notasContainer}>
            <Text style={estilos.notasTitulo}>📝 Notas:</Text>
            <Text style={estilos.notasTexto}>
              {item.notasAdicionais && item.notasAdicionais.trim() !== '' 
                ? item.notasAdicionais 
                : 'Clique para adicionar notas...'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={estilos.botoesAcao}>
        <TouchableOpacity 
          style={estilos.botaoExcluir}
          onPress={() => excluirAnimal(item.id)}
        >
          <Text style={estilos.textoBotaoAcao}>🗑️ Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={estilos.container}>
      
      {animais.length === 0 ? (
        <View style={estilos.vazio}>
          <Text style={estilos.textoVazio}>Nenhum animal cadastrado</Text>
        </View>
      ) : (
        <FlatList
          data={animais}
          renderItem={Animalx}
          keyExtractor={item => item.id}
          style={estilos.lista}
        />
      )}
      
      <TouchableOpacity 
        style={estilos.botaoVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={estilos.textoBotao}>⬅️ Voltar</Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisivel}
        animationType="slide"
        transparent={true}
        onRequestClose={fecharModal}
      >
        <View style={estilos.modalContainer}>
          <View style={estilos.modalConteudo}>
            <Text style={estilos.modalTitulo}>{getTituloModal()}</Text>
            
            {animalEditando && (
              <TextInput
                style={[
                  estilos.entradaModal,
                  campoEditando === 'notasAdicionais' && estilos.entradaGrande
                ]}
                value={animalEditando[campoEditando]?.toString() || ''}
                onChangeText={atualizarCampo}
                placeholder={getPlaceholder()}
                multiline={campoEditando === 'notasAdicionais'}
                numberOfLines={campoEditando === 'notasAdicionais' ? 4 : 1}
                textAlignVertical={campoEditando === 'notasAdicionais' ? 'top' : 'center'}
                keyboardType={
                  campoEditando === 'idade' || campoEditando === 'peso' 
                    ? 'numeric' 
                    : campoEditando === 'telefoneDono' 
                    ? 'phone-pad' 
                    : 'default'
                }
              />
            )}

            <View style={estilos.botoesModal}>
              <TouchableOpacity 
                style={estilos.botaoModalCancelar}
                onPress={fecharModal}
              >
                <Text style={estilos.textoBotaoModalCancelar}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={estilos.botaoModalSalvar}
                onPress={salvarEdicaoRapida}
              >
                <Text style={estilos.textoBotaoModalSalvar}>💾 Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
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
    textAlign: 'center',
    marginBottom: 20,
    color: '#FBBF24',
  },
  lista: {
    flex: 1,
  },
  cardAnimal: {
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FBBF24',
    overflow: 'hidden',
  },
  conteudoCard: {
    padding: 16,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  campoEditavel: {
    flex: 1,
  },
  nomeAnimal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 8,
  },
  detalhes: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    padding: 4,
    borderRadius: 4,
  },
  notasContainer: {
    marginTop: 8,
    padding: 8,
    backgroundColor: '#F0F8FF',
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: '#93C5FD',
  },
  notasTitulo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 2,
  },
  notasTexto: {
    fontSize: 12,
    color: '#333',
    fontStyle: 'italic',
  },
  botoesAcao: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  botaoExcluir: {
    flex: 1,
    backgroundColor: '#FBBF24',
    padding: 12,
    alignItems: 'center',
  },
  textoBotaoAcao: {
    color: '#1E3A8A',
    fontSize: 14,
    fontWeight: 'bold',
  },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoVazio: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  botaoVoltar: {
    backgroundColor: '#FBBF24',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  textoBotao: {
    color: '#1E3A8A',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // seção dos modal
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 20,
  },
  modalConteudo: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 400,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 16,
    textAlign: 'center',
  },
  entradaModal: {
    backgroundColor: '#f8f9fa',
    borderWidth: 2,
    borderColor: '#FBBF24',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    color: '#1E3A8A',
  },
  entradaGrande: {
    height: 100,
  },
  botoesModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  botaoModalCancelar: {
    flex: 1,
    backgroundColor: '#93C5FD',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 8,
  },
  botaoModalSalvar: {
    flex: 1,
    backgroundColor: '#FBBF24',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginLeft: 8,
  },
  textoBotaoModalCancelar: {
    color: '#1E3A8A',
    fontSize: 16,
    fontWeight: 'bold',
  },
  textoBotaoModalSalvar: {
    color: '#1E3A8A',
    fontSize: 16,
    fontWeight: 'bold',
  },
});