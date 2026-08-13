    function obterDadosComportamentais() {
      return {
        sobraDinheiro: document.getElementById("sobraDinheiro").value,
        usaCredito: document.getElementById("usaCredito").value,
        rendaEstavel: document.getElementById("rendaEstavel").value
      };
    }

    function montarResultadoComportamentalHTML(resultado) {
      let perguntasHtml = "";

      resultado.perguntas.forEach(function(item) {
        perguntasHtml += `
          <div class="alert ${item.score === 100 ? "alert-success" : "alert-warning"}">
            <strong>${item.pergunta}</strong><br>
            Resposta: ${item.resposta === "sim" ? "Sim" : "Não"}<br>
            Score: ${item.score}%<br>
            ${item.interpretacao}
          </div>
        `;
      });

      return `
        <div class="grid grid-2">
          <div class="stat-card">
            <div class="stat-label">Score Comportamental</div>
            <div class="stat-value">${percentual(resultado.score)}</div>
            <div class="stat-helper">Média das 3 respostas</div>
          </div>

          <div class="stat-card">
            <div class="stat-label">Classificação Comportamental</div>
            <div class="stat-value">
              ${resultado.score >= 80 ? "🟢 Bom" : resultado.score >= 40 ? "🟡 Atenção" : "🔴 Crítico"}
            </div>
            <div class="stat-helper">Resultado qualitativo do mês</div>
          </div>
        </div>

        <br>

        ${perguntasHtml}
      `;
    }

    function calcularSomenteComportamental() {
      const dados = obterDadosComportamentais();

      const resultado = calcularScoreComportamental(
        dados.sobraDinheiro,
        dados.usaCredito,
        dados.rendaEstavel
      );

      const box = document.getElementById("resultadoComportamental");
      box.style.display = "block";
      box.innerHTML = montarResultadoComportamentalHTML(resultado);
    }

    function preencherComDadosRegistrados() {
      const fluxo = calcularFluxoCaixaTotal();

      document.getElementById("receitaTotal").value = fluxo.receitas;
      document.getElementById("despesasTotais").value = fluxo.despesas;

      alert("Receitas e despesas registradas foram preenchidas no formulário.");
    }

    function executarCalculoTFP() {
      const dadosComportamentais = obterDadosComportamentais();

      const dados = {
        ...dadosComportamentais,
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

      const resultadoComportamental = {
        score: resultado.scoreComportamental,
        perguntas: resultado.perguntasComportamentais
      };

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

        <div class="card">
          <h3>🧠 Resultado da Dimensão Comportamental</h3>
          ${montarResultadoComportamentalHTML(resultadoComportamental)}
        </div>

        <div class="alert alert-info">
          <strong>📈 Resultado Numérico</strong><br>
          Receita total: ${moeda(resultado.receitaTotal)}<br>
          Despesas totais: ${moeda(resultado.despesasTotais)}<br>
          Fluxo de caixa: ${moeda(resultado.fluxo)}<br>
          Percentual do fluxo: ${percentual(resultado.percentualFluxo)}<br>
          Classificação numérica: ${resultado.classificacaoNumerica}
        </div>

        <div class="alert alert-${resultado.emergenciaAtiva ? "danger" : "success"}">
          ${resultado.emergenciaAtiva
            ? "🚨 Estado de Emergência ativado automaticamente."
            : "✅ Estado de Emergência não ativado."}
        </div>
      `;
    }
