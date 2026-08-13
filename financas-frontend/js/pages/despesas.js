    const formDespesa = document.getElementById("formDespesa");

    function dataAtualInput() {
      const hoje = new Date();
      const ano = hoje.getFullYear();
      const mes = String(hoje.getMonth() + 1).padStart(2, "0");
      const dia = String(hoje.getDate()).padStart(2, "0");
      return `${ano}-${mes}-${dia}`;
    }

    function formatarDataTabela(data) {
      if (!data) return hojeBR();

      if (data.includes("-")) {
        const partes = data.split("-");
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
      }

      return data;
    }

    function criarDespesa(data, descricao, valor, categoria, essencial, idExistente) {
      return {
        id: idExistente || Date.now(),
        data,
        descricao,
        valor: Number(valor),
        categoria: categoria || "Sem categoria",
        essencial: essencial || "sim"
      };
    }

    function atualizarTelaDespesas() {
      const despesas = obterDespesas();
      const total = calcularTotalDespesas();
      const gatilho = atualizarGatilhoPelasDespesas();

      document.getElementById("totalDespesas").textContent = moeda(total);
      document.getElementById("gatilhoAtual").textContent = gatilho.nome;
      document.getElementById("investimentoAtual").textContent = gatilho.investimento + "%";
      document.getElementById("vidaAtual").textContent = gatilho.vida + "%";

      const lista = document.getElementById("listaDespesas");
      lista.innerHTML = "";

      if (despesas.length === 0) {
        lista.innerHTML = renderEmptyTableRow(
          6,
          "Nenhuma despesa registrada",
          "Registre suas despesas para acompanhar gatilhos e limites."
        );
        return;
      }

      despesas.forEach(function(despesa) {
        const tr = document.createElement("tr");

        tr.innerHTML = `
          <td>${formatarDataTabela(despesa.data)}</td>
          <td>${despesa.descricao}</td>
          <td>${despesa.categoria}</td>
          <td>${despesa.essencial === "sim" ? "✅ Sim" : "⚠️ Não"}</td>
          <td>${moeda(despesa.valor)}</td>
          <td>
            <button class="btn btn-outline" onclick="editarDespesa(${despesa.id})">Editar</button>
            <button class="btn btn-danger" onclick="apagarDespesa(${despesa.id})">Apagar</button>
          </td>
        `;

        lista.appendChild(tr);
      });
    }

    formDespesa.addEventListener("submit", function(event) {
      event.preventDefault();

      const idEditando = document.getElementById("despesaEditandoId").value;
      const data = document.getElementById("dataDespesa").value;
      const descricao = document.getElementById("descricaoDespesa").value.trim();
      const valor = Number(document.getElementById("valorDespesa").value);
      const categoria = document.getElementById("categoriaDespesa").value.trim();
      const essencial = document.getElementById("essencialDespesa").value;

      if (!data) {
        alert("Informe a data da despesa.");
        return;
      }

      if (!descricao || !valor || valor <= 0) {
        alert("Preencha a descrição e o valor da despesa.");
        return;
      }

      const despesas = obterDespesas();

      if (idEditando) {
        const id = Number(idEditando);
        const despesaAtualizada = criarDespesa(data, descricao, valor, categoria, essencial, id);

        const atualizadas = despesas.map(function(despesa) {
          return despesa.id === id ? despesaAtualizada : despesa;
        });

        salvarDespesas(atualizadas);
      } else {
        despesas.push(criarDespesa(data, descricao, valor, categoria, essencial));
        salvarDespesas(despesas);
      }

      cancelarEdicaoDespesa();
      atualizarTelaDespesas();
    });

    function editarDespesa(id) {
      const despesas = obterDespesas();

      const despesa = despesas.find(function(item) {
        return item.id === id;
      });

      if (!despesa) return;

      document.getElementById("despesaEditandoId").value = despesa.id;
      document.getElementById("dataDespesa").value = despesa.data;
      document.getElementById("descricaoDespesa").value = despesa.descricao;
      document.getElementById("valorDespesa").value = despesa.valor;
      document.getElementById("categoriaDespesa").value = despesa.categoria;
      document.getElementById("essencialDespesa").value = despesa.essencial;

      document.getElementById("tituloFormularioDespesa").textContent = "Editar Despesa";
      document.getElementById("btnSalvarDespesa").textContent = "Salvar Alterações";
    }

    function apagarDespesa(id) {
      if (!confirm("Deseja apagar esta despesa?")) return;

      const despesas = obterDespesas();

      const filtradas = despesas.filter(function(despesa) {
        return despesa.id !== id;
      });

      salvarDespesas(filtradas);
      atualizarTelaDespesas();
    }

    function cancelarEdicaoDespesa() {
      formDespesa.reset();
      document.getElementById("despesaEditandoId").value = "";
      document.getElementById("dataDespesa").value = dataAtualInput();
      document.getElementById("tituloFormularioDespesa").textContent = "Nova Despesa";
      document.getElementById("btnSalvarDespesa").textContent = "Registrar Despesa";
    }

    document.getElementById("dataDespesa").value = dataAtualInput();
    atualizarTelaDespesas();
