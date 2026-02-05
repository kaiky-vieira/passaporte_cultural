let map;
let marker;

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('map-modal');
  const closeBtn = document.getElementById('map-modal-close');
  const mapTitle = document.getElementById('map-title');
  const mapButtons = document.querySelectorAll('.map-btn');

  // Inicializa o mapa uma única vez
  map = L.map('map-canvas').setView([-23.55052, -46.633308], 13);

  // Adiciona a camada de mapa do OpenStreetMap
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  mapButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation(); // Impede que o card ative o hover
      const patrimonio = e.target.closest('.patrimonio');
      const lat = parseFloat(patrimonio.dataset.lat);
      const lng = parseFloat(patrimonio.dataset.lng);
      const name = patrimonio.dataset.name;

      mapTitle.textContent = name;
      modal.style.display = 'flex';

      // Atraso para garantir que o mapa seja renderizado corretamente no modal
      setTimeout(() => {
        map.invalidateSize(); // Corrige o tamanho do mapa dentro do modal

        // Remove o marcador anterior, se existir
        if (marker) {
          map.removeLayer(marker);
        }

        // Centraliza o mapa na nova localização
        map.setView([lat, lng], 15);

        // Adiciona um novo marcador e um popup
        marker = L.marker([lat, lng]).addTo(map)
          .bindPopup(`<b>${name}</b>`)
          .openPopup();
      }, 100);
    });
  });

  function closeModal() {
    modal.style.display = 'none';
  }

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
});