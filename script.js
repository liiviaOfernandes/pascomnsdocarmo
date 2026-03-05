// Simulação de botões de posição (geração dinâmica)
const positionButtons = document.getElementById('position-buttons');

for (let i = 1; i <= 15; i++) {
  const button = document.createElement('li');
  button.textContent = `Posição ${i}`;
  button.addEventListener('click', () => moveToPosition(i));
  positionButtons.appendChild(button);
}

function moveToPosition(position) {
  // Implemente o código para enviar o comando para a câmera PTZ
  // Substitua isso com a lógica de envio de comandos para a câmera NeoID PTZ USB Pro
  console.log('Movendo para a posição:', position);
}

// Carregar o vídeo da câmera (simulação)
const videoContainer = document.getElementById('video-container');
videoContainer.innerHTML = '<img src="rtsp://192.168.100.40:554/stream1" alt="Video Stream">';
