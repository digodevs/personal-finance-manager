    const form = document.getElementById("formOcorrencia");
    const lista = document.getElementById("listaOcorrencias");

    let ocorrencias = JSON.parse(localStorage.getItem("ocorrencias")) || [];

    function moeda(valor) {
      return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      });
    }

    function salvar() {
      localStorage.setItem("ocorrencias", JSON.stringify(ocorrencias));
    }

    function renderizar() {
      lista.innerHTML = "";

      if (ocorrencias.length === 0) {
        lista.innerHTML = renderEmptyTableRow(
          6,
          "Nenhuma ocorrencia registrada",
          "Registre desvios ou alertas quando houver algo a corrigir."
        );
        return;
      }

      ocorrencias.forEach(function(ocorrencia, index) {
        const tr = document.createElement("tr");

        tr.innerHTML = `
          <td>${ocorrencia.data}</td>
          <td><span class="badge badge-warning">${ocorrencia.tipo}</span></td>
          <td>${moeda(ocorrencia.valor)}</td>
          <td>${ocorrencia.descricao}</td>
          <td>${ocorrencia.plano}</td>
          <td>
            <button class="btn btn-danger" onclick="remover(${index})">
              Excluir
            </button>
          </td>
        `;

        lista.appendChild(tr);
      });
    }

    function remover(index) {
      if (!confirm("Deseja excluir esta ocorrência?")) return;

      ocorrencias.splice(index, 1);
      salvar();
      renderizar();
    }

    form.addEventListener("submit", function(event) {
      event.preventDefault();

      const novaOcorrencia = {
        data: new Date().toLocaleDateString("pt-BR"),
        tipo: document.getElementById("tipoOcorrencia").value,
        valor: Number(document.getElementById("valorOcorrencia").value),
        descricao: document.getElementById("descricaoOcorrencia").value,
        plano: document.getElementById("planoCorrecao").value
      };

      ocorrencias.push(novaOcorrencia);
      salvar();
      renderizar();
      form.reset();
    });

    renderizar();
