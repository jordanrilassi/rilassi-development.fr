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
  appStore: null,   // ex. 'https://apps.apple.com/app/idXXXXXXXXXX'
  googlePlay: null  // ex. 'https://play.google.com/store/apps/details?id=com.rilassi.development.darts'
};

document.addEventListener('DOMContentLoaded', function () {
  var map = { 'store-ios': DARTEE_STORE_URLS.appStore, 'store-android': DARTEE_STORE_URLS.googlePlay };
  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    var url = map[id];
    if (!el || !url) return;
    var a = document.createElement('a');
    a.id = id;
    a.className = 'store';
    a.href = url;
    a.rel = 'noreferrer noopener';
    a.textContent = el.querySelector('.store-name').textContent;
    el.parentNode.replaceChild(a, el);
  });
});
