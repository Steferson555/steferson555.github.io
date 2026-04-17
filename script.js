const formulario = document.querySelector(`#meu-formulario`);

function validarformulario(event){
    event.preventDefault();

    const nome = document.querySelector(`#nome`).value;
    const email = document.querySelector(`#email`).value;
    const msg = document.querySelector(`#msg`).value;

    if (nome === "" || email === "" || msg === "") {
        alert(`Por favor, preencha todos os campos antes de enviar.`);
    } else {
        alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
        formulario.reset();
    }
}

formulario.addEventListener("submit", validarformulario);

const btnTema = document.querySelector(`#btn-tema`);
const body = document.body;

function alternarTema() {
     body.classList.toggle(`dark-theme`);

    //altera o texto do botão conforme o tema
     if (body.classList.contains(`dark-theme`)) {
    btnTema.innerText = "Claro";
    } else {
    btnTema.innerText = "Escuro";
    }
}

btnTema.addEventListener(`click`, alternarTema);

const meusProjetos = [
    {
        titulo: "Vendas de pacotes de internet",
        descricao: "Oferecemos planos de internet para residências e dispositivos móveis, com foco em qualidade e velocidade.",
         detalhes: `
                     🔥 Internet rápida e estável  
              🚀 Alta performance para sua casa ou empresa  

              💰 100 Mega - R$ 79,90  
              💰 300 Mega - R$ 109,90  
              💰 600 Mega - R$ 149,90  

              📡 Ideal para streaming, jogos e trabalho online  
              📲 Atendimento rápido e suporte dedicado
         
    `},            
   {
        titulo: " Empresa de suporte tecnológico",
        descricao: "Manutencão e instalação de redes estruturadas, intalação e configuração de roteadores.",
        detalhes: `
                    💻 Manutenção de computadores  
              🌐 Configuração de redes cabeadas e Wi-Fi  
              📡 Instalação e configuração de roteadores  

              ⚡ Soluções rápidas e eficientes  
              🔧 Atendimento técnico especializado
    `}
];

function renderizarProjetos() {

    const container = document.querySelector(`.projetos-container`);

    const html = meusProjetos.map((projeto, index) => `
            <article class="card-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                 <button onclick="mostrarDetalhes(${index})">
                Ver detalhes
            </button>
            </article>
        `).join("");
        container.innerHTML += html;
    }
    
    function mostrarDetalhes(id) {
    let container = document.getElementById("detalhes-projeto");

    if (!container) {
        container = document.createElement("div");
        container.id = "detalhes-projeto";
        document.getElementById("projetos").appendChild(container);
    }

    container.innerHTML = `
        <h2>${meusProjetos[id].titulo}</h2>
        <p>${meusProjetos[id].detalhes.replace(/\n/g, "<br>")}</p>
    `;
}

     renderizarProjetos();


   



