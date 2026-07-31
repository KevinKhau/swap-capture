Le temps étant limité à 2h, certains choix ont été faits pour prioriser les fonctionnalités les plus importantes et à démontrer, dont notamment l'utilisation d'Angular moderne.

## Fonctionnalités manquantes
Prendre en compte la conversion "EUR/USD est le suivant 1EUR = 1,15USD" notamment dans SwapTable :
- Singal global displayCurrency
- une méthode toggleCurrency
- une méthode toggleNpv

Affichage du switch global pour la devise d'affichage

Revoir la présentation générale :
- Logo tout seul en haut
- Affichage du Taux variable avec animation
- Titres plus discrets
- Design du formulaire
- Design du tableau
- ID de swap raccourci avec infobulle sur mouseover

Mettre des valeurs par défaut dans le formulaire

## Raccourcis pris

- Étude en amont pour se renseigner sur le fonctionnel
- Réflexion sur l'arborescence avant
- Reset du projet parce que @ngrx/signals n'était pas compatibles avec Angular 22
- copié / collé de briques similaires depuis un projet perso
- Autocomplétion IDE VSCode
- Tests ignorés
- CSS minimaliste
- Responsivité ignorée
- Utilisation IA pour afficher le tableau dessous plutôt qu'à droite
- Pas d'utilisation de BigDecimal malgré les imprécisions de floats
