const buttonAll = document.getElementById("buttonall")
const buttonTradicionais = document.getElementById("buttontradicionais")
const buttonCarnes = document.getElementById("buttoncarnes")
const buttonMassas = document.getElementById("buttonmassas")
const buttonSobremesas = document.getElementById("buttonsobremesas")
const buttonBebidas = document.getElementById("buttonbebidas")

const itens = document.querySelectorAll(".item")

// função de filtro

function filter(categorias) {
  itens.forEach(item => {
    const nome = item.querySelector("p").innerText.toLowerCase();

    if (categorias === "all") { // Se o filtro for "Todos" continua o layout padrão
      item.style.display = "block";
    } else if (
      Array.isArray(categorias) // Condição If do filtro com array (mais de uma categoria, exemplo, bebidas)
        ? categorias.some(cat => nome.includes(cat))
        : nome.includes(categorias)
    ) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

// Adicionando os paramentros para o filtro de cada butão
buttonAll.addEventListener("click", () => filter("all"));
buttonTradicionais.addEventListener("click", () => filter("tradicional"));
buttonCarnes.addEventListener("click", () => filter("picanha"));
buttonMassas.addEventListener("click", () => filter("espaguete"));
buttonSobremesas.addEventListener("click", () => filter("taça"));
buttonBebidas.addEventListener("click", () => filter(["suco", "refrigerante"]));