// Função para TRANCAR a mensagem (Criptografar)
function criptografar() {
    // 1. Pega o texto que você digitou na Caixa 1
    const mensagemOriginal = document.getElementById("texto-original").value;

    if (mensagemOriginal === "") {
        alert("Felipe, digite algo primeiro para criptografar!");
        return;
    }

    // 2. A Mágica: o comando btoa transforma texto normal em código Base64
    // É como se ele passasse cada letra por uma peneira matemática
    const mensagemCodificada = btoa(mensagemOriginal);

    // 3. Joga o resultado na Caixa 2
    document.getElementById("texto-resultado").value = mensagemCodificada;
}

// Função para ABRIR a mensagem (Descriptografar)
function descriptografar() {
    // 1. Pega o código que está na Caixa 2 (ou o que você colar lá)
    const codigoSecreto = document.getElementById("texto-original").value;

    if (codigoSecreto === "") {
        alert("Felipe, cole o código secreto na primeira caixa para eu ler!");
        return;
    }

    try {
        // 2. A Mágica Inversa: o comando atob tenta transformar o código em texto real
        const mensagemRevelada = atob(codigoSecreto);

        // 3. Mostra a mensagem original na Caixa 2
        document.getElementById("texto-resultado").value = mensagemRevelada;
    } catch (erro) {
        // Se o código for falso ou errado, o sistema avisa
        alert("Opa! Esse código não é uma mensagem secreta válida.");
    }
}