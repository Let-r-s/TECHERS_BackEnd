import http from 'node:http'

const PORT = 3000

const server = http.createServer((request, response) => {
    const { url, method } = request

    response.setHeader('Content-Type', 'text/html; charset=utf-8')

    if (url === '/') {
        response.writeHead(200)
        response.end('<h1>Bem-vindo ao catálogo de filmes!</h1><p>Acesse /filmes ou /detalhes</p>')
    }
    else if (url === '/filmes') {
        response.writeHead(200)
        response.end('<h1>Lista de Filmes</h1><p>Vingadores, Homem-Aranha, Frozen</p>')
    }
    else if (url === '/detalhes') {
        response.writeHead(200)
        response.end('<h1>Detalhes do Filme</h1><p>Nome: Vingadores | Gênero: Ação | Ano: 2019</p>')
    }
    else {
        response.writeHead(404)
        response.end('<h1>404 - Página não encontrada</h1>')
    }
})

server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})