//validacao do login
const usuario = localStorage.getItem("usuario");
const boasVindas = document.getElementById("boasVindas");

if (usuario) {
    const nomeUsuario = usuario.split("@")[0];

    boasVindas.textContent = `Olá, ${nomeUsuario} 👋`;
} else {
    window.location.href = "login.html";
}
const botaoSair = document.getElementById("sair");

botaoSair.addEventListener("click", function () {

    localStorage.removeItem("usuario");

    window.location.href = "login.html";

});
// variaveis cards
let totalSimulacoes = 0;
let totalAvaliacoes = 0;
//primeira  ferramenta (a casa sempre ganha / simulador de probabilidades)
const botaoSimular = document.getElementById("simular");

botaoSimular.addEventListener("click", function () {

    const valor = Number(
        document.getElementById("valor").value);

    const tentativas = Number(
        document.getElementById("tentativas").value);


    const resultado = document.getElementById("resultado");

    if (valor <= 0 || tentativas <= 0) {

        resultado.textContent =
            "Digite valores válidos.";

        totalSimulacoes++;
        document.getElementById("contadorSimulacoes").textContent = totalSimulacoes;
        return;
    }

    let saldo = 0;
    let vitorias = 0;
    let derrotas = 0;

    for (let i = 1; i <= tentativas; i++) {

        const sorteio = Math.random();

        if (sorteio < 0.45) {

            saldo += valor;
            vitorias++;

        } else {

            saldo -= valor;
            derrotas++;
        }

    }

    resultado.classList.remove(
        "sucesso",
        "alerta",
        "neutro"
    );

    resultado.classList.add("resultado");

    if (saldo > 0) {

        resultado.classList.add("sucesso");

        resultado.innerHTML =
            `
        <h3>📈 Resultado Positivo</h3>
        <p>Saldo final: +R$ ${saldo}</p>
        <p>Vitórias: ${vitorias}</p>
        <p>Derrotas: ${derrotas}</p>
        `;

    }

    else if (saldo < 0) {

        resultado.classList.add("alerta");

        resultado.innerHTML =
            `
        <h3>📉 Resultado Negativo</h3>
        <p>Saldo final: -R$ ${Math.abs(saldo)}</p>
        <p>Vitórias: ${vitorias}</p>
        <p>Derrotas: ${derrotas}</p>
        <p>A vantagem matemática da casa pode gerar perdas ao longo do tempo.</p>
        `;

    }

    else {

        resultado.classList.add("neutro");

        resultado.innerHTML =
            `
        <h3>📊 Resultado Neutro</h3>
        <p>Saldo final: R$0</p>
        <p>Vitórias: ${vitorias}</p>
        <p>Derrotas: ${derrotas}</p>
        `;

    }
    atualizarAcao(
        "Simulador executado"
    );
});

//segunda ferramenta (prejuizo invisivel)

const botaoCalcular = document.getElementById("calcular");
botaoCalcular.addEventListener("click", function () {

    const gastoDiario = Number(
        document.getElementById("gastoDiario").value);


    const dias = Number(
        document.getElementById("dias").value);


    const resultadoGasto = document.getElementById("resultadoGasto");

    if (gastoDiario <= 0 || dias <= 0) {

        resultadoGasto.textContent =
            "Digite valores válidos.";
        return;
    }

    const total = gastoDiario * dias;

    const semanal = gastoDiario * 7;
    const mensal = gastoDiario * 30;
    const anual = gastoDiario * 365;
    const grafico =
        document.getElementById("graficoPerdas");
    grafico.innerHTML = "";
    const maiorValor = Math.max(gastoDiario, semanal, mensal, anual);
    const dados = [

        {
            nome: "Dia",
            valor: gastoDiario
        },

        {
            nome: "Semana",
            valor: semanal
        },

        {
            nome: "Mês",
            valor: mensal
        },

        {
            nome: "Ano",
            valor: anual
        }

    ];
    dados.forEach(function (item) {

        const porcentagem =(item.valor / maiorValor) * 100;

        grafico.innerHTML += `

    <div class="linhaGrafico">

        <span class="labelGrafico">
            ${item.nome}
        </span>

        <div
        class="barraGrafico"
        style="width:${porcentagem}%">
        </div>

        <span>
            R$ ${item.valor}
        </span>

    </div>

    `;

    });

    resultadoGasto.classList.remove(
        "sucesso",
        "alerta",
        "neutro"
    );

    resultadoGasto.classList.add("resultado");

    if (total >= 500) {

        resultadoGasto.classList.add("alerta");

        resultadoGasto.innerHTML =
            `
        <h3>⚠ Impacto Financeiro</h3>

       <p> Em ${dias} dias você gastaria <strong>R$ ${total}</strong>.</p>
                    
        <p>Por semana: R$ ${semanal}</p>
            
        <p>Por mês: R$ ${mensal}</p>

        <p>Por ano: R$ ${anual}</p> `;

    }

    else if (total >= 100) {

        resultadoGasto.classList.add("neutro");

        resultadoGasto.innerHTML =
            `
        <h3>📊 Acúmulo de Gastos</h3>

        <p>Total: R$ ${total}</p>

        <p>Semanal: R$ ${semanal}</p>

        <p>Mensal: R$ ${mensal}</p>

        <p>Anual: R$ ${anual}</p>
        `;

    }

    else {

        resultadoGasto.classList.add("sucesso");

        resultadoGasto.textContent =
            `✅ Em ${dias} dias: R$ ${total}.`;

    }
    atualizarAcao(
        "Cálculo de gastos realizado"
    );
});

//terceira ferramenta (termometro / autoavaliacao)

const botaoAnalisar = document.getElementById("analisar");
const resultado = document.getElementById("resultadoTermometro");
const recomendacao = document.getElementById("recomendacaoTermometro");

botaoAnalisar.addEventListener("click", function () {
    totalAvaliacoes++;
    document.getElementById("contadorAvaliacoes").textContent = totalAvaliacoes;

    let pontos = 0;

    const perguntas = document.querySelectorAll(
        '[id^="pergunta"]'
    );

    perguntas.forEach(function (pergunta) {

        if (pergunta.checked) {

            pontos++;

        }

    });

    const resultado =
        document.getElementById("resultadoTermometro");

    resultado.classList.remove(
        "sucesso",
        "alerta",
        "neutro"
    );

    resultado.classList.add("resultado");

    const barra =
        document.getElementById("nivelRisco");

    if (pontos <= 2) {

        resultado.classList.add("sucesso");

        resultado.textContent = `✅ Resultado: Baixo risco (${pontos}/8)`;

        recomendacao.textContent = "Os comportamentos avaliados indicam baixo risco. Continue mantendo controle financeiro e evitando decisões impulsivas.";
        const perfil = document.getElementById("perfilRisco");
        perfil.textContent = "Baixo Risco";
        perfil.style.color = "#22C55E";

    }

    else if (pontos <= 5) {

        resultado.classList.add("neutro");

        resultado.textContent = `📊 Resultado: Atenção moderada (${pontos}/8)`;

        recomendacao.textContent = "Alguns comportamentos observados merecem atenção. Considere definir limites de gastos e acompanhar seus hábitos de apostas.";
        const perfil = document.getElementById("perfilRisco");

        perfil.textContent = "Moderado";
        perfil.style.color = "#2563EB";

    }

    else {

        resultado.classList.add("alerta");

        resultado.textContent = `⚠ Resultado: Atenção elevada (${pontos}/8)`;

        recomendacao.textContent = "Vários indicadores de risco foram identificados. É importante refletir sobre seus hábitos e buscar orientação caso as apostas estejam afetando sua rotina ou finanças.";
        const perfil = document.getElementById("perfilRisco");

        perfil.textContent = "Elevado";
        perfil.style.color = "#DC2626";
    }
    atualizarAcao(
        "Autoavaliação concluída"
    );
});
const ferramentas = document.querySelectorAll(".ferramenta");
const perguntas = document.querySelectorAll('[id^="pergunta"]');

document.getElementById("totalFerramentas").textContent = ferramentas.length;
document.getElementById("totalPerguntas").textContent = perguntas.length;
document.getElementById("objetivo").textContent = "Conscientização";

//historico
function atualizarAcao(mensagem) {

    document.getElementById("ultimaAcao")
        .textContent = mensagem;

}
