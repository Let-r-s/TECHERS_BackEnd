    //////////////////////////// #2 ////////////////////////////////
// let ic = "5"
// let resultidade = idade * 7
// console.log ("A idade é " +resultidade+)

    function calcularIdade(idade) {
       let resultadoIdade = idade * 7
       console.log("A idade é " + resultadoIdade)
    }

    calcularIdade(9)

//////////////////////////////// #3 /////////////////////////////
// let pontos = 100
// let bonus = pontos * 0.20
// let total = pontos + bonus
// console.log(total)

function calcularTotal(pontos) {
    let bonus = pontos * 0.20
    let total = pontos + bonus
    return total
}

let resultado = calcularTotal(100)
console.log(resultado)


//////////////////////////////////// #4 /////////////////////////////////
// let idade = 16
// if (idade >= 18){
//     console.log("Acesso permitido")
// }
// else{
//     console.log("Acesso bloqueado: menor de idade")
// }

function verificarIdade(idade) {
    if (idade >= 18) {
        return "Acesso permitido"
    } else {
        return "Acesso bloqueado: menor de idade"
    }
}

console.log(verificarIdade(16))


////////////////////////////////// #5 ////////////////////////
// let temperature = 30

// if (temperature >= 30){
//      console.log("Está calor!")
// }else if (temperature > 15){
//     console.log("Está maneiro!")
// }else{
//     console.log("Está frio!")
// }

function verificarTemperatura(temperature) {
    if (temperature >= 30) {
        return "Está calor!"
    } else if (temperature > 15) {
        return "Está maneiro!"
    } else {
        return "Está frio!"
    }
}

console.log(verificarTemperatura(30))


///////////////////////////////// #6 ////////////////////////////
// let senhaCorreta = 1234
// let senhaDigitada = 134

// if (senhaDigitada == senhaCorreta){
//     console.log("Login realizado!")
// }else{
//     console.log("Senha incorreta!")
// }

function verificarSenha(senhaDigitada = 0) {
    let senhaCorreta = 1234

    if (senhaDigitada == senhaCorreta) {
        return "Login realizado!"
    } else {
        return "Senha incorreta!"
    }
}


/////////////////////////////////////// #7 /////////////////////////////
//console.log(verificarSenha())

//console.log("---EXERCICIO 7: cONTADOR DE LANÇAMENTO---")
//for(let i = 10; i>= 0; i--){
//    console.log(i)
//}

//console.log("decolar!");
//console.log("");

function contadorLancamento(inicio) {
    for (let i = inicio; i >= 0; i--) {
        console.log(i)
    }

    console.log("Decolar!")
}

contadorLancamento(10)

////////////////////////////// #8 ///////////////////////////////
//let num = 5;

//for (let i=0; i <= 10; i++){
//   let multi = 0;
//    multi = i * num;

//    console.log(multi)
//}

function tabuada(num) {
    let resultado = ""

    for (let i = 0; i <= 10; i++) {
        resultado += (i * num) + " "
    }

    return resultado
}

console.log(tabuada(5))


////////////////////////////////////////// #9 //////////////////////////////
//let progresso = 0;

//while(progresso < 100){
//progresso = progresso + 1;
    //progresso += 20;

//    console.log("Baixando..." + progresso)
//}

function baixarArquivo(limite = 100) {
    let progresso = 0;

    while (progresso < limite) {
        progresso++;
        console.log("Baixando... " + progresso + "%")
    }
}

baixarArquivo()
