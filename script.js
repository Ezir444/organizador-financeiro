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


document.getElementById("formulario").addEventListener("submit", function(evento) {
      evento.preventDefault(); // Impede o navegador de recarregar ou abrir outra aba

      // Pega os dados do formulário no formato padrão de POST
      const dados = new URLSearchParams(new FormData(this));

      fetch("http://localhost:8080/enviar", {
        method: "POST",
        body: dados
      })
      .then(res => res.text())
      .then(texto => {
        document.getElementById("resposta").innerText = texto; // Mostra a resposta na mesma tela
        this.reset(); // Limpa os campos do formulário
      })
      .catch(erro => console.error("Erro ao enviar:", erro));
    });