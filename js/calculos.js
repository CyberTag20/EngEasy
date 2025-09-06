function preencherMaterial(nome) {
  document.getElementById("material").value = nome;
}
let totalGeral = 0;

function preencherMaterial(material) {
  document.getElementById("material").value = material;
}

document
  .getElementById("formOrcamento")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    let material = document.getElementById("material").value;
    let quantidade = parseFloat(document.getElementById("quantidade").value);
    let preco = parseFloat(document.getElementById("preco").value);
    let total = quantidade * preco;

    let tabela = document.querySelector("#tabela tbody");
    let linha = `<tr>
                    <td>${material}</td>
                    <td>${quantidade}</td>
                    <td>R$ ${preco.toFixed(2)}</td>
                    <td>R$ ${total.toFixed(2)}</td>
                </tr>`;
    tabela.innerHTML += linha;

    totalGeral += total;
    document.getElementById("totalGeral").textContent = totalGeral.toFixed(2);

    document.getElementById("formOrcamento").reset();
  });
document.querySelectorAll(".material-card").forEach((card) => {
  card.addEventListener("click", () => {
    const tipo = card.dataset.type;
    document.querySelector("#materialSelecionado").value = tipo; // exemplo de input
  });
});
document.querySelectorAll(".material-card").forEach((card) => {
  card.addEventListener("click", (e) => {
    e.preventDefault(); // Evita navegação
    const tipo = card.querySelector(".titulo").textContent;

    mostrarMiniRelatorio(tipo);
  });
});

function mostrarMiniRelatorio(tipo) {
  const precos = {
    Cimento: "R$ 22,00 (saco)",
    Areia: "R$ 85,00 (m³)",
    Tinta: "R$ 140,00 (lata)",
    Cerâmica: "R$ 55,00 (m²)",
  };

  alert(
    `Mini relatório de ${tipo}\nPreço médio: ${precos[tipo]}\nClique para mais detalhes.`
  );
}
const precos = {
  cimento: { preco: 22, extra: "Usado para estruturas e reboco." },
  areia: { preco: 180, extra: "Ideal para concreto e assentamento." },
  tinta: { preco: 75, extra: "Cobertura média de 10m² por lata." },
  ceramica: { preco: 45, extra: "Preço médio por m² instalado." },
};

const cards = document.querySelectorAll(".card");
const relatorio = document.getElementById("mini-relatorio");
const titulo = document.getElementById("relatorio-titulo");
const precoEl = document.getElementById("relatorio-preco");
const extraEl = document.getElementById("relatorio-extra");
const fecharBtn = document.getElementById("fechar-relatorio");
const verMaisBtn = document.getElementById("ver-mais");

let materialSelecionado = "";

cards.forEach((card) => {
  card.addEventListener("click", () => {
    const material = card.getAttribute("data-material");
    materialSelecionado = material;
    titulo.textContent = material.charAt(0).toUpperCase() + material.slice(1);
    precoEl.textContent = `Preço médio: R$ ${precos[material].preco.toFixed(
      2
    )}`;
    extraEl.textContent = precos[material].extra;
    relatorio.style.display = "flex";
  });
});

fecharBtn.addEventListener("click", () => {
  relatorio.style.display = "none";
});

verMaisBtn.addEventListener("click", () => {
  // Aqui você pode acionar o cálculo automático
  document.querySelector("#material-input").value = materialSelecionado;
  relatorio.style.display = "none";
});
