// Quando fazemos uma comparação o valor retorna true ou false, ou seja, um valor booleano.

//"1" é diferente de 1, pois um é string e o outro é number.
let numero = "1";
console.log(numero === 1); // false

// idade é maior ou igual a 18, então retorna true.
let idade = 18;
console.log("Você é maior de idade? " + (idade >= 18)); // true

// Fiat é diferente de Fiat? Não, então retorna false.
let marca = "Fiat";
console.log(marca !== "Fiat"); // false

// Validando se o CPF digitado é igual ao CPF bloqueado, se for igual retorna true, caso contrário retorna false.
let cpfBloqueado = "123.456.789-00";
let cpfDigitado = "123.456.789-00";
let cpfValido = cpfBloqueado === cpfDigitado; // true
console.log("CPF válido? " + cpfValido); // true

// me retorna true pq estou perguntando se ele é diferente, e de fato são então retorna true
let cpfPermitido = "987.654.321-00";
let cpfUsuario = "987.654.321-01";
let ehBloqueado = cpfUsuario !== cpfPermitido; // true
console.log("É um usuario invalido? "+ehBloqueado)

// A pergunta é o usuario pertence a terceira idade
// Vamos pergunta de a idade de corte é menor que a idade do usuario
// se for menor vai ser false se for maior true
let idadeDeCorte = 50
let idadeNovoUsuario = 50
let resultadoEhTerceiraIdade = idadeDeCorte <= idadeNovoUsuario
console.log("O usuario novo pertence a terceira idade? "+ resultadoEhTerceiraIdade)

// A pergunta é o usuario tem a idade minima para se registrar?
// Então a idade do usuario vem primeiro e depois a idade minima 
let idadeMinima = 18
let idadeUsuario = 17
let idadeResultado = idadeUsuario >= idadeMinima
console.log("O usuario tem idade para se registrar " + idadeResultado) 

// Retorna false pois tem a letra mauiscula na comparação e na declaraçaõ da vaiavel é minuscula
let texto = "mariane"
console.log(texto === "Mariane")