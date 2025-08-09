// O array que irá guardar os nomes dos amigos.
let amigos = [];

/**
 * Adiciona um nome à lista de amigos.
 * Esta função captura o valor do campo de entrada, valida a entrada,
 * adiciona o nome ao array 'amigos' e atualiza a exibição da lista.
 */
function adicionarAmigo() {
    let nomeInput = document.getElementById('amigo');
    let nome = nomeInput.value.trim();

    // Validação para garantir que o campo não está vazio.
    if (nome === '') {
        alert('Por favor, insira um nome.');
        return;
    }

    // Adiciona o nome ao array.
    amigos.push(nome);

    // Limpa o campo de entrada.
    nomeInput.value = '';
    
    // Atualiza a lista na página.
    exibirAmigos();
}

/**
 * Exibe a lista de amigos na interface.
 * Esta função percorre o array 'amigos' e cria elementos <li> para cada nome,
 * atualizando a lista HTML na página.
 */
function exibirAmigos() {
    let listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = ''; // Limpa a lista para evitar duplicatas.

    // Itera sobre o array para adicionar cada amigo como um item da lista.
    amigos.forEach(amigo => {
        let li = document.createElement('li');
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}

/**
 * Realiza o sorteio do amigo secreto.
 * A função verifica se há amigos suficientes, embaralha o array
 * e exibe o resultado do sorteio.
 */
function sortearAmigo() {
    let resultado = document.getElementById('resultado');

    // Validação para garantir que há pelo menos 3 amigos para sortear.
    if (amigos.length < 3) {
        alert('Adicione pelo menos 3 amigos para realizar o sorteio.');
        return;
    }

    // Embaralha o array de amigos de forma aleatória.
    let sorteados = embaralharArray([...amigos]);

    // Exibe o resultado do sorteio na tela, limpando a lista anterior.
    resultado.innerHTML = '';
    for (let i = 0; i < sorteados.length; i++) {
        let de = sorteados[i];
        let para = sorteados[(i + 1) % sorteados.length];
        resultado.innerHTML += `<li>${de} -> ${para}</li>`;
    }
}

/**
 * Função auxiliar para embaralhar um array (utiliza o algoritmo de Fisher-Yates).
 * @param {Array} array O array a ser embaralhado.
 * @returns {Array} O array embaralhado.
 */
function embaralharArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// A função 'reiniciar' não estava no desafio, mas é útil para testar novamente.
// Você pode atrelá-la a um botão para limpar a lista e o resultado.
function reiniciar() {
    amigos = [];
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
    document.getElementById('amigo').value = '';
}
