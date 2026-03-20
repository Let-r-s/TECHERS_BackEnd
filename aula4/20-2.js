import http from 'node:http'

const server = http.createServer((request, response) => {
    const {url, method} = request

    response.setHeader('Contect-type', 'text/html; charset=utf-8')

    if(url === '/'){
        response.writeHead(200)
        response.end('<h1>Bem vindo a home! !</h1><p>Tente acessar /aula ou /projetos</p>')
    }
    else if(url === '/aula'){
        response.writeHead(200)
        response.end('<h1>Paginas de aula</h1><p>Hoje estamos aprendendo sobre http</p>')
    }
    else if(url === '/projetos'){
        response.writeHead(200)
        response.end('<h1>Paginas de projetos</h1><p>Servidor node integrado com sucesso</p>')
    }
    else{
        response.writeHead(200)
        response.end('<h1>Pagina não encontrada</h1>')
    }
});

erver.listen(3000, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});