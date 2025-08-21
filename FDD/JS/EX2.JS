function clique(){
    alert("Voce clicou no botão")
    document.body.style.backgroundColor = "red";
}

function entrar(){
    alert("Voce clicou duplo");

}

function clique2(){
    alert("Voce clicou duplo")
   
}

function entrar2(){
    alert("Voce esta fora da area do quadrado");

}

function entrar3(){
    alert("Voce pressionou o mouse na area do quadrado");
}

function entrar4(){
    alert("Voce soltou o botao do mouse na area do quadrado");
}

function entrar5(){
    alert("Voce moveu o  mouse na area do quadrado");
}

function entrar6(){
    alert("Voce clicou com  o botao direto do mouse na area do quadrado");
}


function move (event){
    var x = event.clientx;
    var y = event.clienty;
    document.getElementById("move").textContent =
    "A posição x " + x + "a posiçao y " + y ;
}