const pisteDiaporama = document.querySelector(".accueil-diaporama-piste");
const photosDiaporama = pisteDiaporama.querySelectorAll("img");
let photoActuelle = 0;

window.setInterval(() => {
    photoActuelle = (photoActuelle + 1) % photosDiaporama.length;
    pisteDiaporama.style.transform = `translateX(-${photoActuelle * 100}%)`;
}, 2000);
