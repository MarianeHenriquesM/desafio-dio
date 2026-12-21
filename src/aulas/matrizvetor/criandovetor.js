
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
