    function carregarEmergencia() {
      const emergencia = obterEstadoEmergencia();
      const status = document.getElementById("statusEmergencia");

      if (emergencia.ativo) {
        status.innerHTML = `
          <div class="status-box emergency-active">
            🚨 <strong>Estado de Emergência ativo</strong><br>
            Origem: ${emergencia.origem}<br>
            Motivo: ${emergencia.motivo}<br>
            Data de ativação: ${emergencia.dataAtivacao}<br>
            TFP: ${emergencia.tfp ? percentual(emergencia.tfp) : "Não informado"}<br>
            Déficit/Superávit: ${emergencia.deficit ? percentual(emergencia.deficit) : "Não informado"}
          </div>
        `;
      } else {
        status.innerHTML = `
          <div class="status-box emergency-inactive">
            ✅ <strong>Estado de Emergência inativo</strong><br>
            O sistema está fora do estado de emergência financeira.
          </div>
        `;
      }
    }

    carregarEmergencia();
