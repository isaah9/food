function login(){

    let user = document.getElementById("user").value
    let pass = document.getElementById("password").value
    
    if(user === "admin" && pass === "1234"){
    
    window.location.href = "index.html"
    
    }else{
    
    document.getElementById("loginMessage").innerText = "Usuário ou senha incorretos"
    
    }
    
    }