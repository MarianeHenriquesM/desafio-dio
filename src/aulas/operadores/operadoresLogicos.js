// Operadores logicos AND, OR e NOT 

// AND (&&)
// Para que a condição seja aceita é necessário que ambas sejam verdadeiras
let idade = 18
let vistosverificado = true
let resultado = ( (idade >= 18) && (vistosverificado === true) )
console.log("Você pode viajar para Disney: " + resultado)

// Para vencer a fase precisa ter 100 moedas E 1 utem estrela
let moedasColetadas = 100
let item = "Estrela"
let resultaDoJogo = (moedasColetadas === 100 ) && (item === "Estrela")
console.log("Você conseguiu vencer o jogo: " + resultaDoJogo)

// Verificar se é um dia de sol 
let dia = "manhã"
let tempoEnsolarado = "sol"
let resultaDoDoDia = (dia === "manha" || "tarde" ) && (tempoEnsolarado === "sol")
console.log("O dia de hoje é ensolarado? " + resultaDoDoDia)

// OR (||) O boneco só pode sair de estiver sol ou com guarda chuva
// Se uma das consições for verdadeira retorna true
let tempo = "chuva"
let itemSegurando = "guarda chuva"
let podeSair = (tempo !== "chuva") || (item === "guarda chuva")
console.log("O nosso personagem pode sair? " + podeSair)

// NOT (!) - nega uma afirmação
let tempoChuvoso = "chuva"
let resultadoDoTempo = tempo !== "chuva"
console.log("Esse tempo é diferente de chuva? " + resultadoDoTempo)

// Posso mudar a polaridade de uma função boelana com !
// caso eu coloque apenas ! alterade falso para verdadeiro e vice versa
// Mas se eu colocar !! altera para a polaridade inicial 
let tempoDeChuva = "Chuvoso"
let resultadoDoTempoChuvoso = tempoDeChuva === "Chuvoso"
console.log("Resultado sem alterar a polaridade: "+resultadoDoTempoChuvoso)//true
console.log("Resultado alterando a polaridade "+!resultadoDoTempoChuvoso)//false
console.log("Resultado da polaridade alterada e retoenando valor original "
     + !! resultadoDoTempoChuvoso)//true

// Mudando a polaridade de toda função com o parentese e o !
let tempoChuva = "chuva"
let horario = "8"
let resultadoDoTempoDeChuva = !((tempoChuva !== "chuva") && (horario > 6))
console.log(resultadoDoTempoDeChuva)
