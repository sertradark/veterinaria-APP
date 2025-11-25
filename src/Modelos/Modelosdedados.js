//Classe para os Pets
export class Animal {
    constructor(
        id = Date.now().toString(),
        nomePet = '',
        nomeDono = '',
        especie = '',
        raca = '',
        idade = 0,
        peso = 0,
        historicoMedico = '',
        alergias = '',
        telefoneDono = '',
        notasAdicionais = '', 
        dataCadastro = new Date()
    ) {
        this.id = id;
        this.nomePet = nomePet;
        this.nomeDono = nomeDono;
        this.especie = especie;
        this.raca = raca;
        this.idade = idade;
        this.peso = peso;
        this.historicoMedico = historicoMedico;
        this.alergias = alergias;
        this.telefoneDono = telefoneDono;
        this.notasAdicionais = notasAdicionais;
        this.dataCadastro = dataCadastro;
    }
}

