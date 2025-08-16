//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

function adicionarAmigo() {
    const nomeAmigo = document.getElementById('amigo');
    const nome = nomeAmigo.value.trim();

    if (nome === '') {
        alert('Por favor, digite um nome válido.');
        return;
    }

    if (amigos.includes(nome)) {
        alert('Este nome já foi adicionado.');
        nomeAmigo.value = '';
        return;
    }

    amigos.push(nome);
    exibirAmigos();
    nomeAmigo.value = '';
}

function exibirAmigos() {
    const listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = '';
    amigos.forEach(amigo => {
        const li = document.createElement('li');
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length < 3) {
        alert('Adicione pelo menos 3 amigos para o sorteio!');
        return;
    }

    // Embaralha a lista de amigos
    const amigosEmbaralhados = [...amigos];
    for (let i = amigosEmbaralhados.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [amigosEmbaralhados[i], amigosEmbaralhados[j]] = [amigosEmbaralhados[j], amigosEmbaralhados[i]];
    }

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';

    for (let i = 0; i < amigosEmbaralhados.length; i++) {
        const li = document.createElement('li');
        const sorteado = (i === amigosEmbaralhados.length - 1) ? amigosEmbaralhados[0] : amigosEmbaralhados[i + 1];
        li.textContent = `${amigosEmbaralhados[i]} --> ${sorteado}`;
        resultado.appendChild(li);
    }
}