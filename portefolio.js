window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.style.display = 'none';
  }, 3000);
});

const map = L.map('map').setView([48.866, 2.15], 11);


L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


L.marker([48.8831, 2.1347]).addTo(map)
  .bindPopup('📍 Le Vésinet – Possible localisation')
  .openPopup();



L.marker([48.7412, 1.8493]).addTo(map)
  .bindPopup('📍 Osmoy (78) – je vie ici');




  
function afficherSpecialisation(nom) {

    const sisr = document.getElementById('SISR');
    const slam = document.getElementById('SLAM');

    const element = document.getElementById(nom);

    if (element.style.display === 'block') {
        element.style.display = 'none';
        return;
    }

    sisr.style.display = 'none';
    slam.style.display = 'none';

    element.style.display = 'block';
}


// Fermer lorsqu'on clique en dehors
document.addEventListener('click', function(event) {

    const sisr = document.getElementById('SISR');
    const slam = document.getElementById('SLAM');

    const boutons = document.querySelectorAll('.specialisation-btn');

    const clicDansSISR = sisr.contains(event.target);
    const clicDansSLAM = slam.contains(event.target);

    const clicSurBouton = [...boutons].some(
        bouton => bouton.contains(event.target)
    );

    if (!clicDansSISR && !clicDansSLAM && !clicSurBouton) {
        sisr.style.display = 'none';
        slam.style.display = 'none';
    }

});

