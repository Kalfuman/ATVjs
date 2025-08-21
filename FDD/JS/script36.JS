var botao = document.getElementById ("butao")
botao.addEventListener ('click', function data (){
    vardata = new Date();
    vardia = data.getDate();
    varmes = data.getMonth() +1;
    varano = data.getFullYear();
    document.write(dia+"/");
    document.write(mes+"/");
    document.write(ano);
})