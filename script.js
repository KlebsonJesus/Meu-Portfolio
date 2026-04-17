// Funções do Modal
function abrirModal(titulo, descricao, imagem, techs) {
  const modal = document.getElementById('modal-projeto');
  document.getElementById('modal-titulo').innerText = titulo;
  document.getElementById('modal-descricao').innerText = descricao;
  document.getElementById('modal-img').src = imagem;
  document.getElementById('modal-techs').innerText = "Stack: " + techs;

  modal.style.display = "block";
  document.body.style.overflow = "hidden"; // Trava o scroll da página atrás
}

function fecharModal() {
  const modal = document.getElementById('modal-projeto');
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

// Fecha se clicar fora do quadrado
window.onclick = function (event) {
  const modal = document.getElementById('modal-projeto');
  if (event.target == modal) {
    fecharModal();
  }
}

// Envio WhatsApp
const form = document.getElementById("formContato");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;
  const numero = "5571987396954";
  const texto = `Olá, meu nome é ${nome}%0AEmail: ${email}%0A${mensagem}`;
  const url = `https://wa.me/${numero}?text=${texto}`;
  window.open(url, "_blank");
});


