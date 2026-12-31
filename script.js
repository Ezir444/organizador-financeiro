const formulario = document.querySelector('.formulario');
const mensagem = document.querySelector('.mensagem-alerta');

dataAtual = function(calendario) {
  if (calendario.length === 0) {
    const dataAtual = new Date().toLocaleDateString('pt-BR');
    return dataAtual
  }
  else {
    return calendario;
  }
};

formulario.addEventListener('submit',(event) => {
  event.preventDefault();
  const categoria = document.querySelector('#categoria');
  const valor = document.querySelector('#input-valor');
  const calendario = document.querySelector('#calendario');
  const campoDescricao = document.querySelector('#campo-descricao');

  const tipoCategoria = categoria.value.trim();
  const valorGasto = valor.value;
  const diaRegistrado = calendario.value;
  const descricao = campoDescricao.value.trim()
  
  const listaSalvaNoSite = JSON.parse(localStorage.getItem('registros') || [])
  listaSalvaNoSite[tipoCategoria] = {"dinheiro" : valorGasto,"dia" : dataAtual(diaRegistrado), "descricao" : descricao}
  const registroEmString = JSON.stringify(listaSalvaNoSite)



  
  localStorage.setItem('registros',registroEmString)
  mensagem.textContent = `Categoria: ${categoria.value.trim()}, Valor: ${valor.value}, Dia: ${calendario.value}`;
})



