// 1. Os dados (de exemplo)
const receitas = [
  {
    nome: "Cookie de teste",
    rendimento: 8,
    ingredientes: [
      { nome: "Farinha", quantidade: 200, unidade: "g" },
      { nome: "Açúcar", quantidade: 100, unidade: "g" },
    ],
  },
];

// 2. Os elementos da página
const area = document.querySelector("#receitas");
const campo = document.querySelector("#fornadas");

// 3. A função que desenha as receitas
function mostrarReceitas() {
  const fornadas = Number(campo.value);
  area.innerHTML = "";

  for (const receita of receitas) {
    const cartao = document.createElement("div");
    cartao.className = "receita";

    const titulo = document.createElement("h2");
    titulo.textContent = `${receita.nome} (${receita.rendimento * fornadas} cookies)`;
    cartao.append(titulo);

    for (const ingrediente of receita.ingredientes) {
      const linha = document.createElement("p");
      linha.textContent = `${ingrediente.quantidade * fornadas} ${ingrediente.unidade} de ${ingrediente.nome}`;
      cartao.append(linha);
    }

    area.append(cartao);
  }
}

// 4. Redesenha quando o número muda
campo.addEventListener("input", mostrarReceitas);
mostrarReceitas();