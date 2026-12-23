function afficherMessage(texte) {
  var zone = document.getElementById('message-zone');
  if (zone) {
    zone.textContent = texte;
  }
}

var bouton = document.getElementById('btn-action');

if (bouton) {
  bouton.addEventListener('click', function () {
    afficherMessage('Bienvenue chez IRIS Junior Entreprise !');
  });
}
