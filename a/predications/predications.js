/* ============ Les prédications en résumé ============
   Une page qui s'ouvre par-dessus le site (adresse directe : …/#predications).
   Chaque carte mène à la vidéo YouTube ; la musique du site se tait au départ et reprend au retour. */
(function(){
  'use strict';
  // Pour ajouter une prédication : ajouter une ligne ici (et mettre à jour le nombre dans le bandeau d'index.html).
  var LISTE = [
    {yt: 'KMVSCqNRSWc', img: 'a/predications/KMVSCqNRSWc.jpg', jour: 'Jour 1 · Dim. 20 déc.', titre: "Le Tabernacle et l'adoration de Dieu", qui: 'Rév. Dr KOUASSI Thomas'},
    {yt: 'Jmeo0UAtBH4', img: 'a/predications/Jmeo0UAtBH4.jpg', jour: 'Jour 2 · Lun. 21 déc.', titre: 'Lavons-nous et entrons dans Sa présence', qui: 'Rév. Apôtre BROU François'},
    {yt: 'g4cNbxgd34s', img: 'a/predications/g4cNbxgd34s.jpg', jour: 'Jour 3 · Mar. 22 déc.', titre: "Le bois d'acacia", qui: "Pasteur Paul-Gérard N'GORAN"},
    {yt: 'HKJQbpaqbI8', img: 'a/predications/HKJQbpaqbI8.jpg', jour: 'Jour 4 · Mer. 23 déc.', titre: 'Tu es un tabernacle vivant', qui: 'Rév. Pasteur DJA Serges'},
    {yt: 'joklbFDuxhQ', img: 'a/predications/joklbFDuxhQ.jpg', jour: 'Jour 5 · Jeu. 24 déc.', titre: "L'intimité dans le tabernacle", qui: 'Pasteur YAPI Jean-Marie'},
    {yt: 'x1IxITJQgF0', img: 'a/predications/x1IxITJQgF0.jpg', jour: 'Jour 6 · Ven. 25 déc.', titre: "La loi du sacré et des choses consacrées", qui: 'Évangéliste Daly GUIGLAI'},
    {yt: 'Iw0w6C50xMA', img: 'a/predications/Iw0w6C50xMA.jpg', jour: 'Jour 7 · Sam. 26 déc. · Clôture', titre: "Vous êtes le temple du Saint-Esprit", qui: 'Rév. Apôtre BROU François'}
  ];
  var FL = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var pr = null, ouverte = false, avant = null, aReprendre = false;

  function construire(){
    if(pr) return;
    pr = document.createElement('div'); pr.id = 'pr'; pr.hidden = true;
    pr.setAttribute('role', 'dialog'); pr.setAttribute('aria-modal', 'true'); pr.setAttribute('aria-label', 'Le résumé de toutes les prédications');
    pr.innerHTML =
      '<div class="po-barre"><button class="po-retour" type="button" data-pr-retour>' + FL + '<span>Retour au site</span></button></div>' +
      '<div class="pr-tete"><span class="pr-sur">Adorons Sa Majesté · 13<sup>e</sup> édition</span>' +
        '<h2>Le résumé de toutes les prédications</h2><p>Touchez une prédication pour la suivre sur YouTube.</p></div>' +
      '<div class="pr-liste">' + LISTE.map(function(p, i){
        return '<a class="pr-carte" style="--i:' + i + '" href="https://youtu.be/' + p.yt + '" target="_blank" rel="noopener">' +
          '<img src="' + p.img + '" alt="" width="1280" height="720"><span class="pr-txt"><small>' + p.jour + '</small><b>' + p.titre + '</b><em>' + p.qui + '</em>' +
          '<span class="pr-yt">▶ Suivre sur YouTube</span></span></a>';
      }).join('') + '</div>' +
      '<div class="pr-pied"><button class="btn dore" type="button" data-pr-retour>' + FL + ' Retour au site</button></div>';
    document.body.appendChild(pr);
    pr.addEventListener('click', function(e){
      if(e.target.closest('[data-pr-retour]')) retour();
      else if(e.target.closest('.pr-carte')) taire();
    });
  }

  // ----- Ouvrir / fermer (le bouton « retour » du téléphone fonctionne aussi) -----
  function ouvrir(depuisHist){
    construire(); if(ouverte) return; ouverte = true;
    avant = document.activeElement;
    if(!depuisHist){ try{ history.pushState({pr: 1}, '', '#predications'); }catch(e){} }
    pr.hidden = false; pr.scrollTop = 0; document.documentElement.style.overflow = 'hidden';
    pr.querySelector('.po-retour').focus({preventScroll: true});
  }
  function fermer(){
    if(!ouverte) return; ouverte = false;
    pr.hidden = true; document.documentElement.style.overflow = '';
    if(avant && avant.focus) avant.focus({preventScroll: true});
  }
  function retour(){ if(history.state && history.state.pr) history.back(); else fermer(); }
  window.addEventListener('popstate', function(e){
    var s = e.state || {};
    if(ouverte && !s.pr) fermer(); else if(!ouverte && s.pr) ouvrir(true);
  });
  document.addEventListener('keydown', function(e){ if(ouverte && e.key === 'Escape') retour(); });
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('[data-pr]');
    if(a){ e.preventDefault(); ouvrir(false); }
  }, true);

  // ----- La musique du site : coupée en partant sur YouTube, relancée au retour -----
  function son(){ return document.getElementById('son'); }
  function taire(){ var s = son(); if(s && s.classList.contains('joue')){ s.click(); aReprendre = true; } }
  document.addEventListener('visibilitychange', function(){
    if(document.hidden || !aReprendre) return;
    aReprendre = false; var s = son(); if(s && !s.classList.contains('joue')) s.click();
  });

  if(location.hash === '#predications'){
    try{ history.replaceState(null, '', location.pathname + location.search); history.pushState({pr: 1}, '', '#predications'); }catch(e){}
    ouvrir(true);
  }
})();
