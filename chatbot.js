const chat = document.getElementById('chatbot');
const openBtn = document.getElementById('openChat');
const closeBtn = document.getElementById('closeChat');
const chatText = document.getElementById('chatText');

openBtn.addEventListener('click', () => {
  chat.classList.add('open');
  openBtn.style.display = 'none';
});

closeBtn.addEventListener('click', () => {
  chat.classList.remove('open');
  openBtn.style.display = 'inline-block';
});

function showAnswer(option) {
  let answer = '';
  switch(option) {
    case 'patrimonios':
      answer = 'Quem não gosta de patrimônios para valorizar a história, cultura e identidade das comunidades locais, né, por isso aqui só tem lugar bão';
      break;
    case 'ranking':
      answer = 'É tipo uma competição sabe, você ve com seus amigos quem consegue ser o melhor viajante cultural';
      break;
    case 'ajuda':
      answer = 'Ainda ta em duvida camarada? Entre em contato pelo nosso e-mail de suporte: contato@passaporteculturalsp.com.br ou volte ao menu principal abaixo!';
      break;
    case 'funcionamento':
      answer = 'Então meu fio, o site funciona como um lugar para explorar, avaliar e aprender junto com seus amigos sobre patrimônios culturais, os melhores de São paulo, né';
      break;
  }

  chatText.innerHTML = `<p><em class='typing'>Caboco está digitando...</em></p>`;
  
  setTimeout(() => {
    chatText.innerHTML = `<p><strong>Caboco:</strong> ${answer}</p><br><button onclick='mainMenu()'>⬅ Voltar ao menu principal</button>`;
  }, 1200);
}

function mainMenu() {
  chatText.innerHTML = `<p>Bora camarada, escolha aí:</p>`;
}