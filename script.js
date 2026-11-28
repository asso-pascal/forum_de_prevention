// Chargé avec "defer" : le script s'exécute une fois toute la page lue,
// donc tous les éléments (header, comptes à rebours...) existent déjà.

// --- Header qui change de style au scroll ---
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    // Si on a scrollé de plus de 50px vers le bas
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// --- Comptes à rebours ---
// Chaque bloc <div class="compte"> du HTML indique :
//   data-cible    : la date visée, ex. "2026-11-29T13:00" (heure locale)
//   data-fin      : le message affiché une fois la date passée
//   data-debloque : (optionnel) le lien à rendre cliquable à ce moment-là
function lancerCompteARebours(bloc) {
    const cible = new Date(bloc.dataset.cible).getTime();
    const champ = (nom) => bloc.querySelector('.' + nom);
    let minuteur;

    function mettreAJour() {
        const distance = cible - Date.now();

        // Date passée : message de fin, et on débloque le lien s'il y en a un
        if (distance < 0) {
            bloc.querySelector('.compte-titre').innerText = bloc.dataset.fin;
            bloc.querySelector('.countdown').style.display = 'none';
            if (bloc.dataset.debloque) {
                document.querySelector(bloc.dataset.debloque).classList.remove('bientot');
            }
            clearInterval(minuteur);
            return;
        }

        champ('jours').innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
        champ('heures').innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        champ('minutes').innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        champ('secondes').innerText = Math.floor((distance % (1000 * 60)) / 1000);
    }

    // Une fois tout de suite (pas de délai au chargement), puis toutes les secondes
    mettreAJour();
    if (Date.now() < cible) {
        minuteur = setInterval(mettreAJour, 1000);
    }
}

document.querySelectorAll('.compte').forEach(lancerCompteARebours);
