const selecoesTipoRegistro = document.querySelector("#registros");

alterarTextoHtml = function(tag,valor) {
  document.querySelector(tag).textContent = valor;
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


function listarValores(id) {
  const campo = document.querySelector(id)
  return campo.value
}

function registro() {
  const tipoGasto = listarValores("#tipo-registro");
  const categoria = listarValores("#categoria");
  const campoValor = listarValores("#campo-valor");
  const calendario = listarValores("#calendario");

 const objeto = {
   tipo : tipoGasto,
   categoria : categoria,
   valor : campoValor,
   calendario : calendario
 };
  salvarJson(objeto);

}

function salvarJson(registros) {
  let json = JSON.stringify(registros);
  localStorage.setItem("registros",json);
  const formulario = document.querySelector("form");
  formulario.reset()
  window.alert(json)
};

