const form = document.getElementById("formCadastro");

let resultado = document.getElementById("resultado")
let message = document.getElementById("message")


form.addEventListener("submit", function(event){

     event.preventDefault();

    let nome = document.getElementById("nome").value
    let email = document.getElementById("email").value
    let telefone = document.getElementById("telefone").value


    if(nome == "" || email == "" || telefone == ""){
        message.innerHTML = "<span style='color: Pink;'> <br><br> Preencha todos os campos <br><br> </span>" + "<span style='color: brown;'>Erro!</span>";
        setTimeout(() => message.innerHTML = "", 3000);
        return
    }

    if(nome == " " || email == " " || telefone == " "){
    message.innerHTML =  "<br><br> todos os campos estão preenchidos";
        return
    }

        if(!email.includes("@")){
        message.innerHTML = "<br><br> Email é obrigatório(Não pode ficar sem o @) <br><br>" + "<span style='color: brown;'>Erro!</span>";
        setTimeout(() => message.innerHTML = "", 3000);
        return
        }
        else if(!email.includes("gmail.com")){
        message.innerHTML = "<br><br> Email é obrigatório(Insira um email válido) <br><br>" + "<span style='color: brown;'>Erro!</span>";
        setTimeout(() => message.innerHTML = "", 3000);
        return
        }

        if(!nome.includes(" ")){
        message.innerHTML = "<br><br> Nome é obrigatório(Insira um nome completo) <br><br>" + "<span style='color: brown;'>Erro!</span>";
        setTimeout(() => message.innerHTML = "", 3000);
        return
        }

        if(telefone.length<8){
        message.innerHTML="<br><br> Telefone com caracteres menores que 8 <br><br>" + "<span style='color: brown;'>Erro!</span>";
        setTimeout(() => message.innerHTML = "", 3000);
        return
        }

        else if(telefone.length>8){
        message.innerHTML="<br><br> Telefone com caracteres maiores que 8 <br><br>" + "<span style='color: brown;'>Erro!</span>";
        setTimeout(() => message.innerHTML = "", 3000);
        return
        }

        const p = document.createElement('p');
        p.innerHTML = 'Nome: ' + nome +'<br>' +' Email: ' + email+'<br>' +' Telefone: ' + telefone;

        message.innerHTML = "<span style='color: orange;'>" + "<br><br> Formulário enviado com sucesso! <br><br>" + "</span>" + "<span style='color: green;'>Sucesso!</span>";
        setTimeout(() => message.innerHTML = "", 3000);
        resultado.appendChild(p)
        form.reset()
})