
document.getElementById("reboco-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const altura = parseFloat(document.getElementById("altura").value);
    const largura = parseFloat(document.getElementById("largura").value);
    const qtdParedes = parseInt(
        document.getElementById("qtd-paredes").value
    );
    const portas = parseInt(document.getElementById("portas").value);
    const janelas = parseInt(document.getElementById("janelas").value);
    const espessura =
        parseFloat(document.getElementById("espessura").value) / 100; // cm → m
    const usoCal = document.getElementById("uso-cal").value === "sim";

    const areaTotal = altura * largura * qtdParedes;
    const areaPortas = portas * 0.8 * 2.1;
    const areaJanelas = janelas * 1.2 * 1.2;
    const areaLiquida = areaTotal - areaPortas - areaJanelas;

    const volumeArgamassa = areaLiquida * espessura;

    // Traços
    let cimento,
        areia,
        cal = 0;
    const totalPartes = usoCal ? 8 : 5; // 1 cimento + 1 cal + 6 areia ou 1 cimento + 4 areia

    cimento = volumeArgamassa * (1 / totalPartes);
    if (usoCal) cal = cimento; // mesmo volume do cimento
    areia = volumeArgamassa * (usoCal ? 6 / 8 : 4 / 5);

    const cimentoKg = cimento * 1440; // densidade kg/m³
    const sacosCimento = cimentoKg / 50;

    const resultadoHTML = `
              <h2>Resultado</h2>
              <p><strong>Área útil:</strong> ${areaLiquida.toFixed(2)} m²</p>
              <p><strong>Volume de argamassa:</strong> ${volumeArgamassa.toFixed(
        3
    )} m³</p>
              <ul>
                <li><strong>Cimento:</strong> ${cimentoKg.toFixed(
        1
    )} kg (${sacosCimento.toFixed(1)} sacos de 50kg)</li>
                <li><strong>Areia:</strong> ${areia.toFixed(3)} m³</li>
                ${usoCal
            ? `<li><strong>Cal hidratada:</strong> ${cal.toFixed(3)} m³</li>`
            : ""
        }
              </ul>
              <button type="button" onclick="importarResultadoReboco()">Importar Resultado para Relatórios</button>
            `;

    document.getElementById("resultado").innerHTML = resultadoHTML;

    // Custo estimado do reboco (material + mão de obra)
    const custoReboco = areaLiquida * 25; // R$ 25,00 por m² (estimativa)

    // Salvar no localStorage para a página de relatórios
    const dadosRelatorio = {
        tipo: "Cálculo de Reboco",
        areaLiquida: areaLiquida.toFixed(2),
        volumeArgamassa: volumeArgamassa.toFixed(3),
        cimento: cimentoKg.toFixed(1),
        sacos: sacosCimento.toFixed(1),
        areia: areia.toFixed(3),
        cal: usoCal ? cal.toFixed(3) : 0,
        custo: custoReboco.toFixed(2).replace(".", ","),
        data: new Date().toLocaleDateString("pt-BR"),
    };

    localStorage.setItem("relatorioReboco", JSON.stringify(dadosRelatorio));
});

const toggleBtn = document.getElementById("toggleThemeBtn");
if (toggleBtn) {
    const isDark = localStorage.getItem("tema") === "escuro";

    if (isDark) {
        document.body.classList.add("dark-mode");
        toggleBtn.textContent = "☀️";
    }

    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const darkModeAtivo = document.body.classList.contains("dark-mode");
        toggleBtn.textContent = darkModeAtivo ? "☀️" : "🌙";
        localStorage.setItem("tema", darkModeAtivo ? "escuro" : "claro");
    });
}

// Fecha todos os dropdowns
function fecharDropdowns() {
    document.querySelectorAll(".dropdown").forEach((drop) => {
        drop.classList.remove("active");
    });
}

// Toggle dropdown ao clicar
document.querySelectorAll(".dropdown-toggle").forEach((btn) => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation(); // evita que o clique propague
        const dropdown = btn.parentElement;

        const isOpen = dropdown.classList.contains("active");
        fecharDropdowns(); // fecha todos

        if (!isOpen) {
            dropdown.classList.add("active"); // abre só o atual
        }
    });
});

// Fecha se clicar fora

window.addEventListener("click", () => {
    fecharDropdowns();
});

function importarResultadoReboco() {
    alert('Resultado importado com sucesso para a página de Relatórios!');
    window.location.href = 'relatorios.html';
}
