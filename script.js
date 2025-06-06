let tempoInicial = 0;
let tempoDecorrido = 0;
let intervalo = null;
let rodando = false;

function atualizarDisplay() {
    let tempoTotal;

    if (rodando) {
        // Se está rodando, calcula o tempo atual
        const agora = Date.now();
        tempoTotal = tempoDecorrido + (agora - tempoInicial);
    } else {
        // Se está pausado, usa apenas o tempo já decorrido
        tempoTotal = tempoDecorrido;
    }

    // Converte para segundos
    const segundosTotais = Math.floor(tempoTotal / 1000);

    // Calcula horas, minutos e segundos
    const horas = Math.floor(segundosTotais / 3600);
    const minutos = Math.floor((segundosTotais % 3600) / 60);
    const segundos = segundosTotais % 60;

    // Formata com zeros à esquerda
    const horasFormatadas = horas.toString().padStart(2, '0');
    const minutosFormatados = minutos.toString().padStart(2, '0');
    const segundosFormatados = segundos.toString().padStart(2, '0');

    // Atualiza o display
    document.getElementById('display').textContent =
        `${horasFormatadas}:${minutosFormatados}:${segundosFormatados}`;
}

function iniciar() {
    if (!rodando) {
        rodando = true;
        tempoInicial = Date.now();

        // Atualiza a cada 10ms para maior precisão
        intervalo = setInterval(atualizarDisplay, 10);
    }
}

function pausar() {
    if (rodando) {
        rodando = false;
        // Soma o tempo que passou desde que iniciou
        tempoDecorrido += Date.now() - tempoInicial;
        clearInterval(intervalo);
        intervalo = null;
        console.log('Pausado! Tempo acumulado:', tempoDecorrido + 'ms');
    }
}

function reiniciar() {
    rodando = false;
    tempoDecorrido = 0;
    tempoInicial = 0;
    if (intervalo) {
        clearInterval(intervalo);
        intervalo = null;
    }
    atualizarDisplay();
    console.log('Reiniciado!');
}

// Inicializa o display
atualizarDisplay();