    function formatarDataTransacao(data) {
      if (!data) {
        return hojeBR();
      }

      if (data.includes("-")) {
        const partes = data.split("-");
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
      }

      return data;
    }

    function mesAnoComparacao(data) {
      if (!data) return "";

      if (data.includes("-")) {
        const partes = data.split("-");
        return `${partes[0]}-${partes[1]}`;
      }

      if (data.includes("/")) {
        const partes = data.split("/");
        return `${partes[2]}-${partes[1]}`;
      }

      return "";
    }

    function obterTransacoesUnificadas() {
      const receitas = lerStorage("receitas", []);
      const despesas = lerStorage("despesas", []);

      const listaReceitas = receitas.map(function(receita) {
        return {
          id: "receita-" + receita.id,
          data: receita.data,
          tipo: "receita",
          tipoLabel: "💵 Receita",
          descricao: receita.descricao,
          categoria: receita.gatilho || "Receita",
          valor: Number(receita.valor || 0)
        };
      });

      const listaDespesas = despesas.map(function(despesa) {
        return {
          id: "despesa-" + despesa.id,
          data: despesa.data,
          tipo: "despesa",
          tipoLabel: "💸 Despesa",
          descricao: despesa.descricao,
          categoria: despesa.categoria || "Despesa",
          valor: Number(despesa.valor || 0)
        };
      });

      const todas = [...listaReceitas, ...listaDespesas];

      todas.sort(function(a, b) {
        return new Date(b.data) - new Date(a.data);
      });

      return todas;
    }

    function atualizarResumoTransacoes(transacoesFiltradas) {
      let totalReceitas = 0;
      let totalDespesas = 0;

      transacoesFiltradas.forEach(function(item) {
        if (item.tipo === "receita") {
          totalReceitas += item.valor;
        }

        if (item.tipo === "despesa") {
          totalDespesas += item.valor;
        }
      });

      const saldo = totalReceitas - totalDespesas;

      document.getElementById("totalReceitasTransacoes").textContent = moeda(totalReceitas);
      document.getElementById("totalDespesasTransacoes").textContent = moeda(totalDespesas);
      document.getElementById("saldoTransacoes").textContent = moeda(saldo);
      document.getElementById("qtdTransacoes").textContent = transacoesFiltradas.length;
    }

    function renderizarTransacoes() {
      const tipo = document.getElementById("filtroTipo").value;
      const mes = document.getElementById("filtroMes").value;
      const busca = document.getElementById("filtroBusca").value.toLowerCase();

      let transacoes = obterTransacoesUnificadas();

      if (tipo !== "todos") {
        transacoes = transacoes.filter(function(item) {
          return item.tipo === tipo;
        });
      }

      if (mes) {
        transacoes = transacoes.filter(function(item) {
          return mesAnoComparacao(item.data) === mes;
        });
      }

      if (busca) {
        transacoes = transacoes.filter(function(item) {
          return item.descricao.toLowerCase().includes(busca);
        });
      }

      const lista = document.getElementById("listaTransacoes");

      lista.innerHTML = "";

      if (transacoes.length === 0) {
        lista.innerHTML = renderEmptyTableRow(
          5,
          "Nenhuma transacao encontrada",
          "Ajuste os filtros ou registre receitas e despesas."
        );

        atualizarResumoTransacoes(transacoes);
        return;
      }

      transacoes.forEach(function(item) {
        const tr = document.createElement("tr");

        const valorFormatado = item.tipo === "receita"
          ? moeda(item.valor)
          : "- " + moeda(item.valor);

        tr.innerHTML = `
          <td>${formatarDataTransacao(item.data)}</td>
          <td>${item.tipoLabel}</td>
          <td>${item.descricao}</td>
          <td>${item.categoria}</td>
          <td>${valorFormatado}</td>
        `;

        lista.appendChild(tr);
      });

      atualizarResumoTransacoes(transacoes);
    }

    function limparFiltros() {
      document.getElementById("filtroTipo").value = "todos";
      document.getElementById("filtroMes").value = "";
      document.getElementById("filtroBusca").value = "";

      renderizarTransacoes();
    }

    renderizarTransacoes();
