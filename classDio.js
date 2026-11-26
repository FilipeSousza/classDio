class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    if (this.tipo === "mago") {
      console.log(ataque = " magia")
    } else if (this.tipo === "guerreiro") {
      console.log(ataque = " espada")
    } else if (this.tipo === "monge") {
      console.log(ataque = " artes marciais")
    } else if (this.tipo === "ninja") {
      console.log(ataque = " shuriken")
    } else {
        console.log(ataque = "desconhecido")
    }

    console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}


let heroi = new Heroi("Merlin", 30, "mago");


heroi.atacar();