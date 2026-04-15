const form = document.getElementById("form-gasto");
const lista = document.getElementById("lista");
const totalSpan = document.getElementById("total");

let gastos = [];

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const descricao = document.getElementById("descricao").value;
  const valor = parseFloat(document.getElementById("valor").value);
  const categoria = document.getElementById("categoria").value;

  if (!descricao || !valor) return;

  gastos.push({ descricao, valor, categoria });

  form.reset();

  atualizarLista();
});

function atualizarLista() {
  lista.innerHTML = "";

  let total = 0;

  gastos.forEach((gasto, index) => {
    total += gasto.valor;

    const tr = document.createElement("tr");

    if (gasto.valor > 100) {
      tr.classList.add("alto");
    }

    tr.innerHTML = `
      <td>${gasto.descricao}</td>
      <td>${gasto.categoria}</td>
      <td>R$ ${gasto.valor.toFixed(2)}</td>
      <td>
        <button onclick="editar(${index})">✏️</button>
        <button onclick="remover(${index})">❌</button>
      </td>
    `;

    lista.appendChild(tr);
  });

  totalSpan.textContent = total.toFixed(2);
}

function remover(index) {
  gastos.splice(index, 1);
  atualizarLista();
}

function editar(index) {
  const novoValor = prompt("Novo valor:", gastos[index].valor);
  const novaDesc = prompt("Nova descrição:", gastos[index].descricao);

  if (novoValor && novaDesc) {
    gastos[index].valor = parseFloat(novoValor);
    gastos[index].descricao = novaDesc;
    atualizarLista();
  }
}