/*
 * Dartee — pages de repli des liens universels (/dartee/m, /dartee/claim/<jeton>).
 *
 * Confidentialité : le fragment (#…) contient des données de match (prénoms, lancers).
 * Ce script ne le décode pas, ne l'affiche pas, ne le stocke pas et ne l'envoie nulle part :
 * il est seulement recopié tel quel dans le lien dartee://.
 * Aucune requête réseau n'est faite par ce script (bloquée de toute façon par la CSP de la page).
 */
(function () {
  'use strict';

  // ── URL des fiches store : remplacer null par l'URL quand les fiches seront publiées ──
  var STORE_URLS = {
    appStore: null,   // ex. 'https://apps.apple.com/app/idXXXXXXXXXX'
    googlePlay: null  // ex. 'https://play.google.com/store/apps/details?id=com.rilassi.development.darts'
  };

  var APP_SCHEME = 'dartee://';

  var I18N = {
    fr: {
      title: "Ce lien s'ouvre dans l'app Dartee",
      m_desc: "Un match de fléchettes a été partagé avec vous. Ouvrez-le dans Dartee pour le récupérer sur votre téléphone.",
      claim_desc: "Ce lien permet de lier votre joueur à votre compte Dartee. Ouvrez-le dans l'app pour finaliser la liaison.",
      invalid: "Ce lien semble incomplet. Demandez à la personne qui vous l'a envoyé de le partager à nouveau.",
      open: "Ouvrir dans Dartee",
      hint: "Rien ne se passe ? Installez d'abord Dartee, puis rouvrez ce lien.",
      get: "Pas encore l'app ?",
      soon: "Bientôt disponible",
      nf_title: "Page introuvable",
      nf_desc: "La page demandée n'existe pas ou a été déplacée.",
      home: "Retour à l'accueil",
      legal: "Mentions légales"
    },
    en: {
      title: "This link opens in the Dartee app",
      m_desc: "A darts match has been shared with you. Open it in Dartee to get it on your phone.",
      claim_desc: "This link lets you link your player to your Dartee account. Open it in the app to complete the link.",
      invalid: "This link looks incomplete. Ask the person who sent it to share it again.",
      open: "Open in Dartee",
      hint: "Nothing happening? Install Dartee first, then open this link again.",
      get: "Don't have the app yet?",
      soon: "Coming soon",
      nf_title: "Page not found",
      nf_desc: "The page you requested doesn't exist or has moved.",
      home: "Back to home",
      legal: "Legal notice"
    },
    es: {
      title: "Este enlace se abre en la app Dartee",
      m_desc: "Alguien ha compartido contigo una partida de dardos. Ábrela en Dartee para guardarla en tu teléfono.",
      claim_desc: "Este enlace sirve para vincular tu jugador a tu cuenta de Dartee. Ábrelo en la app para completar la vinculación.",
      invalid: "Este enlace parece incompleto. Pide a quien te lo envió que lo comparta de nuevo.",
      open: "Abrir en Dartee",
      hint: "¿No pasa nada? Instala primero Dartee y vuelve a abrir este enlace.",
      get: "¿Aún no tienes la app?",
      soon: "Próximamente",
      nf_title: "Página no encontrada",
      nf_desc: "La página solicitada no existe o se ha movido.",
      home: "Volver al inicio",
      legal: "Aviso legal"
    },
    de: {
      title: "Dieser Link wird in der Dartee-App geöffnet",
      m_desc: "Jemand hat ein Dartspiel mit dir geteilt. Öffne es in Dartee, um es auf dein Handy zu holen.",
      claim_desc: "Mit diesem Link verknüpfst du deinen Spieler mit deinem Dartee-Konto. Öffne ihn in der App, um die Verknüpfung abzuschließen.",
      invalid: "Dieser Link scheint unvollständig zu sein. Bitte die Person, die ihn geschickt hat, ihn erneut zu teilen.",
      open: "In Dartee öffnen",
      hint: "Passiert nichts? Installiere zuerst Dartee und öffne diesen Link dann erneut.",
      get: "Noch keine App?",
      soon: "Bald verfügbar",
      nf_title: "Seite nicht gefunden",
      nf_desc: "Die angeforderte Seite existiert nicht oder wurde verschoben.",
      home: "Zur Startseite",
      legal: "Impressum"
    },
    nl: {
      title: "Deze link opent in de Dartee-app",
      m_desc: "Er is een dartwedstrijd met je gedeeld. Open hem in Dartee om hem op je telefoon te zetten.",
      claim_desc: "Met deze link koppel je je speler aan je Dartee-account. Open hem in de app om het koppelen af te ronden.",
      invalid: "Deze link lijkt onvolledig. Vraag degene die hem stuurde om hem opnieuw te delen.",
      open: "Openen in Dartee",
      hint: "Gebeurt er niets? Installeer eerst Dartee en open deze link daarna opnieuw.",
      get: "Heb je de app nog niet?",
      soon: "Binnenkort beschikbaar",
      nf_title: "Pagina niet gevonden",
      nf_desc: "De opgevraagde pagina bestaat niet of is verplaatst.",
      home: "Terug naar de homepage",
      legal: "Juridische informatie"
    }
  };

  function pickLang() {
    var prefs = (navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || ''];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i] || '').toLowerCase().split('-')[0];
      if (I18N[code]) return code;
    }
    return 'fr';
  }

  // Jeton de liaison : caractères « non réservés » d'URL uniquement (base64url, UUID…).
  var CLAIM_RE = /^\/dartee\/claim\/([A-Za-z0-9._~-]{1,512})\/?$/;
  var MATCH_RE = /^\/dartee\/m(?:\.html)?(?:\/.*)?$/;

  function resolve() {
    var path = location.pathname;
    if (MATCH_RE.test(path)) {
      var hash = location.hash; // recopié tel quel, jamais décodé ni affiché
      return { view: 'm', href: hash.length > 1 ? APP_SCHEME + 'm' + hash : null };
    }
    if (path.indexOf('/dartee/claim/') === 0) {
      var m = CLAIM_RE.exec(path);
      return { view: 'claim', href: m ? APP_SCHEME + 'claim/' + m[1] : null };
    }
    return { view: 'notfound', href: null };
  }

  function render() {
    var lang = pickLang();
    var t = I18N[lang];
    var route = resolve();
    var root = document.documentElement;

    root.lang = lang;
    root.setAttribute('data-view', route.view);
    root.setAttribute('data-valid', route.href ? 'yes' : 'no');
    document.title = route.view === 'notfound' ? t.nf_title + ' — Rilassi Development' : t.title + ' — Dartee';

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (t[key]) nodes[i].textContent = t[key];
    }

    var open = document.getElementById('open');
    if (open) {
      if (route.href) {
        open.setAttribute('href', route.href);
        open.hidden = false;
      } else {
        open.removeAttribute('href');
        open.hidden = true;
      }
    }

    renderStore('store-ios', 'App Store', STORE_URLS.appStore, t);
    renderStore('store-android', 'Google Play', STORE_URLS.googlePlay, t);
  }

  function renderStore(id, name, url, t) {
    var el = document.getElementById(id);
    if (!el) return;
    var node;
    if (url) {
      node = document.createElement('a');
      node.href = url;
      node.rel = 'noreferrer noopener';
      node.className = 'btn store';
      node.textContent = name;
    } else {
      node = document.createElement('span');
      node.className = 'btn store soon';
      node.setAttribute('aria-disabled', 'true');
      var label = document.createElement('span');
      label.textContent = name;
      var soon = document.createElement('small');
      soon.textContent = t.soon;
      node.appendChild(label);
      node.appendChild(soon);
    }
    node.id = id;
    el.parentNode.replaceChild(node, el);
  }

  render();
  window.addEventListener('hashchange', render);
})();
