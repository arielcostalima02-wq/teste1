function logar(){
    var login = document.getElementById('login').value;
    var senha = document.getElementById('senha').value;

    if(login == "Novousuario" && senha == "123"){
        console.log("Sucesso");
        window.location.href="home.html"
    }else{
        alert("Usuario ou senha incorretos");
    }
}