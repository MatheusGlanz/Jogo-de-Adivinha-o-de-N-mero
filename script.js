// 1. Gerar um número aleatório
const numeroSecreto = Math.floor(Math.random() * 100) + 1;

let tentativasRestantes = 7;

// Pega os elementos do HTML
const chuteInput = document.getElementById('chuteInput');
const adivinharBtn = document.getElementById('adivinharBtn');
const mensagem = document.getElementById('mensagem');
const tentativasElemento = document.getElementById('tentativas');

// Adiciona um "ouvinte de evento" ao botão
adivinharBtn.addEventListener('click', () => {
    const chute = parseInt(chuteInput.value);
    
    // Verifica se o valor é um número válido
    if (isNaN(chute) || chute < 1 || chute > 100) {
        mensagem.textContent = "Por favor, digite um número válido entre 1 e 100.";
        mensagem.style.color = 'orange';
        return;
    }

    tentativasRestantes--;

    if (chute === numeroSecreto) {
        // 4. Exibir mensagem de vitória
        mensagem.textContent = `Parabéns! Você acertou em ${7 - tentativasRestantes} tentativas. O número era ${numeroSecreto}!`;
        mensagem.style.color = 'green';
        adivinharBtn.disabled = true;
        chuteInput.disabled = true;
    } else if (tentativasRestantes === 0) {
        // 4. Exibir mensagem de derrota
        mensagem.textContent = `Que pena! Suas tentativas acabaram. O número era ${numeroSecreto}.`;
        mensagem.style.color = 'red';
        adivinharBtn.disabled = true;
        chuteInput.disabled = true;
    } else {
        // 2. Dar dicas se o número é maior ou menor
        if (chute > numeroSecreto) {
            mensagem.textContent = "O número secreto é MENOR.";
        } else {
            mensagem.textContent = "O número secreto é MAIOR.";
        }
        mensagem.style.color = 'blue';
    }
    
    // 3. Limitar o número de tentativas
    tentativasElemento.textContent = `Você tem ${tentativasRestantes} tentativas.`;
    chuteInput.value = ''; // Limpa o campo para a próxima tentativa
});