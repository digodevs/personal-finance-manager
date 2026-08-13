    function moeda(valor) {
      return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      });
    }

    function simular() {
      const renda = Number(document.getElementById("rendaSimulada").value);
      const estado = document.getElementById("estado").value;

      if (!renda || renda <= 0) {
        alert("Digite uma renda válida.");
        return;
      }

      let investimento = 0;
      let reserva = 0.10;
      let vida = 0;

      if (estado === "normal") {
        investimento = 0.30;
        vida = 0.60;
      }

      if (estado === "gatilho1") {
        investimento = 0.50;
        vida = 0.40;
      }

      if (estado === "gatilho2") {
        investimento = 0.70;
        vida = 0.20;
      }

      document.getElementById("resultadoSimulacao").style.display = "grid";
      document.getElementById("simInvestimento").textContent = moeda(renda * investimento);
      document.getElementById("simReserva").textContent = moeda(renda * reserva);
      document.getElementById("simVida").textContent = moeda(renda * vida);
    }
