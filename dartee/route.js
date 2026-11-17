/*
 * 404.html : GitHub Pages sert cette page pour toute adresse inconnue, dont /dartee/claim/<jeton>.
 * Sous /dartee/, on affiche la page de secours Dartee au lieu du message « Page introuvable ».
 * Seul le chemin est consulté ; le fragment (#…) n'est jamais lu.
 */
document.addEventListener('DOMContentLoaded', function () {
  if (location.pathname.indexOf('/dartee/') !== 0) return;
  document.getElementById('notfound').hidden = true;
  document.getElementById('dartee').hidden = false;
  document.title = "Dartee — Ce lien s'ouvre dans l'app";
});
