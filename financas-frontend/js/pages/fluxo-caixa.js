    function atualizarCardsFluxo() {
      const fluxo = calcularFluxoCaixaTotal();

      document.getElementById("fluxoReceitas").textContent = moeda(fluxo.receitas);
      document.getElementById("fluxoDespesas").textContent = moeda(fluxo.despesas);
      document.getElementById("fluxoSaldo").textContent = moeda(fluxo.saldo);
    }

    function renderizarTabelaFluxo() {
      const dados = calcularFluxoMensal();
      const lista = document.getElementById("listaFluxoMensal");

      lista.innerHTML = "";

      if (dados.length === 0) {
        lista.innerHTML = renderEmptyTableRow(
          5,
          "Nenhum movimento registrado",
          "Registre receitas ou despesas para montar o fluxo mensal."
        );
        return;
      }

      dados.forEach(function(item) {
        const status = item.saldo >= 0 ? "🟢 Positivo" : "🔴 Negativo";

        const tr = document.createElement("tr");

        tr.innerHTML = `
          <td>${item.mesAno}</td>
          <td>${moeda(item.receitas)}</td>
          <td>${moeda(item.despesas)}</td>
          <td>${moeda(item.saldo)}</td>
          <td>${status}</td>
        `;

        lista.appendChild(tr);
      });
    }

    function desenharGraficoFluxo() {
      const canvas = document.getElementById("graficoFluxo");
      const ctx = canvas.getContext("2d");

      const dados = calcularFluxoMensal();

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (dados.length === 0) {
        ctx.fillStyle = "#64748b";
        ctx.font = "22px Segoe UI";
        ctx.fillText("Nenhum dado registrado ainda.", 40, 80);
        return;
      }

      const padding = 60;
      const chartWidth = canvas.width - padding * 2;
      const chartHeight = canvas.height - padding * 2;

      const maiorValor = Math.max(
        ...dados.map(item => Math.max(item.receitas, item.despesas, Math.abs(item.saldo))),
        1
      );

      const larguraGrupo = chartWidth / dados.length;
      const larguraBarra = Math.min(42, larguraGrupo / 5);

      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1;

      for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;

        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
      }

      dados.forEach(function(item, index) {
        const xBase = padding + index * larguraGrupo + larguraGrupo / 2;
        const yBase = canvas.height - padding;

        const hReceita = (item.receitas / maiorValor) * chartHeight;
        const hDespesa = (item.despesas / maiorValor) * chartHeight;
        const hSaldo = (Math.abs(item.saldo) / maiorValor) * chartHeight;

        // Receita
        ctx.fillStyle = "#2563eb";
        ctx.fillRect(xBase - larguraBarra * 1.8, yBase - hReceita, larguraBarra, hReceita);

        // Despesa
        ctx.fillStyle = "#dc2626";
        ctx.fillRect(xBase - larguraBarra * 0.4, yBase - hDespesa, larguraBarra, hDespesa);

        // Saldo
        ctx.fillStyle = item.saldo >= 0 ? "#16a34a" : "#f97316";
        ctx.fillRect(xBase + larguraBarra, yBase - hSaldo, larguraBarra, hSaldo);

        ctx.fillStyle = "#0f172a";
        ctx.font = "13px Segoe UI";
        ctx.textAlign = "center";
        ctx.fillText(item.mesAno, xBase, yBase + 24);
      });

      // Legenda
      ctx.textAlign = "left";
      ctx.font = "15px Segoe UI";

      ctx.fillStyle = "#2563eb";
      ctx.fillRect(padding, 20, 14, 14);
      ctx.fillStyle = "#0f172a";
      ctx.fillText("Receitas", padding + 22, 33);

      ctx.fillStyle = "#dc2626";
      ctx.fillRect(padding + 120, 20, 14, 14);
      ctx.fillStyle = "#0f172a";
      ctx.fillText("Despesas", padding + 142, 33);

      ctx.fillStyle = "#16a34a";
      ctx.fillRect(padding + 250, 20, 14, 14);
      ctx.fillStyle = "#0f172a";
      ctx.fillText("Saldo", padding + 272, 33);
    }

    atualizarCardsFluxo();
    renderizarTabelaFluxo();
    desenharGraficoFluxo();
