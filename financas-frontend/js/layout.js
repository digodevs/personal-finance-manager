(function () {
    function escapeHtml(value) {
        return String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function renderEmptyStateContent(element, title, description, actionLabel, actionHref) {
        const action = actionLabel && actionHref
            ? `<a class="btn btn-outline" href="${escapeHtml(actionHref)}">${escapeHtml(actionLabel)}</a>`
            : "";

        element.className = "empty-state";
        element.innerHTML = `
            <strong>${escapeHtml(title)}</strong>
            ${description ? `<span>${escapeHtml(description)}</span>` : ""}
            ${action}
        `;
    }

    function renderEmptyStates() {
        document.querySelectorAll("[data-empty-state]").forEach(function (element) {
            renderEmptyStateContent(
                element,
                element.dataset.title || "Nenhum registro encontrado",
                element.dataset.description || "",
                element.dataset.actionLabel || "",
                element.dataset.actionHref || ""
            );
        });
    }

    window.renderEmptyTableRow = function (colspan, title, description) {
        return `
            <tr class="empty-table-row">
                <td colspan="${Number(colspan) || 1}">
                    <div class="empty-state empty-state-table">
                        <strong>${escapeHtml(title || "Nenhum registro encontrado")}</strong>
                        ${description ? `<span>${escapeHtml(description)}</span>` : ""}
                    </div>
                </td>
            </tr>
        `;
    };

    function renderStatCards() {
        document.querySelectorAll("[data-stat-card]").forEach(function (card) {
            const label = card.dataset.label || "";
            const value = card.dataset.value || "";
            const valueId = card.dataset.valueId || "";
            const helper = card.dataset.helper || "";
            const labelElement = document.createElement("div");
            const valueElement = document.createElement("div");

            labelElement.className = "stat-label";
            labelElement.textContent = label;
            valueElement.className = "stat-value";
            valueElement.textContent = value;

            if (valueId) {
                valueElement.id = valueId;
            }

            card.className = "stat-card";
            card.innerHTML = "";
            card.appendChild(labelElement);
            card.appendChild(valueElement);

            if (helper) {
                const helperElement = document.createElement("div");
                helperElement.className = "stat-helper";
                helperElement.textContent = helper;
                card.appendChild(helperElement);
            }
        });
    }

    function renderPageHeader() {
        document.querySelectorAll("[data-page-header]").forEach(function (header) {
            const title = header.dataset.title || "";
            const description = header.dataset.description || "";
            const heading = document.createElement("h1");

            heading.textContent = title;
            header.className = "page-header";
            header.innerHTML = "";
            header.appendChild(heading);

            if (description) {
                const paragraph = document.createElement("p");
                paragraph.textContent = description;
                header.appendChild(paragraph);
            }
        });
    }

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

    renderPageHeader();
    renderStatCards();
    renderEmptyStates();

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

    const menuButton = document.createElement("button");
    menuButton.type = "button";
    menuButton.className = "mobile-menu-button";
    menuButton.setAttribute("aria-label", "Abrir menu");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.innerHTML = "<span></span><span></span><span></span>";

    document.body.insertBefore(menuButton, document.body.firstChild);

    function fecharMenu() {
        document.body.classList.remove("menu-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
    }

    menuButton.addEventListener("click", function () {
        const isOpen = document.body.classList.toggle("menu-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });

    sidebar.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            fecharMenu();
        }
    });

    document.addEventListener("click", function (event) {
        const clicouNoMenu = sidebar.contains(event.target);
        const clicouNoBotao = menuButton.contains(event.target);

        if (document.body.classList.contains("menu-open") && !clicouNoMenu && !clicouNoBotao) {
            fecharMenu();
        }
    });
})();
