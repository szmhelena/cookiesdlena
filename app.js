let editando = null; // posição da receita em edição
// 1. Os dados (de exemplo)
const receitas = [
  {
    nome: "Cookie de teste",
    rendimento: 8,
    ingredientes: [
      { nome: "Farinha", quantidade: 200, unidade: "g" },
      { nome: "Açúcar", quantidade: 100, unidade: "g" },
      { nome: "Ovo", quantidade: 1, unidade: "un" },
      { nome: "Manteiga", quantidade: 125, unidade: "g" },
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

  for (const [posicao, receita] of receitas.entries()) {
    const cartao = document.createElement("div");
    cartao.className = "receita";

    const titulo = document.createElement("h2");
    titulo.textContent = `${receita.nome} (${receita.rendimento * fornadas} cookies)`;
    cartao.append(titulo);

    for (const ingrediente of receita.ingredientes) {
      const linha = document.createElement("p");
      const total = ingrediente.quantidade * fornadas;
      const medida = ingrediente.unidade ? `${ingrediente.unidade} de ` : "";
      linha.textContent = `${total} ${medida}${ingrediente.nome}`;
        cartao.append(linha);
    }
      const botao = document.createElement("button");
      botao.textContent = "Excluir";
      botao.addEventListener("click", function () {
        if (confirm(`Excluir "${receita.nome}"?`)) {
          receitas.splice(posicao, 1);
          editando = null;
          formulario.reset();
          salvarReceitas();
          mostrarReceitas();
        }
      });
      cartao.append(botao);
      const botaoEditar = document.createElement("button");
      botaoEditar.textContent = "Editar";
      botaoEditar.addEventListener("click", function () {
        editando = posicao;
        document.querySelector("#nome").value = receita.nome;
        document.querySelector("#rendimento").value = receita.rendimento;
        document.querySelector("#ingredientes").value = receita.ingredientes
          .map((i) => [i.quantidade, i.unidade, i.nome].filter(Boolean).join(" "))
          .join("\n");
        formulario.scrollIntoView();
      });
      cartao.append(botaoEditar);
    area.append(cartao);
  }
}

// 4. Redesenha quando o número muda
campo.addEventListener("input", mostrarReceitas);
mostrarReceitas();

const formulario = document.querySelector("#formulario");

// Transforma "200 g Farinha de trigo" em um objeto
function lerIngrediente(linha) {
  const padrao = /^([\d.,]+)\s*(kg|g|ml|l|un)?\s+(?:de\s+)?(.+)$/i;
  const partes = linha.trim().match(padrao);

  if (!partes) return null; // linha fora do formato

  return {
    quantidade: Number(partes[1].replace(",", ".")),
    unidade: partes[2] || "",
    nome: partes[3],
  };
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // não deixa a página recarregar

  const linhas = document.querySelector("#ingredientes").value.trim().split("\n");

  const lidos = linhas.map(lerIngrediente);

if (lidos.includes(null)) {
  alert("Confira os ingredientes. Exemplo: 200 g farinha");
  return;
}
 const nova = {
  nome: document.querySelector("#nome").value,
  rendimento: Number(document.querySelector("#rendimento").value),
  ingredientes: lidos,
};

if (editando === null) {
  receitas.push(nova);
} else {
  receitas[editando] = nova; // substitui a antiga
  editando = null;
}

  salvarReceitas();
  formulario.reset(); // limpa os campos
  mostrarReceitas();
});

function salvarReceitas() {
  localStorage.setItem("receitas", JSON.stringify(receitas));
}

function carregarReceitas() {
  const salvas = localStorage.getItem("receitas");
  if (salvas) {
    receitas.splice(0, receitas.length, ...JSON.parse(salvas));
  }
}

carregarReceitas();
mostrarReceitas();