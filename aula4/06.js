//async e await
//async é colocado antes de definição de uma função, retorna uma promise
//await só pode ser usado dento do async, ele faz o JS pausar leitura
//daquela funão até a promise ser resolvida;

// function assarPizza(numero){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if(numero === 4){
//                 reject("O forno quebrou na quarta pizza!")
//             }else{
//                 console.log(`Pizza ${numero} pronta!`)
//                 resolve(`Dados da Pizza ${numero}`)
//             }
//         }, 1000);
//     });
// }

// async function prepararPedido() {
//     console.log("Iniciando pedidos com Async")

//     try{
//         for(let i = 1; i <= 3; i++){
//             console.log(`Aguardando a pizza ${i}`)

//             const resultado = await assarPizza(i)

//             console.log(resultado)
//         }

//         console.log("Pedido finalizado!")
//     }catch (erro){
//         console.error(erro)
//     }finally{
//         console.log("Limpando a cozinha")
//     }
// }

// prepararPedido()

const esperar = (ms) => Promise(resolve => setTimeout(resolve, ms));

async function autenticarUsuario(email, senha){
    await esperar(1000);

    if (email === "aluno@escola.com" && senha === "1234"){
        console.log("Usuario autenticado!")

        return {nome: "Lelety", id: 1};
    }else{
        throw "Email ou senha incorretos"
    }
}

async function buscaFavoritos(usuarioId){
    await esperar(1500)
    console.log("Buscando Lista de Favoritos")
    return["TVD", "The BigBang Teoria", "Manifest"]
}

async function recomendarFavoritos(Favoritos){
    await esperar(500)
    console.log("Gerando recomendações baseada em: " + favoritos[2])
    return
}