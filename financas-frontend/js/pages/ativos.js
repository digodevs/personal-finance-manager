    const formAtivo = document.getElementById("formAtivo");

    function obterAtivos() {
      return lerStorage("ativos", []);
    }

    function salvarAtivos(ativos) {
      salvarStorage("ativos", ativos);
    }

    function criarAtivo(idExistente) {
      const ticker = document.getElementById("tickerAtivo").value.trim().toUpperCase();
      const tipo = document.getElementById("tipoAtivo").value;
      const quantidade = Number(document.getElementById("quantidadeAtivo").value);
      const precoMedio = Number(document.getElementById("precoMedioAtivo").value);

      return {
        id: idExistente || Date.now(),
        ticker,
        tipo,
        quantidade,
        precoMedio,
        total: quantidade * precoMedio
      };
    }

    function atualizarResumoAtivos() {
      const ativos = obterAtivos();

      let total = 0;
      let fiis = 0;
      let etfs = 0;

      ativos.forEach(function(ativo) {
        total += Number(ativo.total || 0);

        if (ativo.tipo === "FII") {
          fiis += Number(ativo.total || 0);
        }

        if (ativo.tipo === "ETF") {
          etfs += Number(ativo.total || 0);
        }
      });

      document.getElementById("totalInvestido").textContent = moeda(total);
      document.getElementById("quantidadeAtivos").textContent = ativos.length;
      document.getElementById("totalFiis").textContent = moeda(fiis);
      document.getElementById("totalEtfs").textContent = moeda(etfs);
    }

    function renderizarAtivos() {
      const ativos = obterAtivos();
      const lista = document.getElementById("listaAtivos");

      lista.innerHTML = "";

      if (ativos.length === 0) {
        lista.innerHTML = renderEmptyTableRow(
          6,
          "Nenhum ativo cadastrado",
          "Cadastre o primeiro ativo para acompanhar a carteira."
        );
        atualizarResumoAtivos();
        return;
      }

      ativos.forEach(function(ativo) {
        const tr = document.createElement("tr");

        tr.innerHTML = `
          <td>${ativo.ticker}</td>
          <td>${ativo.tipo}</td>
          <td>${ativo.quantidade}</td>
          <td>${moeda(ativo.precoMedio)}</td>
          <td>${moeda(ativo.total)}</td>
          <td>
            <button class="btn btn-outline" onclick="editarAtivo(${ativo.id})">Editar</button>
            <button class="btn btn-danger" onclick="apagarAtivo(${ativo.id})">Apagar</button>
          </td>
        `;

        lista.appendChild(tr);
      });

      atualizarResumoAtivos();
    }

    formAtivo.addEventListener("submit", function(event) {
      event.preventDefault();

      const idEditando = document.getElementById("ativoEditandoId").value;
      const ticker = document.getElementById("tickerAtivo").value.trim();
      const quantidade = Number(document.getElementById("quantidadeAtivo").value);
      const precoMedio = Number(document.getElementById("precoMedioAtivo").value);

      if (!ticker || !quantidade || quantidade <= 0 || !precoMedio || precoMedio <= 0) {
        alert("Preencha ticker, quantidade e preço médio.");
        return;
      }

      const ativos = obterAtivos();

      if (idEditando) {
        const id = Number(idEditando);
        const ativoAtualizado = criarAtivo(id);

        const atualizados = ativos.map(function(ativo) {
          return ativo.id === id ? ativoAtualizado : ativo;
        });

        salvarAtivos(atualizados);
      } else {
        ativos.push(criarAtivo());
        salvarAtivos(ativos);
      }

      cancelarEdicaoAtivo();
      renderizarAtivos();
    });

    function editarAtivo(id) {
      const ativo = obterAtivos().find(function(item) {
        return item.id === id;
      });

      if (!ativo) return;

      document.getElementById("ativoEditandoId").value = ativo.id;
      document.getElementById("tickerAtivo").value = ativo.ticker;
      document.getElementById("tipoAtivo").value = ativo.tipo;
      document.getElementById("quantidadeAtivo").value = ativo.quantidade;
      document.getElementById("precoMedioAtivo").value = ativo.precoMedio;

      document.getElementById("tituloAtivo").textContent = "Editar Ativo";
      document.getElementById("btnSalvarAtivo").textContent = "Salvar Alterações";
    }

    function apagarAtivo(id) {
      if (!confirm("Deseja apagar este ativo?")) return;

      const ativos = obterAtivos().filter(function(ativo) {
        return ativo.id !== id;
      });

      salvarAtivos(ativos);
      renderizarAtivos();
    }

    function cancelarEdicaoAtivo() {
      formAtivo.reset();
      document.getElementById("ativoEditandoId").value = "";
      document.getElementById("tituloAtivo").textContent = "Cadastrar Ativo";
      document.getElementById("btnSalvarAtivo").textContent = "Salvar Ativo";
    }

    renderizarAtivos();
