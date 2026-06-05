function calcularIMC() {
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    
    if (!peso || !altura || peso <= 0 || altura <= 0) {
        alert("Por favor, insira valores válidos para peso e altura!");
        return;
    }
    
    const imc = peso / (altura * altura);
    
    let classificacao = "";
    let classeCSS = "";
    
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        classeCSS = "abaixo-peso";
    } else if (imc >= 18.5 && imc < 25) {
        classificacao = "Peso normal";
        classeCSS = "peso-normal";
    } else if (imc >= 25 && imc < 30) {
        classificacao = "Sobrepeso";
        classeCSS = "sobrepeso";
    } else if (imc >= 30 && imc < 35) {
        classificacao = "Obesidade Grau I";
        classeCSS = "obesidade";
    } else if (imc >= 35 && imc < 40) {
        classificacao = "Obesidade Grau II";
        classeCSS = "obesidade";
    } else {
        classificacao = "Obesidade Grau III";
        classeCSS = "obesidade";
    }
    
    document.getElementById("valorIMC").textContent = `Seu IMC: ${imc.toFixed(2)}`;
    
    const elementoClassificacao = document.getElementById("classificacao");
    elementoClassificacao.textContent = classificacao;
    elementoClassificacao.className = `classificacao ${classeCSS}`;
    
    document.getElementById("resultado").classList.remove("oculto");
}

document.addEventListener("DOMContentLoaded", function() {
    const inputPeso = document.getElementById("peso");
    const inputAltura = document.getElementById("altura");
    
    inputPeso.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            calcularIMC();
        }
    });
    
    inputAltura.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            calcularIMC();
        }
    });
});