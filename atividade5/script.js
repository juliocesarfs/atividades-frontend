
class Pessoa {
  constructor(nome, cpf) {
    this.nome = nome;
    this.cpf = cpf;
  }

  mostrarDadosPessoa() {
    console.log(`Nome: ${this.nome}`);
    console.log(`CPF: ${this.cpf}`);
  }
}


class Morador extends Pessoa {
  constructor(nome, cpf, codigoAcesso) {
    super(nome, cpf);
    this.codigoAcesso = codigoAcesso;
  }


  mostrarDadosMorador() {
    console.log("--- Dados do Morador ---");
    super.mostrarDadosPessoa();
    console.log(`Código de Acesso: ${this.codigoAcesso}`);
  }
}

class Edificio {
  constructor(nome, endereco, bairro, cidade, uf) {
    this.nome = nome;
    this.endereco = endereco;
    this.bairro = bairro;
    this.cidade = cidade;
    this.uf = uf;
  }

  mostrarDadosEdificio() {
    console.log("--- Dados do Edifício ---");
    console.log(`Edifício: ${this.nome}`);
    console.log(`Endereço: ${this.endereco}, ${this.bairro}`);
    console.log(`Cidade/UF: ${this.cidade}/${this.uf}`);
  }
}


class Apartamento {
  constructor(numero, andar, bloco, edificio, morador) {
    this.numero = numero;
    this.andar = andar;
    this.bloco = bloco;
    this.edificio = edificio;
    this.morador = morador;
  }

  mostrarDadosApartamento() {
    console.log("=========================================");
    console.log("INFORMAÇÕES COMPLETAS DO APARTAMENTO");
    console.log("-----------------------------------------");
    console.log(`Número: ${this.numero}`);
    console.log(`Andar: ${this.andar}`);
    console.log(`Bloco: ${this.bloco}`);


    this.edificio.mostrarDadosEdificio();
    this.morador.mostrarDadosMorador();
    console.log("=========================================\n");
  }
}

const solarDasAguas = new Edificio(
  "Solar das Águas",
  "Rua das Flores, 123",
  "Jardim Primavera",
  "São Paulo",
  "SP"
);

const morador1 = new Morador("Ana Silva", "111.222.333-44", "A1B2C3D4");
const morador2 = new Morador("Bruno Costa", "222.333.444-55", "E5F6G7H8");
const morador3 = new Morador("Carla Dias", "333.444.555-66", "I9J1K2L3");
const morador4 = new Morador("Daniel Farias", "444.555.666-77", "M4N5O6P7");
const morador5 = new Morador("Elisa Rocha", "555.666.777-88", "Q8R9S1T2");

const apto101 = new Apartamento(101, 1, "A", solarDasAguas, morador1);
const apto202 = new Apartamento(202, 2, "A", solarDasAguas, morador2);
const apto301 = new Apartamento(301, 3, "B", solarDasAguas, morador3);
const apto404 = new Apartamento(404, 4, "B", solarDasAguas, morador4);
const apto502 = new Apartamento(502, 5, "C", solarDasAguas, morador5);

apto101.mostrarDadosApartamento();
apto202.mostrarDadosApartamento();
apto301.mostrarDadosApartamento();
apto404.mostrarDadosApartamento();
apto502.mostrarDadosApartamento();