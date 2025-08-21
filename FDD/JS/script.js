
const vermelho = document.getElementById('vermelho');
const amarelo = document.getElementById('amarelo');
const verde = document.getElementById('verde');
const iniciar = document.getElementById('iniciar');

function apagar() {
  vermelho.className = 'luz';
  amarelo.className = 'luz';
  verde.className = 'luz';
}

function ciclo() {
  apagar();
  vermelho.classList.add('acesaVermelha');
  setTimeout(() => {
    apagar();
    verde.classList.add('acesaVerde');
    setTimeout(() => {
      apagar();
      amarelo.classList.add('acesaAmarela');
      setTimeout(ciclo, 1000);
    }, 3000);
  }, 3000);
}

iniciar.addEventListener('click', ciclo);