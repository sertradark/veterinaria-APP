import AsyncStorage from '@react-native-async-storage/async-storage';

export class ArmazenamentoDados {
  
  static async salvarItem(chave, valor) {
    try {
      await AsyncStorage.setItem(chave, JSON.stringify(valor));
      console.log('Dados salvos:', chave);
      return true;
    } catch (erro) {
      console.error('Erro ao salvar:', erro);
      return false;
    }
  }

  static async carregarItem(chave) {
    try {
      const valor = await AsyncStorage.getItem(chave);
      return valor ? JSON.parse(valor) : null;
    } catch (erro) {
      console.error('Erro ao carregar:', erro);
      return null;
    }
  }

  static async carregarAnimais() {
    const animais = await this.carregarItem('animais');
    return animais || []; 
  }

  static async salvarAnimais(animais) {
    return await this.salvarItem('animais', animais);
  }

   static async excluirAnimal(id) {
    try {
      const animais = await this.carregarAnimais();
      const animaisAtualizados = animais.filter(animal => animal.id !== id);
      return await this.salvarAnimais(animaisAtualizados);
    } catch (erro) {
      console.error('Erro ao excluir animal:', erro);
      return false;
    }
  }

  static async editarAnimal(animalAtualizado) {
    try {
      const animais = await this.carregarAnimais();
      const animaisAtualizados = animais.map(animal => 
        animal.id === animalAtualizado.id ? animalAtualizado : animal
      );
      return await this.salvarAnimais(animaisAtualizados);
    } catch (erro) {
      console.error('Erro ao editar animal:', erro);
      return false;
    }
  }
}