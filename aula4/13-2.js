function create(nome, categoria, quantidade) {
  const item = {
    nome: nome,
    categoria: categoria,
    quantidade: quantidade
  };

  return item;
}

// exemplo de uso
const novoItem = create("Pizza", "Alimento", 2);
console.log(novoItem);