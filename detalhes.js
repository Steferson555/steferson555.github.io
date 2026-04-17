document.addEventListener("DOMContentLoaded", () => {

    // 📌 LISTA DE PROJETOS
    const meusProjetos = [
        {
            titulo: "Vendas de Internet",
            descricao: "Planos de internet com alta velocidade e estabilidade.",
            detalhes: `
🔥 Internet rápida
💰 100 Mega - R$ 79,90
💰 300 Mega - R$ 109,90
💰 600 Mega - R$ 149,90
`
        },
        {
            titulo: "Suporte Técnico",
            descricao: "Manutenção e configuração de computadores e redes.",
            detalhes: `
💻 Manutenção de computadores
🧹 Limpeza e otimização
🦠 Remoção de vírus
🌐 Configuração de redes
📡 Instalação de roteadores
`
        }
    ];

    // 📌 PEGAR A SEÇÃO
    const secao = document.getElementById("projetos");

    // 📌 CRIAR CONTAINER DOS PROJETOS
    const container = document.querySelector(".projetos-container");

    // 📌 CRIAR ÁREA DE DETALHES
    const divDetalhes = document.createElement("div");
    divDetalhes.id = "detalhes-projeto";
    secao.appendChild(divDetalhes);

    // 📌 FUNÇÃO PARA MOSTRAR DETALHES
    function mostrarDetalhes(id) {
        divDetalhes.innerHTML = `
            <h2>${meusProjetos[id].titulo}</h2>
            <p>${meusProjetos[id].detalhes.replace(/\n/g, "<br>")}</p>
        `;

        divDetalhes.scrollIntoView({ behavior: "smooth" });
    }

    // 📌 RENDERIZAR PROJETOS
    function renderizarProjetos() {
        const html = meusProjetos.map((projeto, index) => `
            <article class="card-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <button class="btn-detalhes" data-id="${index}">
                    Ver detalhes
                </button>
            </article>
        `).join("");

        container.innerHTML = html;

        // 📌 ADICIONAR EVENTO NOS BOTÕES
        document.querySelectorAll(".btn-detalhes").forEach(botao => {
            botao.addEventListener("click", (e) => {
                const id = e.target.getAttribute("data-id");
                mostrarDetalhes(id);
            });
        });
    }

    // 📌 INICIAR
    renderizarProjetos();

});