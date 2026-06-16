const formulario = document.getElementById("formLogin");

formulario.addEventListener("submit", function(event)
{
    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    if(email === "" || senha === ""){
        alert("Preencha todos os campos");
        return;
    }
    localStorage.setItem("usuario", email);
    window.location.href = "../html/avaliacao.html";
});