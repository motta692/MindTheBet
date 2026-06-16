const perguntasFAQ =
document.querySelectorAll(".faq-pergunta");

perguntasFAQ.forEach(function(pergunta){

    pergunta.addEventListener("click", function(){

        const resposta =
        pergunta.nextElementSibling;

        if(resposta.style.maxHeight){

            resposta.style.maxHeight = null;

        }

        else{

            resposta.style.maxHeight =
            resposta.scrollHeight + "px";

        }

    });

});