// Adiciona 'orcamento-detalhado' ao array de botões
document.querySelector(
  ".button-bar"
).innerHTML += `<div class="tool-button" onclick="toggleCalc('orcamento-detalhado')"><img src="https://cdn-icons-png.flaticon.com/512/3233/3233486.png" alt="Orçamento"/>Orçamento Detalhado</div>`;

// Dados do Orçamento
const dadosOrcamento = [
  {
    item: "1",
    sinapi: "",
    descricao: "SERVIÇOS PRELIMINARES/INSTALAÇÃO DO CANTEIRO DE OBRAS",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 1404.0,
  },
  {
    item: "1.1",
    sinapi: "85422",
    descricao: "Preparo manual de terreno s/ raspagem superficial",
    unid: "m²",
    precoUnit: 5.85,
    quant: 200.0,
    precoTotal: 1170.0,
  },
  {
    item: "1.2",
    sinapi: "73859/002",
    descricao: "Capina e limpeza manual de terreno",
    unid: "m²",
    precoUnit: 1.17,
    quant: 200.0,
    precoTotal: 234.0,
  },
  {
    item: "3",
    sinapi: "",
    descricao: "ADMINISTRAÇÃO LOCAL",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 52408.8,
  },
  {
    item: "3.1",
    sinapi: "2707",
    descricao: "Engenheiro responsável",
    unid: "h",
    precoUnit: 97.48,
    quant: 240.0,
    precoTotal: 23395.2,
  },
  {
    item: "3.2",
    sinapi: "4083",
    descricao: "Encarregado geral de obras",
    unid: "h",
    precoUnit: 20.61,
    quant: 528.0,
    precoTotal: 10882.08,
  },
  {
    item: "3.3",
    sinapi: "4069",
    descricao: "Mestre de obras",
    unid: "h",
    precoUnit: 34.34,
    quant: 528.0,
    precoTotal: 18131.52,
  },
  {
    item: "4",
    sinapi: "",
    descricao: "MOVIMENTO DE TERRA",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 85.5,
  },
  {
    item: "4.01",
    sinapi: "93358",
    descricao: "Escavação manual de valas(baldrames)",
    unid: "m³",
    precoUnit: 57.91,
    quant: 1.48,
    precoTotal: 85.5,
  },
  {
    item: "4.02",
    sinapi: "55835",
    descricao: "Reaterro manual de valas",
    unid: "m³",
    precoUnit: 51.24,
    quant: 0.0,
    precoTotal: 0.0,
  },
  {
    item: "5",
    sinapi: "",
    descricao: "FUNDAÇÃO",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 3690.75,
  },
  {
    item: "5.01",
    sinapi: "96523",
    descricao:
      "Escavação manual para bloco de coroamento ou sapata, com previsão de fôrma.",
    unid: "m³",
    precoUnit: 68.17,
    quant: 1.62,
    precoTotal: 110.44,
  },
  {
    item: "5.02",
    sinapi: "96529",
    descricao:
      "Fabricação, montagem e desmontagem de fôrma para sapata, em madeira serrada, e=25 mm, 1 utilização.",
    unid: "m²",
    precoUnit: 224.11,
    quant: 8.64,
    precoTotal: 1936.31,
  },
  {
    item: "5.03",
    sinapi: "96545",
    descricao:
      "Armação de bloco, viga baldrame ou sapata utilizando aço ca-50 de 8 mm - montagem.",
    unid: "kg",
    precoUnit: 11.3,
    quant: 99.0,
    precoTotal: 1118.7,
  },
  {
    item: "5.04",
    sinapi: "96558",
    descricao:
      "Concretagem de sapatas, fck 30 mpa, com uso de bomba lançamento, adensamento e acabamento.",
    unid: "m³",
    precoUnit: 324.26,
    quant: 1.62,
    precoTotal: 525.3,
  },
  {
    item: "6",
    sinapi: "",
    descricao: "ESTRUTURA",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 12010.64,
  },
  {
    item: "6.01",
    sinapi: "74141/001",
    descricao: "Laje pré-fabricada para piso e = 8cm",
    unid: "m²",
    precoUnit: 70.4,
    quant: 44.84,
    precoTotal: 3157.0,
  },
  {
    item: "6.02",
    sinapi: "92762",
    descricao:
      "Armação de pilar de uma estrutura de concreto armado em um edifício de múltiplos pavimentos utilizando aço ca-50 de 10,0 mm - montagem.",
    unid: "kg",
    precoUnit: 8.07,
    quant: 62.19,
    precoTotal: 501.9,
  },
  {
    item: "6.03",
    sinapi: "92263",
    descricao: "Fabricação de forma para pilares com chapa de madeira 17mm",
    unid: "m²",
    precoUnit: 86.69,
    quant: 22.68,
    precoTotal: 1966.13,
  },
  {
    item: "6.04",
    sinapi: "92722",
    descricao: "Concretagem de pilares com uso de bomba",
    unid: "m³",
    precoUnit: 309.69,
    quant: 1.13,
    precoTotal: 351.19,
  },
  {
    item: "6.05",
    sinapi: "92762",
    descricao:
      "Armação de viga de uma estrutura convencional de concreto armado em um edifício de múltiplos pavimentos utilizando aço ca-50 de 10,0 mm - montagem.",
    unid: "kg",
    precoUnit: 8.07,
    quant: 201.24,
    precoTotal: 1624.01,
  },
  {
    item: "6.06",
    sinapi: "92265",
    descricao: "Fabricação de forma para vigas com chapa de madeira 17mm",
    unid: "m²",
    precoUnit: 66.19,
    quant: 48.92,
    precoTotal: 3238.28,
  },
  {
    item: "6.07",
    sinapi: "92731",
    descricao: "Concretagem de vigas com uso de bomba",
    unid: "m³",
    precoUnit: 319.44,
    quant: 3.67,
    precoTotal: 1172.12,
  },
  {
    item: "7",
    sinapi: "",
    descricao: "PAREDES E VEDAÇÃO",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 12708.41,
  },
  {
    item: "7.01",
    sinapi: "87496",
    descricao:
      "Alvenaria de vedação de blocos cerâmicos furados na horizontal de 9x19x19cm (espessura 9cm) de paredes com área líquida menor que 6m² sem vãos e argamassa de assentamento com preparo manual. + mão de obra",
    unid: "m²",
    precoUnit: 65.33,
    quant: 145.16,
    precoTotal: 9483.04,
  },
  {
    item: "7.02",
    sinapi: "87879",
    descricao: "Chapisco + mão de obra",
    unid: "m²",
    precoUnit: 2.85,
    quant: 145.16,
    precoTotal: 413.69,
  },
  {
    item: "7.03",
    sinapi: "87545",
    descricao: "Reboco, traço 1:2:8 preparo com betoneira + mão de obra",
    unid: "m²",
    precoUnit: 19.37,
    quant: 145.16,
    precoTotal: 2811.67,
  },
  {
    item: "8",
    sinapi: "",
    descricao: "COBERTURA",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 5712.85,
  },
  {
    item: "8.01",
    sinapi: "92540",
    descricao: "Estrutura para telhado em madeira de 1ª qualidade",
    unid: "m²",
    precoUnit: 59.39,
    quant: 50.99,
    precoTotal: 3028.51,
  },
  {
    item: "8.02",
    sinapi: "94201",
    descricao:
      "Telhamento com telha cerâmica capa-canal,tipo colonial, com até 2 águas, incluso transporte vertical.",
    unid: "m²",
    precoUnit: 45.03,
    quant: 50.99,
    precoTotal: 2296.27,
  },
  {
    item: "8.03",
    sinapi: "94219",
    descricao: "Cumeeira",
    unid: "m",
    precoUnit: 24.53,
    quant: 15.82,
    precoTotal: 388.06,
  },
  {
    item: "9",
    sinapi: "",
    descricao: "INSTALAÇÕES ELÉTRICAS",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 2156.87,
  },
  {
    item: "9.01",
    sinapi: "84402",
    descricao:
      "Quadro de distribuição geral p/ 6 disjuntores termomagnetico monopolares de embutir",
    unid: "unid",
    precoUnit: 69.26,
    quant: 1.0,
    precoTotal: 69.26,
  },
  {
    item: "9.02",
    sinapi: "91844",
    descricao:
      'Eletroduto flexível corrugado, pvc, dn 25 mm (3/4"), para circuitos terminais, instalado em laje - fornecimento e instalação',
    unid: "m",
    precoUnit: 4.22,
    quant: 100.0,
    precoTotal: 422.0,
  },
  {
    item: "9.03",
    sinapi: "91854",
    descricao:
      'Eletroduto flexível corrugado, pvc, dn 25 mm (3/4"), para circuitos terminais, instalado em parede - fornecimento e instalação',
    unid: "m",
    precoUnit: 5.98,
    quant: 0.0,
    precoTotal: 0.0,
  },
  {
    item: "9.04",
    sinapi: "91926",
    descricao:
      "Cabo de cobre flexível isolado, 2,5 mm², anti-chama 450/750 v, para circuitos terminais - fornecimento e instalação",
    unid: "m",
    precoUnit: 2.37,
    quant: 300.0,
    precoTotal: 711.0,
  },
  {
    item: "9.05",
    sinapi: "91930",
    descricao:
      "Cabo de cobre flexível isolado, 6 mm², anti-chama 450/750 v, para circuitos terminais - fornecimento e instalação. Af_12/2015",
    unid: "m",
    precoUnit: 5.16,
    quant: 50.0,
    precoTotal: 258.0,
  },
  {
    item: "9.06",
    sinapi: "74130/01",
    descricao:
      "Disjuntor termomagnetico monopolar padrao nema (americano) 10 a 30a 240v, fornecimento e instalacao",
    unid: "unid",
    precoUnit: 13.45,
    quant: 4.0,
    precoTotal: 53.8,
  },
  {
    item: "9.07",
    sinapi: "91953",
    descricao:
      "Interruptor simples (1 módulo), 10a/250v, incluindo suporte e placa – fornecimento e instalação.",
    unid: "unid",
    precoUnit: 18.95,
    quant: 7.0,
    precoTotal: 132.65,
  },
  {
    item: "9.08",
    sinapi: "91996",
    descricao:
      "Tomada média de embutir (1 módulo), 2p+t 10 a, incluindo suporte e placa - fornecimento e instalação.",
    unid: "unid",
    precoUnit: 22.46,
    quant: 16.0,
    precoTotal: 359.36,
  },
  {
    item: "9.09",
    sinapi: "91993",
    descricao:
      "Tomada alta de embutir p/ chuveiro (1 módulo), 2p+t 20 a, incluindo suporte e placa - fornecimento e instalação.",
    unid: "unid",
    precoUnit: 30.43,
    quant: 2.0,
    precoTotal: 60.86,
  },
  {
    item: "9.10",
    sinapi: "93040",
    descricao:
      "Lâmpada fluorescente compacta 15 w 2u, base e27 - fornecimento e instalação",
    unid: "unid",
    precoUnit: 14.99,
    quant: 6.99,
    precoTotal: 89.94,
  },
  {
    item: "10.01",
    sinapi: "",
    descricao: "INSTALAÇÕES HIDRÁULICAS",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 1239.57,
  },
  {
    item: "10.01.01",
    sinapi: "89957",
    descricao:
      "Ponto de consumo terminal de água fria (subramal) com tubulação de pvc, dn 25 mm, instalado em ramal de água, inclusos rasgo e chumbamento em alvenaria, para pia, chuveiro, tanque, lavatorio e outros.",
    unid: "unid",
    precoUnit: 96.27,
    quant: 5.0,
    precoTotal: 481.35,
  },
  {
    item: "10.01.09",
    sinapi: "94494",
    descricao:
      "Registro de gaveta bruto, latão, roscável, 3/4, instalado em reservação de água de edificação que possua reservatório de fibra/fibrocimento fornecimento e instalação.",
    unid: "unid",
    precoUnit: 41.53,
    quant: 1.0,
    precoTotal: 41.53,
  },
  {
    item: "10.01.10",
    sinapi: "89985",
    descricao:
      "Registro de pressão para chuveiro, latão, roscável, 3/4, com acabamento e canopla cromados. fornecido e instalado em ramal de água.",
    unid: "unid",
    precoUnit: 46.44,
    quant: 1.0,
    precoTotal: 46.44,
  },
  {
    item: "10.01.11",
    sinapi: "88503",
    descricao: "Caixa d´água em polietileno, 1000 litros, com acessórios",
    unid: "unid",
    precoUnit: 670.25,
    quant: 1.0,
    precoTotal: 670.25,
  },
  {
    item: "10.01.12",
    sinapi: "88504",
    descricao: "Caixa d´água em polietileno, 500 litros, com acessórios",
    unid: "unid",
    precoUnit: 542.7,
    quant: 0.0,
    precoTotal: 0.0,
  },
  {
    item: "10.02",
    sinapi: "",
    descricao: "INSTALAÇÕES SANITÁRIAS",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 1859.82,
  },
  {
    item: "10.02.01",
    sinapi: "73658",
    descricao:
      "Ligação domiciliar de esgoto dn 100mm, da casa até a caixa, composto por 10,0m tubo de pvc esgoto predial dn 100mm e caixa de alvenaria com tampa de concreto - fornecimento e instalação",
    unid: "unid",
    precoUnit: 472.9,
    quant: 3.0,
    precoTotal: 1418.7,
  },
  {
    item: "10.02.02",
    sinapi: "74051/01",
    descricao:
      "Caixa de gordura dupla em concreto pre-moldado dn 60mm com tampa - fornecimento e instalacao",
    unid: "unid",
    precoUnit: 183.58,
    quant: 1.0,
    precoTotal: 183.58,
  },
  {
    item: "10.02.03",
    sinapi: "74104/01",
    descricao:
      "Caixa de inspeção em alvenaria de tijolo maciço 60x60x60cm, revestida internamento com barra lisa (cimento e areia, traço 1:4) e=2,0cm, com tampa pré-moldada de concreto e fundo de concreto 15mpa tipo c - escavação e confecção",
    unid: "unid",
    precoUnit: 128.77,
    quant: 2.0,
    precoTotal: 257.54,
  },
  {
    item: "10.03",
    sinapi: "",
    descricao: "SUMIDOURO",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 0.0,
  },
  {
    item: "10.03.01",
    sinapi: "",
    descricao:
      "Sumidouro em alvenaria de tijolos cerâmicos de 1 vez a crivo, diâmetro de 1,50 m, altura de 3,50 m, com tampa em concreto armada diâmetro de 1,60 m e espessura de 10 cm.",
    unid: "unid",
    precoUnit: "",
    quant: "",
    precoTotal: 0.0,
  },
  {
    item: "10.04",
    sinapi: "",
    descricao: "TANQUE SÉPTICO",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 0.0,
  },
  {
    item: "10.04.01",
    sinapi: "",
    descricao:
      "Fossa séptica em alvenaria de tijolos cerâmicos, dimensões externas 2,41X1,41X164 m, revestida internamente co barra lisa,e tampa em concreto armado com espessura de 10 cm.",
    unid: "m²",
    precoUnit: 3.4,
    quant: "",
    precoTotal: 0.0,
  },
  {
    item: "10.04.02",
    sinapi: "",
    descricao:
      "Laje de fundo da fossa executada em concreto (fck=21 MPa) e com espessura mínima de 8 cm",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 0.0,
  },
  {
    item: "11",
    sinapi: "",
    descricao: "INSTALAÇÕES METAIS e ACESSÓRIOS",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 1593.85,
  },
  {
    item: "11.1",
    sinapi: "86888",
    descricao:
      "Vaso sanitário sifonado com caixa acoplada louça branca - fornecimento e instalação.",
    unid: "unid",
    precoUnit: 335.95,
    quant: 1.0,
    precoTotal: 335.95,
  },
  {
    item: "11.2",
    sinapi: "",
    descricao:
      "Assento para vaso sanitário, de plástico, padrão popular - fornecimento e instalação)",
    unid: "unid",
    precoUnit: 35.0,
    quant: 1.0,
    precoTotal: 35.0,
  },
  {
    item: "11.3",
    sinapi: "",
    descricao: "Chuveiro eletrico popular , c/ braço de aluminio, instalado",
    unid: "unid",
    precoUnit: 60.0,
    quant: 1.0,
    precoTotal: 60.0,
  },
  {
    item: "11.4",
    sinapi: "86902",
    descricao:
      "Lavatório louça branca com coluna, *44 x 35,5* cm, padrão popular - fornecimento e instalação.",
    unid: "unid",
    precoUnit: 182.86,
    quant: 2.0,
    precoTotal: 365.72,
  },
  {
    item: "11.5",
    sinapi: "86906",
    descricao:
      'Torneira cromada de mesa, 1/2" ou 3/4", para lavatório, padrão popular - fornecimento e instalação.',
    unid: "unid",
    precoUnit: 39.15,
    quant: 3.0,
    precoTotal: 117.45,
  },
  {
    item: "11.6",
    sinapi: "86909",
    descricao:
      'Torneira cromada tubo móvel, de mesa, 1/2" ou 3/4", para pia de cozinha, padrão alto - fornecimento e instalação.',
    unid: "unid",
    precoUnit: 78.16,
    quant: 3.0,
    precoTotal: 234.48,
  },
  {
    item: "11.7",
    sinapi: "86924",
    descricao:
      "Tanque de louça branca suspenso, 18l ou equivalente, incluso sifão tipo garrafa em pvc, válvula plástica e torneira de plástico - fornecimento e instalação.",
    unid: "unid",
    precoUnit: 387.98,
    quant: 1.0,
    precoTotal: 387.98,
  },
  {
    item: "11.8",
    sinapi: "9535",
    descricao:
      "Chuveiro eletrico comum corpo plastico tipo ducha, fornecimento e instalacao",
    unid: "unid",
    precoUnit: 57.27,
    quant: 1.0,
    precoTotal: 57.27,
  },
  {
    item: "12",
    sinapi: "",
    descricao: "REVESTIMENTOS",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 4259.82,
  },
  {
    item: "12.01",
    sinapi: "87249",
    descricao: "Revestimento cerâmico tipo esmaltada 45x45cm",
    unid: "m²",
    precoUnit: 45.89,
    quant: 92.83,
    precoTotal: 4259.82,
  },
  {
    item: "13",
    sinapi: "",
    descricao: "PISOS INTERNOS E EXTERNOS",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 3104.09,
  },
  {
    item: "13.01",
    sinapi: "68325",
    descricao: "Piso em concreto e=7cm",
    unid: "m²",
    precoUnit: 41.6,
    quant: 44.84,
    precoTotal: 1865.5,
  },
  {
    item: "13.03",
    sinapi: "73406",
    descricao: "Contrapiso em argamassa traço 1:4 e=2cm preparo manual",
    unid: "m²",
    precoUnit: 27.62,
    quant: 44.84,
    precoTotal: 1238.59,
  },
  {
    item: "14",
    sinapi: "",
    descricao: "ESQUADRIAS",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 4200.32,
  },
  {
    item: "14.01",
    sinapi: "91312",
    descricao:
      "Kit de porta de madeira para pintura, semi-oca (leve ou média), padrão popular, 60x210cm, espessura de 3,5cm, itens inclusos: dobradiças, montagem e instalação do batente, fechadura com execução do furo - fornecimento e instalação.",
    unid: "unid",
    precoUnit: 559.29,
    quant: 2.0,
    precoTotal: 1118.58,
  },
  {
    item: "14.02",
    sinapi: "91314",
    descricao:
      "Kit de porta de madeira para pintura, semi-oca (leve ou média), padrão popular, 80x210cm, espessura de 3,5cm, itens inclusos: dobradiças, montagem e instalação do batente, fechadura com execução do furo - fornecimento e instalação.",
    unid: "unid",
    precoUnit: 622.05,
    quant: 0.0,
    precoTotal: 0.0,
  },
  {
    item: "14.03",
    sinapi: "94565",
    descricao:
      "Janela de aço de correr, 2 folhas, fixação com parafuso sobre contramarco (exclusive contramarco), com vidros, padronizada",
    unid: "m²",
    precoUnit: 382.06,
    quant: 7.5,
    precoTotal: 2865.45,
  },
  {
    item: "14.04",
    sinapi: "94559",
    descricao:
      "Janela de aço basculante, fixação com argamassa, sem vidros,padronizada",
    unid: "m²",
    precoUnit: 450.61,
    quant: 0.48,
    precoTotal: 216.29,
  },
  {
    item: "15",
    sinapi: "",
    descricao: "PINTURAS",
    unid: "",
    precoUnit: "",
    quant: "",
    precoTotal: 16568.96,
  },
  {
    item: "15.01",
    sinapi: "88487",
    descricao: "Pintura com tinta látex pva em paredes, duas demãos",
    unid: "m²",
    precoUnit: 7.8,
    quant: 435.47,
    precoTotal: 3396.65,
  },
  {
    item: "15.02",
    sinapi: "88486",
    descricao: "Pintura com tinta látex pva em tetos, duas demãos",
    unid: "m²",
    precoUnit: 8.81,
    quant: 134.53,
    precoTotal: 1185.22,
  },
  {
    item: "15.03",
    sinapi: "96135",
    descricao:
      "Aplicação manual de massa acrílica em paredes externas de casas, duas demãos.",
    unid: "m²",
    precoUnit: 21.03,
    quant: 570.0,
    precoTotal: 11987.09,
  },
];

function preencherTabelaOrcamento() {
  const tbody = document.getElementById("orcamento-tabela-corpo");
  tbody.innerHTML = ""; // Limpa a tabela antes de preencher

  dadosOrcamento.forEach((item) => {
    const row = document.createElement("tr");

    // Adiciona a classe 'categoria-row' para os itens principais (1, 3, 4, etc.)
    if (item.item.indexOf(".") === -1) {
      row.classList.add("categoria-row");
      row.innerHTML = `
              <td>${item.item}</td>
              <td></td>
              <td><strong>${item.descricao}</strong></td>
              <td></td>
              <td></td>
              <td></td>
              <td>R$ ${item.precoTotal.toFixed(2)}</td>
            `;
    } else {
      row.innerHTML = `
              <td>${item.item}</td>
              <td>${item.sinapi}</td>
              <td>${item.descricao}</td>
              <td>${item.unid}</td>
              <td>${item.precoUnit.toFixed(2)}</td>
              <td>${item.quant.toFixed(2)}</td>
              <td>R$ ${item.precoTotal.toFixed(2)}</td>
            `;
    }
    tbody.appendChild(row);
  });

  // Atualiza os valores totais
  const totalObra = 123004.24;
  const bdiPercent = 0.3; // 30%
  const bdiValue = totalObra * bdiPercent;
  const totalComBDI = totalObra + bdiValue;

  document.getElementById("totalGeralObra").textContent = totalObra.toFixed(2);
  document.getElementById("bdiValue").textContent = bdiValue.toFixed(2);
  document.getElementById("totalGeralBDI").textContent = totalComBDI.toFixed(2);
}

// Chama a função para preencher a tabela quando a página carregar
window.onload = preencherTabelaOrcamento;
