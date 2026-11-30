function mudarTexto() {
    let valores = document.forms["formulario"]["tipo-registro"].value;
    console.log(valores)
    if (valores === "Ganhos") {
        document.querySelector("#label-ganho").innerHTML = "Gastos"
    
    }
    else if (valores === "Gastos") {
        document.querySelector("#label-ganho").innerHTML = "Ganho" 
    }
    

} 
function armazenarRegistro() {
    valor = document.querySelector("#tipo-ganho")
    console.log(typeof valor)
}

function mostrarLista() {

}