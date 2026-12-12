const selecoesTipoRegistro = document.querySelector("#registros");
const formulario = document.querySelector('#formulario');

validarFormulario = function(categoria,valor) {
  if (categoria.lenght === 0) {
    return false, "Categoria não pode estar vazia"
  }
  else if (valor < 0 || valor === 0) {
    return false, "Valor inválido, digite novamente"
  }
  
}

alterarTextoHtml = function(tag,valor) {
  document.querySelector(tag).textContent = valor;
}

pegarValoresHtml = function(tag) {
  return document.querySelector(tag).value;
}

selecoesTipoRegistro.addEventListener('click',(event) => {
  const selecionado = event.target.value;

  switch(selecionado) {
    case ("Ganho"):
      alterarTextoHtml("#label-registros","Tipo de Ganho");
      alterarTextoHtml("#label-categoria","Gasto");
      break
    case ("Gasto"): 
      alterarTextoHtml("#label-registros","Tipo de Gasto");
      alterarTextoHtml("#label-categoria","Ganho");
      break 
  };
});

console.log(formulario)
//Em teste, desejo fazer um formulario que pegue os valores dos inputs, desejo fazer salvamento depois com localStorage
formulario.addEventListener('submit',(event) => {
  event.preventDefault();
  const registros = {
    tipo : pegarValoresHtml("#registros"),
    categoria : pegarValoresHtml("#categoria"),
    valor : pegarValoresHtml("#campo-valor"),
    calendario : pegarValoresHtml("#calendario")
  }
});


