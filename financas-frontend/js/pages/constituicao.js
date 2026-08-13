    function executarCalculoTFP() {
      const dados = {
        sobraDinheiro: document.getElementById("sobraDinheiro").value,
        usaCredito: document.getElementById("usaCredito").value,
        rendaEstavel: document.getElementById("rendaEstavel").value,
        receitaTotal: Number(document.getElementById("receitaTotal").value),
        despesasTotais: Number(document.getElementById("despesasTotais").value)
      };

      if (!dados.receitaTotal || dados.receitaTotal <= 0) {
        alert("Informe a receita total do mês.");
        return;
      }

      const resultado = calcularTFP(dados);

      const box = document.getElementById("resultadoTFP");
      const texto = document.getElementById("textoResultadoTFP");

      box.style.display = "block";

      texto.innerHTML = `
        <div class="grid grid-4">
          <div class="stat-card">
            <div class="stat-label">Score Comportamental</div>
            <div class="stat-value">${percentual(resultado.scoreComportamental)}</div>
          </div>

          <div class="stat-card">
            <div class="stat-label">Score Numérico</div>
            <div class="stat-value">${percentual(resultado.scoreNumerico)}</div>
          </div>

          <div class="stat-card">
            <div class="stat-label">TFP Final</div>
            <div class="stat-value">${percentual(resultado.tfp)}</div>
          </div>

          <div class="stat-card">
            <div class="stat-label">Classificação</div>
            <div class="stat-value">${resultado.classificacao}</div>
          </div>
        </div>

        <div class="alert alert-${resultado.emergenciaAtiva ? "danger" : "success"}">
          ${resultado.emergenciaAtiva
            ? "🚨 Estado de Emergência ativado automaticamente."
            : "✅ Estado de Emergência não ativado."}
          <br>
          Fluxo de caixa: ${percentual(resultado.percentualFluxo)}
          <br>
          Classificação numérica: ${resultado.classificacaoNumerica}
        </div>
      `;
    }
