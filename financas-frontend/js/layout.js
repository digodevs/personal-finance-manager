(function () {
    const menuItems = [
        { key: "dashboard", label: "Dashboard", href: "dashboard.html" },
        { key: "perfil", label: "Perfil", href: "perfil.html" },
        { key: "receitas", label: "Receitas", href: "receitas.html" },
        { key: "despesas", label: "Despesas", href: "despesas.html" },
        { key: "transacoes", label: "Transa&ccedil;&otilde;es", href: "transacoes.html" },
        { key: "cartoes", label: "Cart&otilde;es", href: "cartoes.html" },
        { key: "termometro", label: "Term&ocirc;metro", href: "termometro.html" },
        { key: "fluxo-caixa", label: "Fluxo de Caixa", href: "fluxo-caixa.html" },
        { key: "emergencia", label: "Emerg&ecirc;ncia", href: "emergencia.html" },
        { key: "reserva-flex", label: "Reserva Flex", href: "Reserva-Flex.html" },
        { key: "ocorrencias", label: "Ocorr&ecirc;ncias", href: "ocorrencias.html" },
        { key: "ativos", label: "Ativos", href: "ativos.html" },
        { key: "constituicao", label: "Constitui&ccedil;&atilde;o", href: "constituicao.html" },
        { key: "simulacao", label: "Simula&ccedil;&atilde;o", href: "simulacao.html" },
        { key: "sobre", label: "Sobre", href: "sobre.html" }
    ];

    const sidebar = document.querySelector("[data-layout-sidebar]");

    if (!sidebar) {
        return;
    }

    const activePage = sidebar.dataset.activePage || "";
    const links = menuItems.map(function (item) {
        const activeClass = item.key === activePage ? ' class="active"' : "";
        return `<a href="${item.href}"${activeClass}>${item.label}</a>`;
    });

    sidebar.className = "sidebar";
    sidebar.innerHTML = `
        <div class="sidebar-logo">
            Gerenciador Financeiro Pessoal
            <span>Controle, liquidez e patrim&ocirc;nio</span>
        </div>

        <nav class="sidebar-nav">
            ${links.join("\n            ")}
            <a href="index.html" class="logout-link">Sair</a>
        </nav>
    `;
})();
