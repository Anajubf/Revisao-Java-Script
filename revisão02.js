// 1. 
const calculadora = {
    valor: 0,
    adicionar: function(num) {
        this.valor += num;
        console.log("O valor é: " + this.valor);
    }
};

calculadora.adicionar(10);
console.log(calculadora.valor); // Deve exibir: 10

// 2.
const pet = {
    nome: "Rex",
    latir: function() {
        setTimeout(() => {
            console.log(this.nome + " latia: Au Au!");
        }, 1000);
         }
};

pet.latir(); // Atualmente exibe: "undefined latia: Au Au!"

// 3. 
const carro = {
    marca: "Toyota",
    exibirMarca() { //O this não pode ser usado junto com a arrow function
        console.log("A marca do carro é: " + this.marca);
    }
};

carro.exibirMarca(); // Exibe: "A marca do carro é: undefined"

// 4.
function Relogio() {
    this.segundos = 0;

    setInterval(() => {
        this.segundos++;
        console.log("Segundos passados: " + this.segundos);
    }), 1000;
}

const meuRelogio = new Relogio(); 
// Dica: Ao instanciar, ele deve começar a contar 1, 2, 3...

// 5. 
const usuario = {
    username: "dev_javascript",
    tags: ['js', 'programação', 'web'],
    listarTags: function() {
        var self = this; // O "truque antigo"
        this.tags.forEach((tag) => {
            console.log(self.username + " marcou a tag: " + tag);
        });
    }
};

usuario.listarTags();
