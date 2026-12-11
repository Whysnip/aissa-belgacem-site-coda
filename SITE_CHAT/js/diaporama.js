const pisteDiaporama = document.querySelector(".accueil-diaporama-piste");
const photosDiaporama = pisteDiaporama.querySelectorAll("img");
const boutonPrecedent = document.querySelector(".diaporama-precedent");
const boutonSuivant = document.querySelector(".diaporama-suivant");
let photoActuelle = 0;

function afficherPhoto(index) {
    photoActuelle = (index + photosDiaporama.length) % photosDiaporama.length;
    pisteDiaporama.style.transform = `translateX(-${photoActuelle * 100}%)`;
}

boutonPrecedent.addEventListener("click", () => afficherPhoto(photoActuelle - 1));
boutonSuivant.addEventListener("click", () => afficherPhoto(photoActuelle + 1));