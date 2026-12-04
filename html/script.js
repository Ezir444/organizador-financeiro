function mudarTexto() {
    const valores = document.forms["formulario"]["tipo-registro"].value;
    console.log(valores)
    if (valores === "Ganho") {
        document.querySelector("#label-ganho").innerHTML = "Gasto";
    
    }
    else if (valores === "Gasto") {
        document.querySelector("#label-ganho").innerHTML = "Ganho";
    }
}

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
 }
  console.log(objeto)

}

