const pessoa = {
    nome: "Ana",
    idade: 17,
    falar: function() {
        console.log("Meu nome é " + this.nome, "e tenho " + this.idade, "anos.");
    }
};
pessoa.falar();

const usuario = {
    nome: "Ana",
    logar: function() {
        setTimeout(() => {
            console.log("Olá " + this.nome, "você está logado");
    } , 1000);
    }
};

usuario.logar();

const pessoa01 = {
    nome: "Ana",
    falar() {
        console.log("Meu nome é" + this.nome)
    }
}
pessoa01.falar();