
let pokemon = ["PiKachu", "Charmander", "Bulbasaur", "Squirtle"];


console.log(pokemon[0]); // Acessando o primeiro elemento do array
console.log(pokemon[1]); // Acessando o segundo elemento do array
console.log(pokemon[2]); // Acessando o terceiro elemento do array
console.log(pokemon[3]); // Acessando o quarto elemento do array


pokemon.pop(); // Remove o último elemento do array
console.log(pokemon); // Exibe o array após a remoção do último elemento    

pokemon.push("Jigglypuff"); // Adiciona um novo elemento ao final do array
console.log(pokemon); // Exibe o array após a adição do novo elemento   

pokemon.shift(); // Remove o primeiro elemento do array
console.log(pokemon); // Exibe o array após a remoção do primeiro elemento  

pokemon.unshift("Eevee"); // Adiciona um novo elemento ao início do array
console.log(pokemon); // Exibe o array após a adição do novo elemento no início 

pokemon.splice(1, 1); // Remove o elemento na posição 1 (Charmander)
console.log(pokemon); // Exibe o array após a remoção do elemento na posição 1

pokemon.splice(1, 0, "Snorlax"); // Adiciona um novo elemento na posição 1
console.log(pokemon); // Exibe o array após a adição do novo elemento na posição 1  

pokemon.splice(2, 1, "Gengar"); // Substitui o elemento na posição 2 por "Gengar"
console.log(pokemon); // Exibe o array após a substituição do elemento na posição 2 

pokemon.sort(); // Ordena o array em ordem alfabética
console.log(pokemon); // Exibe o array após a ordenação em ordem alfabética 

pokemon.reverse(); // Inverte a ordem dos elementos do array
console.log(pokemon); // Exibe o array após a inversão da ordem dos elementos

pokemon.forEach(function(pokemon) {
    console.log(pokemon); // Exibe cada elemento do array usando forEach
});

pokemon.forEach((pokemon) => {
    console.log(pokemon); // Exibe cada elemento do array usando arrow function
});

pokemon.forEach((pokemon, index) => {
    console.log(`O Pokémon na posição ${index} é: ${pokemon}`); // Exibe cada elemento do array com seu índice usando arrow function
});

pokemon.forEach((pokemon, index, array) => {
    console.log(`O Pokémon na posição ${index} é: ${pokemon}. O array completo é: ${array}`); // Exibe cada elemento do array com seu índice e o array completo usando arrow function
});

pokemon.forEach((pokemon, index, array) => {
    if (index === 0) {
        console.log(`O primeiro Pokémon é: ${pokemon}`); // Exibe o primeiro elemento do array  
    } else if (index === array.length - 1) {
        console.log(`O último Pokémon é: ${pokemon}`); // Exibe o último elemento do array
    } else {
        console.log(`O Pokémon na posição ${index} é: ${pokemon}`); // Exibe os elementos do array que não são o primeiro nem o último
    }
}); 


pokemon.includes("Pikachu"); // Verifica se o array contém "Pikachu" e retorna true ou false    
console.log(pokemon.includes("Pikachu")); // Exibe true ou false dependendo se "Pikachu" está no array

pokemon.indexOf("Bulbasaur"); // Retorna o índice do elemento "Bulbasaur" no array
console.log(pokemon.indexOf("Bulbasaur")); // Exibe o índice do elemento "Bulbasaur" no array

pokemon.slice(1, 3); // Retorna uma cópia de uma parte do array, do índice 1 até o índice 3 (não incluindo o índice 3)
console.log(pokemon.slice(1, 3)); // Exibe a cópia da parte do array do índice 1 até o índice 3 (não incluindo o índice 3)  

pokemon.join(", "); // Junta todos os elementos do array em uma string, separados por ", "
console.log(pokemon.join(", ")); // Exibe a string resultante da junção dos elementos do array, separados por ", "  

pokemon.map((pokemon) => {
    return pokemon.toUpperCase(); // Retorna um novo array com todos os elementos em maiúsculas
});
console.log(pokemon.map((pokemon) => pokemon.toUpperCase())); // Exibe o novo array com todos os elementos em maiúsculas    

pokemon.filter((pokemon) => {
    return pokemon.length > 7; // Retorna um novo array com os elementos que têm mais de 7 caracteres
});
console.log(pokemon.filter((pokemon) => pokemon.length > 7)); // Exibe o novo array com os elementos que têm mais de 7 caracteres       

pokemon.reduce((accumulator, currentValue) => {
    return accumulator + currentValue.length; // Retorna a soma do comprimento de todos os elementos do array
});
console.log(pokemon.reduce((accumulator, currentValue) => accumulator + currentValue.length, 0)); // Exibe a soma do comprimento de todos os elementos do array

pokemon.every((pokemon) => {
    return pokemon.length > 3; // Verifica se todos os elementos do array têm mais de 3 caracteres
});
console.log(pokemon.every((pokemon) => pokemon.length > 3)); // Exibe true ou false dependendo se todos os elementos do array têm mais de 3 caracteres

pokemon.some((pokemon) => {
    return pokemon.length > 10; // Verifica se pelo menos um elemento do array tem mais de 10 caracteres
});
console.log(pokemon.some((pokemon) => pokemon.length > 10)); // Exibe true ou false dependendo se pelo menos um elemento do array tem mais de 10 caracteres


pokemon.find((pokemon) => {
    return pokemon.length > 7; // Retorna o primeiro elemento do array que tem mais de 7 caracteres
});
console.log(pokemon.find((pokemon) => pokemon.length > 7)); // Exibe o primeiro elemento do array que tem mais de 7 caracteres

pokemon.findIndex((pokemon) => {
    return pokemon.length > 7; // Retorna o índice do primeiro elemento do array que tem mais de 7 caracteres
});
console.log(pokemon.findIndex((pokemon) => pokemon.length > 7)); // Exibe o índice do primeiro elemento do array que tem mais de 7 caracteres

pokemon.flat(); // Retorna um novo array com todos os elementos do array original "achatados" em um único nível
console.log(pokemon.flat()); // Exibe o novo array com todos os elementos do array original "achatados" em um único nível

pokemon.flatMap((pokemon) => {
    return pokemon.split(""); // Retorna um novo array com todos os elementos do array original "achatados" em um único nível e aplicando a função split em cada elemento
});
console.log(pokemon.flatMap((pokemon) => pokemon.split(""))); // Exibe o novo array com todos os elementos do array original "achatados" em um único nível e aplicando a função split em cada elemento

pokemon.fill("Ditto", 1, 3); // Preenche o array com "Ditto" do índice 1 até o índice 3 (não incluindo o índice 3)
console.log(pokemon); // Exibe o array após o preenchimento com "Ditto" do índice 1 até o índice 3 (não incluindo o índice 3)

pokemon.copyWithin(1, 0, 2); // Copia os elementos do índice 0 até o índice 2 (não incluindo o índice 2) para o índice 1
console.log(pokemon); // Exibe o array após a cópia dos elementos do índice 0 até o índice 2 (não incluindo o índice 2) para o índice 1

pokemon.toString(); // Converte o array em uma string
console.log(pokemon.toString()); // Exibe a string resultante da conversão do array em uma string

pokemon.valueOf(); // Retorna o array original
console.log(pokemon.valueOf()); // Exibe o array original

pokemon.entries(); // Retorna um novo objeto Array Iterator que contém os pares chave/valor para cada índice do array
console.log(pokemon.entries()); // Exibe o objeto Array Iterator que contém os pares chave/valor para cada índice do array

pokemon.keys(); // Retorna um novo objeto Array Iterator que contém as chaves (índices) do array
console.log(pokemon.keys()); // Exibe o objeto Array Iterator que contém as chaves (índices) do array

pokemon.values(); // Retorna um novo objeto Array Iterator que contém os valores do array
console.log(pokemon.values()); // Exibe o objeto Array Iterator que contém os valores do array

pokemon.findLast((pokemon) => {
    return pokemon.length > 7; // Retorna o último elemento do array que tem mais de 7 caracteres
});
console.log(pokemon.findLast((pokemon) => pokemon.length > 7)); // Exibe o último elemento do array que tem mais de 7 caracteres

pokemon.findLastIndex((pokemon) => {
    return pokemon.length > 7; // Retorna o índice do último elemento do array que tem mais de 7 caracteres
});
console.log(pokemon.findLastIndex((pokemon) => pokemon.length > 7)); // Exibe o índice do último elemento do array que tem mais de 7 caracteres

pokemon.at(2); // Retorna o elemento do array na posição 2
console.log(pokemon.at(2)); // Exibe o elemento do array na posição 2

pokemon.at(-1); // Retorna o último elemento do array
console.log(pokemon.at(-1)); // Exibe o último elemento do array    

pokemon.at(-2); // Retorna o penúltimo elemento do array
console.log(pokemon.at(-2)); // Exibe o penúltimo elemento do array

pokemon.concat(["Mewtwo", "Mew"]); // Retorna um novo array que é a concatenação do array original com o array passado como argumento
console.log(pokemon.concat(["Mewtwo", "Mew"])); // Exibe o novo array que é a concatenação do array original com o array passado como argumento

pokemon.includes("Pikachu"); // Verifica se o array contém "Pikachu" e retorna true ou false
console.log(pokemon.includes("Pikachu")); // Exibe true ou false dependendo se "Pikachu" está no array
pokemon.indexOf("Bulbasaur"); // Retorna o índice do elemento "Bulbasaur" no array
console.log(pokemon.indexOf("Bulbasaur")); // Exibe o índice do elemento "Bulbasaur" no array

pokemon.slice(1, 3); // Retorna uma cópia de uma parte do array, do índice 1 até o índice 3 (não incluindo o índice 3
console.log(pokemon.slice(1, 3)); // Exibe a cópia da parte do array do índice 1 até o índice 3 (não incluindo o índice 3)

pokmon.join(", "); // Junta todos os elementos do array em uma string, separados por ", "
console.log(pokemon.join(", ")); // Exibe a string resultante da junção dos elementos do array, separados por ", "

pokemon.map((pokemon) => {
    return pokemon.toUpperCase(); // Retorna um novo array com todos os elementos em maiúsculas
});
console.log(pokemon.map((pokemon) => pokemon.toUpperCase())); // Exibe o novo array com todos os elementos em maiúsculas
