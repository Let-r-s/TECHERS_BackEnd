function assarPizzaCaos(numero){
    setTimeout(() => {
        console.log('Pizza ${numero}pronto!');
    }, 1000);
}

function preparapedido(){
    console.log("Iniciando pedido...")

    for(let i = 1; i<=3; i++){
        assarPizzaCaos(i);
    }

    console.log("Pedido finalizado!")
}
preparapedido();

const myPromise = new Promise((resolve, reject) => {
    const sucesso = true;

    if(sucesso){
        resolve('Operação com sucesso!');
    }else{
        reject('Algo deu errado')
    }
});