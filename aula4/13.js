//const item = {nome: "Poção", qtd: 5};

//const textoSalvar = JSON.stringify(item) //transformando em texto o objeto para salvar

//const objetoCarreado = JSON.parse(textoSalvar) //transformando o texto em objeto para usar

//import { writeFile } from 'fs';
//import fs from 'fs/promise';

//await fs.writeFile('teste.txt', 'Conteudo do arquivo');

//const conteudo = await fs.readFile('teste.txt', 'utf-8')
//console.log(conteudo)

//await fs.writeFile('teste.txt', "Conteudo do arquivo") //escrevendo em um arquivo

import fs from 'fs/promise'

const CAMINHO_ARQUIVO = './inventario.js'

//função para ler o banco de dados
async function lerBanco(){
    try{
        const dados = await fs.readFile(CAMINHO_ARQUIVO, 'UTF-8')
        return JSON.parse(dados)
    }catch(erro){
        return []
    }
}

//função salvar no banco de dados
async function salvarBanco(lista){
    const texto = JSON.stringify(lista, null, 2);
    await fs.writeFile(CAMINHO_ARQUIVO, texto)
}

const item = {nome: "Poção", qtd: 5};
//salvarBanco(item)