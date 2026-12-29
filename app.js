const receitas = [
  { nome: "Receita de teste", rendimento: 8 },
];

const lista = document.querySelector("#receitas");

for (const receita of receitas) {
  const item = document.createElement("li");
  item.textContent = `${receita.nome}: ${receita.rendimento} cookies`;
  lista.append(item);
}