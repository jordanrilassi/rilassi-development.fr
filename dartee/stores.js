/*
 * Dartee — liens vers les stores, à un seul endroit pour tout le site.
 *
 * Quand les fiches seront publiées, remplacer null par l'URL de la fiche.
 * Tant qu'une valeur est null, le bouton reste désactivé avec « Bientôt disponible ».
 *
 * Confidentialité : ce script ne lit ni l'adresse de la page ni son fragment (#…),
 * et ne fait aucune requête réseau.
 */
var DARTEE_STORE_URLS = {
  appStore: 'https://apps.apple.com/fr/app/dartee-compteur-fl%C3%A9chettes/id6843958116',
  googlePlay: null  // ex. 'https://play.google.com/store/apps/details?id=com.rilassi.development.darts'
};

var DARTEE_STORE_BADGES = {
  ios: { src: '/img/badges/app-store-fr.svg', alt: "Télécharger dans l'App Store" },
  android: { src: '/img/badges/google-play-fr.png', alt: 'Disponible sur Google Play' }
};

document.addEventListener('DOMContentLoaded', function () {
  var map = { ios: DARTEE_STORE_URLS.appStore, android: DARTEE_STORE_URLS.googlePlay };
  // Remplace chaque [data-store] (page Dartee et page d'accueil) par le badge officiel du store.
  Array.prototype.forEach.call(document.querySelectorAll('[data-store]'), function (el) {
    var store = el.getAttribute('data-store');
    var url = map[store];
    if (!url) return;
    var a = document.createElement('a');
    if (el.id) a.id = el.id;
    a.className = 'store-badge';
    a.href = url;
    a.rel = 'noreferrer noopener';
    var img = document.createElement('img');
    img.src = DARTEE_STORE_BADGES[store].src;
    img.alt = DARTEE_STORE_BADGES[store].alt;
    img.height = 40;
    a.appendChild(img);
    el.parentNode.replaceChild(a, el);
  });
});
