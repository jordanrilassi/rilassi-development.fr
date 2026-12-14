/*
 * 404.html : GitHub Pages sert cette page pour toute adresse inconnue, dont /grossomodo/ami/<CODE>
 * (lien d'invitation entre amis). Quand l'app est installée, iOS et Android ouvrent le lien dans
 * l'app sans passer par ici. Sinon, on affiche la page de repli Grosso Modo : liens vers les stores
 * et code ami à taper dans l'app.
 *
 * Seul le chemin est lu ; le code est affiché dans la page et n'est envoyé nulle part.
 * Le fragment (#…) et les paramètres (?…) ne sont jamais lus.
 */
document.addEventListener('DOMContentLoaded', function () {
  var prefixe = '/grossomodo/ami/';
  var chemin = location.pathname;
  if (chemin.indexOf(prefixe) !== 0) return;

  // Feuille de style de Grosso Modo (couleur indigo), ajoutée seulement pour cette page.
  var css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/grossomodo/grossomodo.css?v=3';
  document.head.appendChild(css);

  document.getElementById('notfound').hidden = true;
  document.getElementById('grossomodo').hidden = false;
  document.title = 'Grosso Modo — Un ami vous invite';

  // Même règle que l'app (Invitations.code) : 8 caractères, sans I, O, 0 ni 1.
  var brut = chemin.slice(prefixe.length).split('/')[0].replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  if (/^[A-HJ-NP-Z2-9]{8}$/.test(brut)) {
    document.getElementById('code-ami').textContent = brut.slice(0, 4) + ' ' + brut.slice(4);
    document.getElementById('bloc-code').hidden = false;
  }
});
