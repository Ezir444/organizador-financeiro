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

addEventListener("submit", () => {const formulario = document.querySelector("#formulario") })
