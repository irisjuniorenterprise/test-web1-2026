function afficherMessage(texte) {

    let zone = document.getElementById("message-zone");

    if (zone) {
        zone.textContent = texte;
    }

}

let bouton = document.getElementById("btn-action");

if (bouton) {

    bouton.addEventListener("click", function() {

        afficherMessage("Bienvenue sur la page Projets !");

    });

}
