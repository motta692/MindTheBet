//validacao do login
const usuario = localStorage.getItem("usuario");
const boasVindas = document.getElementById("boasVindas");

if(usuario){
    const nomeUsuario = usuario.split("@")[0];

    boasVindas.textContent = `Olá, ${nomeUsuario} 👋`;
}else{
    window.location.href = "login.html";
}
const botaoSair = document.getElementById("sair");

botaoSair.addEventListener("click", function(){

    localStorage.removeItem("usuario");

    window.location.href = "login.html";

});

//primeira  ferramenta (a casa sempre ganha / simulador de probabilidades)

const botaoSimular = document.getElementById("simular");

botaoSimular.addEventListener("click", function(){

    const valor = Number(
        document.getElementById("valor").value);

    const tentativas = Number(
        document.getElementById("tentativas").value);
    

    const resultado = document.getElementById("resultado");

    if(valor <= 0 || tentativas <= 0){

        resultado.textContent =
        "Digite valores válidos.";
        return;
    }

    let saldo = 0;

    for(let i = 1; i <= tentativas; i++){

        const sorteio = Math.random();

        if(sorteio < 0.45){

            saldo += valor;

        }else{

            saldo -= valor;

        }

    }

    resultado.classList.remove(
    "sucesso",
    "alerta",
    "neutro"
);

resultado.classList.add("resultado");

if(saldo > 0){

    resultado.classList.add("sucesso");

    resultado.textContent =
    `📈 Resultado: +R$ ${saldo}`;

}

else if(saldo < 0){

    resultado.classList.add("alerta");

    resultado.textContent =
    `📉 Resultado: -R$ ${Math.abs(saldo)}`;

}

else{

    resultado.classList.add("neutro");

    resultado.textContent =
    `📊 Resultado: R$0`;

}
atualizarAcao(
    "Simulador executado"
);
});

//segunda ferramenta (prejuizo invisivel)

const botaoCalcular = document.getElementById("calcular");
botaoCalcular.addEventListener("click", function(){

    const gastoDiario = Number(
        document.getElementById("gastoDiario").value );
   

    const dias = Number(
        document.getElementById("dias").value);
    

    const resultadoGasto = document.getElementById("resultadoGasto");

    if(gastoDiario <= 0 || dias <= 0){

        resultadoGasto.textContent =
        "Digite valores válidos.";
        return;
    }

    const total = gastoDiario * dias;

   resultadoGasto.classList.remove(
    "sucesso",
    "alerta",
    "neutro"
);

resultadoGasto.classList.add("resultado");

if(total >= 500){

    resultadoGasto.classList.add("alerta");

    resultadoGasto.textContent =
    `⚠ Em ${dias} dias: R$ ${total}. Valores acumulados podem se tornar significativos ao longo do tempo.`;

}

else if(total >= 100){

    resultadoGasto.classList.add("neutro");

    resultadoGasto.textContent =
    `📊 Em ${dias} dias: R$ ${total}.`;

}

else{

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

botaoAnalisar.addEventListener("click", function(){

    let pontos = 0;

    const perguntas = document.querySelectorAll(
        '[id^="pergunta"]'
    );

    perguntas.forEach(function(pergunta){

        if(pergunta.checked){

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

    if(pontos <= 2){

        resultado.classList.add("sucesso");

        resultado.textContent =
        "✅ Resultado: Baixo risco.";

        barra.style.width = "30%";

        barra.style.backgroundColor =
        "#22C55E";

    }

    else if(pontos <= 5){

        resultado.classList.add("neutro");

        resultado.textContent =
        "📊 Resultado: Atenção moderada.";

        barra.style.width = "65%";

        barra.style.backgroundColor =
        "#2563EB";

    }

    else{

        resultado.classList.add("alerta");

        resultado.textContent =
        "⚠ Resultado: Atenção elevada.";

        barra.style.width = "100%";

        barra.style.backgroundColor =
        "#DC2626";

    }
atualizarAcao(
    "Autoavaliação concluída"
);
});
const ferramentas = document.querySelectorAll(".ferramenta");
const perguntas= document.querySelectorAll('[id^="pergunta"]');

document.getElementById("totalFerramentas").textContent = ferramentas.length;
document.getElementById("totalPerguntas").textContent = perguntas.length;
document.getElementById("objetivo").textContent = "Conscientização";

//historico
function atualizarAcao(mensagem){

    document.getElementById("ultimaAcao")
    .textContent = mensagem;

}