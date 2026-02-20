function multi(x, y = 10){
    return x * y;
}

let resultados = multi(12, 5)
console.log(resultados)



function soma(...args){
    let sum = 0;

    for (let i of args) sum += i;
    return sum;
}

let x = soma (3, 9, 16, 25, 330)
console.log(x)

//FUNÇÃO SETA DE MULTIPLICAÇÃO
const m = (a,b) => {return a * b};
let n = m (5, 6)
console.log (n)

function printa(){
    let nomeAluno = "Lety";
    let nomeCurso = "Web Frontend"
    console.log('Olá {nomeAluno}, bem-vindo ao curso de {nomeCurso}!')
    console.log("");
}