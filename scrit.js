function mostrarMensagem() {
    alterarConteudo("Olá! Meu nome é Antonia Dalvane 👩‍💻 Seja bem-vindo(a) ao meu portfólio!");
}

function mostrarHora() {
    const agora = new Date();
    const hora = agora.toLocaleTimeString();
    alterarConteudo("Horário atual: " + hora);
}

function mostrarSobre() {
    alterarConteudo("Sou estudante de desenvolvimento web, aprendendo HTML, CSS e JavaScript e buscando minha primeira oportunidade na área 🚀");
}

// Função que altera o conteúdo na tela
function alterarConteudo(texto) {
    const area = document.getElementById("resultado");
    area.innerHTML = texto;
}