    function chavePerfil() {
      const usuario = obterUsuarioLogado();

      if (!usuario || !usuario.email) {
        return "perfilCompleto";
      }

      return "perfilCompleto_" + usuario.email;
    }

    function carregarResumoPerfil() {
      const gatilho = obterGatilhoAtivo();
      const emergencia = obterEstadoEmergencia();

      document.getElementById("perfilGatilho").textContent = gatilho.nome;
      document.getElementById("perfilEmergencia").textContent = emergencia.ativo ? "🚨 Ativa" : "✅ Inativa";
    }

    function salvarPerfil() {
      const perfil = {
        telefone: document.getElementById("telefone").value,
        cpf: document.getElementById("cpf").value,
        dataNascimento: document.getElementById("dataNascimento").value,
        endereco: document.getElementById("endereco").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value,
        cep: document.getElementById("cep").value,
        profissao: document.getElementById("profissao").value,
        empresa: document.getElementById("empresa").value,
        cargo: document.getElementById("cargo").value,
        rendaMensal: Number(document.getElementById("rendaMensal").value || 0),
        patrimonio: Number(document.getElementById("patrimonio").value || 0),
        metaAnual: Number(document.getElementById("metaAnual").value || 0)
      };

      salvarStorage(chavePerfil(), perfil);

      alert("Perfil salvo com sucesso!");
    }

    function carregarPerfil() {
      const perfil = lerStorage(chavePerfil(), null);

      if (!perfil) {
        return;
      }

      document.getElementById("telefone").value = perfil.telefone || "";
      document.getElementById("cpf").value = perfil.cpf || "";
      document.getElementById("dataNascimento").value = perfil.dataNascimento || "";
      document.getElementById("endereco").value = perfil.endereco || "";
      document.getElementById("cidade").value = perfil.cidade || "";
      document.getElementById("estado").value = perfil.estado || "";
      document.getElementById("cep").value = perfil.cep || "";
      document.getElementById("profissao").value = perfil.profissao || "";
      document.getElementById("empresa").value = perfil.empresa || "";
      document.getElementById("cargo").value = perfil.cargo || "";
      document.getElementById("rendaMensal").value = perfil.rendaMensal || "";
      document.getElementById("patrimonio").value = perfil.patrimonio || "";
      document.getElementById("metaAnual").value = perfil.metaAnual || "";
    }

    carregarResumoPerfil();
    carregarPerfil();
