//async function carregarInterface() {
  //console.log("🚀 Carregando sistema de streaming...");
  // 1. Tente (try) autenticar o usuário "aluno@escola.com" com a senha "1234"
  // 2. Aguarde (await) a autenticação para pegar o ID do usuário
  // 3. Aguarde buscar os favoritos usando esse ID
  // 4. Aguarde a recomendação de filme baseada nos favoritos
  // 5. Mostre o filme recomendado no console
  // 6. Capture (catch) qualquer erro e exiba na tela
  // 7. No final (finally), diga "Sessão encerrada."
//}
//carregarInterface();hgh



function esperar(ms){
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function autenticarUsuario(email, senha){
  await esperar(1000)
  console.log("Autenticando usuario...")
  return 1
}

async function buscarFavoritos(idUsuario){
  await esperar(1000)
  console.log("Buscando favoritos...")
  return ["TVD", "The BigBang Theory", "Manifest"]
}

async function recomendarFilme(favoritos){
  await esperar(1000)
  console.log("Gerando recomendacao...")
  return "Interestelar"
}

async function carregarInterface(){
  console.log("Carregando sistema...")

  try{
    const idUsuario = await autenticarUsuario("aluno@escola.com","1234")
    const favoritos = await buscarFavoritos(idUsuario)
    const filme = await recomendarFilme(favoritos)

    console.log("Filme recomendado:", filme)

  }catch(erro){
    console.log("Erro:", erro)

  }finally{
    console.log("Sessao encerrada")
  }
}

carregarInterface()