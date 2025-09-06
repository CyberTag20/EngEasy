function mostrarCadastro() {
  document.getElementById("login-form").style.display = "none";
  document.getElementById("cadastro-form").style.display = "block";
}

function mostrarLogin() {
  document.getElementById("cadastro-form").style.display = "none";
  document.getElementById("login-form").style.display = "block";
}

function fazerCadastro() {
  const nome = document.getElementById("cadastro-nome").value;
  const email = document.getElementById("cadastro-email").value;
  const senha = document.getElementById("cadastro-senha").value;

  if (!nome || !email || !senha) {
    alert("Preencha todos os campos!");
    return;
  }

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const existe = usuarios.find((user) => user.email === email);
  if (existe) {
    alert("Este email já está cadastrado.");
    return;
  }

  usuarios.push({ nome, email, senha });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  alert("Cadastro realizado com sucesso!");
  mostrarLogin();
}

function fazerLogin() {
  const email = document.getElementById("login-email").value;
  const senha = document.getElementById("login-senha").value;

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const usuario = usuarios.find(
    (user) => user.email === email && user.senha === senha
  );

  if (usuario) {
    alert("Login realizado com sucesso!");
    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    window.location.href = "home.html"; // redireciona após login
  } else {
    alert("Email ou senha incorretos.");
  }
}
const custoReboco = areaTotal * 25; // R$ 25,00 por m²

const dadosRelatorio = {
  tipo: "Cálculo de Reboco",
  area: areaTotal.toFixed(2),
  argamassa: argamassa.toFixed(2),
  cimento: cimentoKg.toFixed(1),
  areia: areia.toFixed(3),
  sacos: sacos.toFixed(1),
  custo: custoReboco.toFixed(2),
  data: new Date().toLocaleDateString("pt-BR"),
};

localStorage.setItem("relatorioReboco", JSON.stringify(dadosRelatorio));
