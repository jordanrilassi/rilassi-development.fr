/*
 * Grosso Modo — liens vers les stores, à un seul endroit pour tout le site.
 *
 * Quand les fiches seront publiées, remplacer null par l'URL de la fiche.
 * Tant qu'une valeur est null, le bouton reste désactivé avec « Bientôt disponible ».
 *
 * Confidentialité : ce script ne lit ni l'adresse de la page ni son fragment (#…),
 * et ne fait aucune requête réseau.
 */
var GROSSOMODO_STORE_URLS = {
  appStore: 'https://apps.apple.com/fr/app/grosso-modo-le-quiz-du-jour/id6845583176',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.rilassi.development.grossomodo'
};

var GROSSOMODO_STORE_BADGES = {
  ios: { src: '/img/badges/app-store-fr.svg', alt: "Télécharger dans l'App Store" },
  android: { src: '/img/badges/google-play-fr.png', alt: 'Disponible sur Google Play' }
};

document.addEventListener('DOMContentLoaded', function () {
  var map = { ios: GROSSOMODO_STORE_URLS.appStore, android: GROSSOMODO_STORE_URLS.googlePlay };
  // Remplace chaque [data-grossomodo-store] par le badge officiel du store dès que l'URL est connue.
  Array.prototype.forEach.call(document.querySelectorAll('[data-grossomodo-store]'), function (el) {
    var store = el.getAttribute('data-grossomodo-store');
    var url = map[store];
    if (!url) return;
    var a = document.createElement('a');
    if (el.id) a.id = el.id;
    a.className = 'store-badge';
    a.href = url;
    a.rel = 'noreferrer noopener';
    var img = document.createElement('img');
    img.src = GROSSOMODO_STORE_BADGES[store].src;
    img.alt = GROSSOMODO_STORE_BADGES[store].alt;
    img.height = 40;
    a.appendChild(img);
    el.parentNode.replaceChild(a, el);
  });
});
