const botao = document.querySelector('#interesse');
const aviso = document.querySelector('#aviso');
const chave = 'juventude-interesse';
let marcado = false;

try {
  marcado = localStorage.getItem(chave) === 'sim';
} catch {}

function atualizar() {
  botao.textContent = marcado ? 'Retirar interesse' : 'Marcar interesse';
  botao.setAttribute('aria-pressed', String(marcado));
}

atualizar();
if (marcado) aviso.textContent = 'Interesse salvo neste navegador.';

botao.addEventListener('click', function () {
  marcado = !marcado;
  atualizar();
  try {
    if (marcado) localStorage.setItem(chave, 'sim');
    else localStorage.removeItem(chave);
    aviso.textContent = marcado ? 'Interesse salvo neste navegador.' : 'Interesse retirado.';
  } catch {
    aviso.textContent = marcado ? 'Interesse marcado nesta sessão.' : 'Interesse retirado.';
  }
});

const atalho = document.querySelectorAll('.atalhos a');
const telas = document.querySelectorAll('.tela');

function mostrarSecao() {
  const destino = Array.from(atalho).find(link => link.hash === location.hash) || atalho[0];
  for (const link of atalho) {
    if (link === destino) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  for (const tela of telas) {
    tela.hidden = '#' + tela.id !== destino.hash;
  }
}

window.addEventListener('hashchange', mostrarSecao);
mostrarSecao();
