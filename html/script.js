function mudarTexto() {
    const valores = document.forms["formulario"]["tipo-registro"].value;
    console.log(valores)
    if (valores === "Ganho") {
        document.querySelector("#label-ganho").innerHTML = "Gasto"
    
    }
    else if (valores === "Gasto") {
        document.querySelector("#label-ganho").innerHTML = "Ganho" 
    }
    

} 

const formulario = domument.querySelector("#formulario")

