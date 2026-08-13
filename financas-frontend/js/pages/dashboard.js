(function () {
    function setText(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    }

    function atualizarResumoEmergencia(emergencia, totalDespesas, ultimoTFP) {
        const resumo = document.getElementById("resumoAtual");

        if (!resumo) {
            return;
        }

        if (emergencia.ativo) {
            resumo.className = "status-box emergency-active dashboard-status-box";
            resumo.innerHTML = `
                <strong>Modo emerg&ecirc;ncia ativo</strong>
                <span>Priorize liquidez e redu&ccedil;&atilde;o de risco.</span>
            `;
            return;
        }

        resumo.className = "status-box emergency-inactive dashboard-status-box";
        resumo.innerHTML = `
            <strong>Opera&ccedil;&atilde;o normal</strong>
            <span>Gastos: ${moeda(totalDespesas)}. TFP: ${ultimoTFP ? percentual(ultimoTFP.tfp) : "pendente"}.</span>
        `;
    }

    function formatarEstado(gatilho) {
        const estados = {
            normal: {
                nome: "Estado normal",
                condicao: "Gastos abaixo de R$ 2.250"
            },
            gatilho1: {
                nome: "Gatilho 1",
                condicao: "Gastos a partir de R$ 2.250"
            },
            gatilho2: {
                nome: "Gatilho 2",
                condicao: "Gastos a partir de R$ 3.500"
            }
        };

        return estados[gatilho.codigo] || {
            nome: gatilho.nome || "Estado atual",
            condicao: gatilho.condicao || "Condicao indisponivel"
        };
    }

    function carregarDashboard() {
        const gatilho = obterGatilhoAtivo();
        const estadoAtual = formatarEstado(gatilho);
        const emergencia = obterEstadoEmergencia();
        const ultimoTFP = lerStorage("ultimoTFP", null);
        const totalDespesas = calcularTotalDespesas();
        const totalReceitas = calcularTotalReceitas();
        const resultado = totalReceitas - totalDespesas;
        const resultadoElement = document.getElementById("resultadoMes");

        setText("gatilhoNome", estadoAtual.nome);
        setText("gatilhoCondicao", estadoAtual.condicao);
        setText("totalReceitas", moeda(totalReceitas));
        setText("totalDespesas", moeda(totalDespesas));
        setText("resultadoMes", moeda(resultado));
        setText("ultimoTfp", ultimoTFP ? percentual(ultimoTFP.tfp) : "--");
        setText("ultimoTfpLabel", ultimoTFP ? (ultimoTFP.classificacao || "Classificacao indisponivel") : "Ainda nao calculado");

        if (resultadoElement) {
            resultadoElement.classList.toggle("negative-value", resultado < 0);
            resultadoElement.classList.toggle("metric-positive-text", resultado >= 0);
        }

        atualizarResumoEmergencia(emergencia, totalDespesas, ultimoTFP);
    }

    carregarDashboard();
})();
