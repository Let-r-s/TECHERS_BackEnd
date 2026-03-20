//import http, { request } from 'node:http'
//const server = http.createServer((request, response) =>{
    //aqui acontece a magica
//});

//ou

//const server1 = http.createServer();
//    server1.on('request', (request) =>{
//});

//server.listen(8080)

//const { method, url, headers} = request

//const userAgent = headers['user-agent']

import http from 'node:http'

const PORT = 3000

const server = http.createServer((request, response) => {
    //1- Identificação
    console.log(`Recebi uma requisição ${request.method} para ${request.url}`)

    //2- Idioma Comum
    response.setHeader('Content-type', 'text/html; charset=utf-8')

    //3- Confirmação de recebimento
    response.write('<h1>Olá mundo!<h1>')
    response.write('<p>Este é meu primeiro servidor<p>')

    //4- Contato
    response.write('<h1>Olá mundo!<h1>')
    response.write('<p>Este é meu primeiro servidor<p>')

    response.end()

});

server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});