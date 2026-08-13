    function analisarReserva() {
      const saldo = Number(document.getElementById("saldoReserva").value);
      const usado = Number(document.getElementById("valorUsado").value);

      if (!saldo || !usado) {
        alert("Preencha os valores.");
        return;
      }

      const percentual = (usado / saldo) * 100;

      document.getElementById("resultadoReserva").style.display = "block";

      if (percentual <= 15) {
        document.getElementById("textoReserva").innerHTML = `
          <span class="badge badge-success">Uso legítimo</span><br><br>
          Você usou <strong>${percentual.toFixed(1)}%</strong> da Reserva Flex.
          <br>
          Pela sua regra, isso pode ser apenas anotado, desde que seja recomposto.
        `;
      } else {
        document.getElementById("textoReserva").innerHTML = `
          <span class="badge badge-danger">Uso acima do limite</span><br><br>
          Você usou <strong>${percentual.toFixed(1)}%</strong> da Reserva Flex.
          <br>
          Isso deve ser tratado como possível ocorrência constitucional.
        `;
      }
    }
