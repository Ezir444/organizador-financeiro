const selecoesTipoRegistro = document.querySelector("#registros");
const formulario = document.querySelector('#formulario');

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

//Em teste, desejo fazer um formulario que pegue os valores dos inputs, desejo fazer salvamento depois com localStorage
formulario.addEventListener('submit',function(event) {
  event.defaultPrevent();
  window.alert("oi")
});


