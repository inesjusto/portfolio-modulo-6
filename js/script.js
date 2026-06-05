const navigationGroups = [
    {
        label: "Início",
        links: [{ label: "Página inicial", href: "index.html" }]
    },
    {
        label: "Conteúdos",
        links: [
            { label: "Conteúdos do Módulo", href: "conteudos-modulo.html" },
            { label: "C#", href: "csharp.html" },
            { label: "Ficha de Trabalho 8", href: "ficha-trabalho-8.html" },
            { label: "Ficha de Trabalho 9", href: "fluxogramas.html" },
            { label: "Ficha de Trabalho 10", href: "arrays.html" },
            { label: "APPs em C#", href: "projetos-csharp.html" }
        ]
    },
    {
        label: "Avaliação 2",
        links: [
            { label: "Visão geral", href: "trabalho-avaliacao-2.html" },
            { label: "Atividade 1", href: "avaliacao2-atividade-1.html" },
            { label: "Atividade 2", href: "avaliacao2-atividade-2.html" },
            { label: "Atividade 3", href: "avaliacao2-atividade-3.html" },
            { label: "Atividade 4", href: "avaliacao2-atividade-4.html" },
            { label: "Atividade 5", href: "avaliacao2-atividade-5.html" },
            { label: "Atividade 6", href: "avaliacao2-atividade-6.html" },
            { label: "Atividade 7", href: "avaliacao2-atividade-7.html" },
            { label: "Atividade 8", href: "avaliacao2-atividade-8.html" },
            { label: "Conclusão", href: "avaliacao2-conclusao.html" }
        ]
    },
    {
        label: "Notícias",
        links: [
            { label: "Notícia do Dia", href: "noticia-do-dia.html" },
            { label: "27 de abril", href: "noticia-27-abril.html" },
            { label: "6 de maio", href: "noticia-6-maio.html" },
            { label: "8 de maio", href: "noticia-8-maio.html" },
            { label: "13 de maio", href: "noticia-13-maio.html" },
            { label: "15 de maio", href: "noticia-15-maio.html" },
            { label: "20 de maio", href: "noticia-20-maio.html" }
        ]
    },
    {
        label: "IA",
        links: [{ label: "Inteligência Artificial", href: "inteligencia-artificial.html" }]
    }
];

function getCurrentPage() {
    const page = decodeURIComponent(window.location.pathname.split("/").pop());
    return page || "index.html";
}

function createLink(link, currentPage) {
    const anchor = document.createElement("a");
    anchor.href = link.href;
    anchor.textContent = link.label;

    if (link.href === currentPage) {
        anchor.classList.add("active");
        anchor.setAttribute("aria-current", "page");
    }

    return anchor;
}

function renderNavigation() {
    const header = document.querySelector("[data-component='site-header']");
    const nav = document.querySelector("[data-component='site-nav']");
    const toggle = document.querySelector("[data-component='nav-toggle']");

    if (!header || !nav || !toggle) {
        return;
    }

    const currentPage = getCurrentPage();

    navigationGroups.forEach((group) => {
        const hasActiveLink = group.links.some((link) => link.href === currentPage);

        if (group.links.length === 1) {
            nav.appendChild(createLink(group.links[0], currentPage));
            return;
        }

        const details = document.createElement("details");
        details.className = "nav-group";

        if (hasActiveLink) {
            details.classList.add("active");
        }

        const summary = document.createElement("summary");
        summary.textContent = group.label;
        details.appendChild(summary);

        const submenu = document.createElement("div");
        submenu.className = "nav-submenu";

        group.links.forEach((link) => {
            submenu.appendChild(createLink(link, currentPage));
        });

        details.appendChild(submenu);
        nav.appendChild(details);
    });

    toggle.addEventListener("click", () => {
        const isOpen = header.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.addEventListener("click", (event) => {
        if (event.target.matches("a")) {
            header.classList.remove("nav-open");
            toggle.setAttribute("aria-expanded", "false");
        }
    });
}

document.addEventListener("DOMContentLoaded", renderNavigation);
