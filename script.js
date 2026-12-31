const formulario = document.querySelector('.formulario');
const mensagem = document.querySelector('.mensagem-alerta');


formulario.addEventListener('submit',(event) => {
  event.preventDefault();
  const categoria = document.querySelector('#categoria');
  const valor = document.querySelector('#input-valor');
  const calendario = document.querySelector('#calendario');

  const tipoCategoria = categoria.value.trim();
  const valorGasto = valor.value;
  const diaRegistrado = calendario.value;

  const registros = {[tipoCategoria] : {"dinheiro" : valorGasto, "dia" : diaRegistrado}}

  const registroEmString = JSON.stringify(registros)



  
  localStorage.setItem('registros',registroEmString)
  mensagem.textContent = `Categoria: ${categoria.value.trim()}, Valor: ${valor.value}, Dia: ${calendario.value}`;
})


