var PO_R=[1.5,1.5,0.667,1.5,1.5,1.5,0.667,0.667,1.5,1.5,0.667,1.5,1.5,1.5,0.667,0.667,1.5,1.5,0.667,1.5,1.5,0.667,1.5,1.5,1.5,0.667,0.667,0.667,0.667,1.5,0.667,1.5,1.5,0.667,1.5,1.5,0.667,0.667,0.667,0.667,1.5,1.5,0.667,0.667,1.5,0.667,1.356,0.667,1.5,1.5,1.5,0.667,0.667,0.667,0.667,0.667,0.667,0.667,0.667,0.667,0.667,1.5,1.5,1.5,1.5,1.5,1.5,1.5,0.667,1.5,1.5,0.667,0.667,0.667,1.5,1.5,0.667,0.667,0.667,0.667,1.5,0.667,0.667,0.667,1.5,1.5,0.667,0.667,0.667,0.667,1.5,0.667,0.667,1.5,0.667,0.667,1.5,0.667,0.667,1.5,1.5,0.667,0.667,0.667,1.5,1.5,1.5,1.5,1.5,0.667,1.5,1.5,0.667,1.5,1.5,1.5,1.5,1.5,1.5,1.5,0.667,0.667,0.667,0.667,1.5,1.5,1.5,0.667,0.667,0.667,0.667,0.667,1.5,0.667,0.667,0.667,1.5,1.5,1.5,1.5,0.667,0.667,1.5,1.5,1.5,1.5,0.667,0.667,0.667,1.5,1.5,0.667,0.667,0.667,0.667,1.5,1.5,1.5,1.5,1.5,1.5,0.667,0.667,0.667,1.5,1.5,1.5,1.5,0.667,0.667,0.667,1.5,0.667,0.667,0.667,0.667,0.667,0.667,0.678,1.5,1.5,1.5,0.667,0.653,0.667,0.76,1.422,0.667,0.667,0.667,0.667,0.667,0.667,0.667,1.5,1.5,0.658,0.667,0.667,0.667,0.667,0.667,0.667,1.5,1.5,1.5,1.5,1.5,0.667,0.667,0.667,0.667,0.667,0.667,0.667,1.5,1.5,0.667,0.667,0.667,0.667,0.667,0.667,0.667,0.667,0.667,0.667,0.667,1.5,0.667,1.5,1.5,1.5,1.5,0.667,1.5,1.5,1.5,1.5,1.5,1.5,0.667,0.667,0.667,0.667,1.5,0.667,0.667,0.667,1.5,0.667,0.667,0.667,0.667,1.5,1.5,0.667,0.667,0.667,0.667,1.5,1.5,1.378,1.5,0.605,0.667,0.667,0.667,0.667,0.667,0.667,0.667,0.667,0.667,1.5,1.5,1.5,0.665,0.667,0.667,0.667,1.5,0.667,0.667,0.68,1.5,0.667,0.667,1.5,1.5,1.5,1.5,1.5,0.667,0.667,1.5,1.5,1.5,1.5,0.667,0.667,0.667,1.5,0.667,0.667,0.667,0.667,0.667,0.667,0.696,1.5,0.667,0.667,0.667,0.667,1.5,0.667,0.667,0.667,0.667,1.5,0.667,0.667,1.5,1.5,0.667,0.667,0.667,1.5,0.667,0.667,0.954,0.667,1.5,1.5,1.5,1.5,1.5];

/* ============ Photos de l'ouverture (ASM13, dimanche 20 décembre 2026) ============
   Une galerie plein écran qui s'ouvre PAR-DESSUS le site : pas de nouvel onglet,
   la musique du site continue donc sa boucle pendant qu'on regarde les photos. */
(function(){
  'use strict';
  var N = PO_R.length, NOFF = 20, DOS = 'a/photos-ouverture/';
  var reduit = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function trois(n){ return ('00' + n).slice(-3); }
  function mini(i){ return DOS + 'm/asm13-ouverture-' + trois(i + 1) + '.jpg'; }
  function hd(i){ return DOS + 'hd/asm13-ouverture-' + trois(i + 1) + '.jpg'; }
  function nomDl(i){ return 'ASM13_Ouverture_' + trois(i + 1) + '_FullHD.jpg'; }
  function el(tag, cls, html){ var e = document.createElement(tag); if(cls) e.className = cls; if(html != null) e.innerHTML = html; return e; }
  var ICO = {
    retour:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    suiv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    partage:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 7l4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>',
    x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    haut:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15l7-7 7 7"/></svg>'
  };

  // ----- Le bandeau en haut du site : trois photos qui changent doucement -----
  var pile = document.querySelector('.po-pile');
  if(pile){
    var imgsPile = pile.querySelectorAll('img'), k = 0;
    var tirage = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,25,40,60,90,120,150,200,260,300,330];
    imgsPile.forEach(function(im, j){ im.src = mini(tirage[j]); });
    if(!reduit) setInterval(function(){
      if(document.hidden) return;
      var im = imgsPile[k % 3]; k++;
      im.style.opacity = 0;
      setTimeout(function(){ im.src = mini(tirage[Math.floor(Math.random() * tirage.length)]); im.onload = function(){ im.style.opacity = 1; }; }, 600);
    }, 2600);
  }

  // ----- Construction de la galerie, au premier clic seulement -----
  var po = null, defile, mur1, mur2, cine, figures = [], tuiles = [], vu, toastT;
  function construire(){
    if(po) return;
    po = el('div'); po.id = 'po'; po.hidden = true;
    po.setAttribute('role', 'dialog'); po.setAttribute('aria-modal', 'true'); po.setAttribute('aria-label', "Les photos de l'ouverture");
    var titre = "Les photos de l'ouverture", h2 = '', ix = 0;
    titre.split(' ').forEach(function(mot, m){
      h2 += (m ? ' ' : '') + '<span style="display:inline-block;white-space:nowrap;opacity:1;transform:none">';
      for(var c = 0; c < mot.length; c++){ h2 += '<span style="--i:' + (ix++) + '">' + mot.charAt(c) + '</span>'; }
      h2 += '</span>';
    });
    po.innerHTML =
      '<div class="po-lumiere"></div><canvas id="po-fond" aria-hidden="true"></canvas>' +
      '<div id="po-defile">' +
        '<div class="po-barre"><button class="po-retour" type="button" data-po-retour>' + ICO.retour + 'Retour au site</button>' +
        '<div class="po-barre-titre">Photos de l\'ouverture</div>' +
        '<button class="po-rond po-musique" type="button" aria-label="Musique du site"><span class="barres"><i></i><i></i><i></i><i></i></span></button></div>' +
        '<div class="po-tete">' +
          '<span class="po-sur po-apparait" style="--d:.9s">Adorons Sa Majesté · 13<sup>e</sup> édition</span>' +
          '<h2>' + h2 + '</h2>' +
          '<span class="po-script po-apparait" style="--d:1.9s">Dimanche 20 décembre 2026 · « Le Tabernacle de l\'Éternel »</span>' +
          '<div class="po-chiffres po-apparait" style="--d:2.1s"><span><b id="po-compte">0</b> photos</span><span><b>Full HD</b> 1920 px</span><span><b>Gratuit</b> à télécharger</span></div>' +
          '<div class="po-actions po-apparait" style="--d:2.3s"><button class="btn dore" type="button" id="po-lancer">▶ Lancer le diaporama</button><button class="btn ligne" type="button" id="po-aller">Voir toutes les photos ↓</button></div>' +
        '</div>' +
        '<div class="po-cine" id="po-cine" role="button" tabindex="0" aria-label="Agrandir la photo"><div class="po-cine-barre" id="po-cine-barre"></div>' +
          '<div class="po-cine-leg"><div><b>Les officiels</b><small>Touchez pour agrandir et télécharger</small></div><div class="po-points" id="po-points"></div></div></div>' +
        '<section class="po-rub"><div class="po-rub-tete"><h3>Les officiels</h3><i class="po-trait"></i><span>' + NOFF + ' photos</span></div><div class="po-mur" id="po-mur1"></div></section>' +
        '<section class="po-rub" id="po-rub2"><div class="po-rub-tete"><h3>Toute la cérémonie</h3><i class="po-trait"></i><span>' + (N - NOFF) + ' photos</span></div><div class="po-mur" id="po-mur2"></div></section>' +
        '<div class="po-pied"><button class="btn dore" type="button" data-po-retour>' + ICO.retour.replace('<svg', '<svg width="18" height="18"') + ' Retour au site</button>' +
        '<br>Église MICASE · Adorons Sa Majesté 13<sup>e</sup> édition<br>Touchez une photo pour l\'agrandir, puis « Télécharger » pour l\'avoir en Full HD.</div>' +
      '</div>' +
      '<div class="po-voile" aria-hidden="true"><i></i><i></i></div>';
    document.body.appendChild(po);
    defile = po.querySelector('#po-defile'); mur1 = po.querySelector('#po-mur1'); mur2 = po.querySelector('#po-mur2'); cine = po.querySelector('#po-cine');

    // Le carrousel des officiels
    var pts = po.querySelector('#po-points');
    for(var i = 0; i < NOFF; i++){
      var f = el('figure'); f.innerHTML = '<div class="po-flou"></div><img alt="Les officiels, photo ' + (i + 1) + '" decoding="async">';
      cine.insertBefore(f, cine.querySelector('.po-cine-leg')); figures.push(f); pts.appendChild(el('i'));
    }
    cine.addEventListener('click', function(){ ouvrirVue(cineI); });
    cine.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); ouvrirVue(cineI); } });

    // Les tuiles (créées une fois, replacées à chaque mise en page)
    for(var t = 0; t < N; t++) tuiles.push(tuile(t));
    vu = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('vu'); vu.unobserve(e.target); } });
    }, {root: defile, rootMargin: '0px 0px -6% 0px', threshold: .08}) : null;

    po.querySelectorAll('[data-po-retour]').forEach(function(b){ b.addEventListener('click', retour); });
    po.querySelector('#po-lancer').addEventListener('click', function(){ ouvrirVue(0, true); });
    po.querySelector('#po-aller').addEventListener('click', function(){ defile.scrollTo({top: po.querySelector('.po-rub').offsetTop - 70, behavior: reduit ? 'auto' : 'smooth'}); });
    defile.addEventListener('scroll', function(){ po.classList.toggle('defile', defile.scrollTop > 120); }, {passive: true});
    musiqueBouton();
    var rt; window.addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(function(){ if(!po.hidden) disposer(); }, 150); });
  }

  function tuile(i){
    var d = el('div', 'po-t'); d.tabIndex = 0; d.setAttribute('role', 'button'); d.setAttribute('aria-label', 'Agrandir la photo ' + (i + 1));
    d.innerHTML = '<img alt="Photo ' + (i + 1) + ' de la cérémonie d\'ouverture" loading="lazy" decoding="async" src="' + mini(i) + '">' +
      '<span class="po-reflet"></span><span class="po-n">n° ' + (i + 1) + '</span>' +
      '<a class="po-dl" href="' + hd(i) + '" download="' + nomDl(i) + '" aria-label="Télécharger la photo ' + (i + 1) + ' en Full HD">' + ICO.dl + '</a>';
    d.addEventListener('click', function(e){ if(e.target.closest('.po-dl')){ toast('⬇ Photo n° ' + (i + 1) + ' : téléchargement Full HD'); return; } ouvrirVue(i); });
    d.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); ouvrirVue(i); } });
    return d;
  }

  // Mise en page « justifiée » : des rangées pleines, chaque photo garde ses proportions
  function disposer(){ remplir(mur1, 0, NOFF); remplir(mur2, NOFF, N); }
  function remplir(mur, a, b){
    var W = mur.clientWidth || defile.clientWidth - 16, gap = 6, h = W < 520 ? 140 : W < 900 ? 200 : 250;
    mur.textContent = '';
    var rang = [], somme = 0;
    function poser(H){
      var ligne = el('div', 'po-ligne'), reste = W - gap * (rang.length - 1);
      rang.forEach(function(i, k){
        var w = k === rang.length - 1 && H < h * 1.2 ? reste : Math.floor(PO_R[i] * H);
        reste -= w; var t = tuiles[i];
        t.style.width = w + 'px'; t.style.height = Math.round(H) + 'px'; t.style.setProperty('--dl', (k * .09).toFixed(2) + 's');
        ligne.appendChild(t); if(vu && !t.classList.contains('vu')) vu.observe(t); else t.classList.add('vu');
      });
      mur.appendChild(ligne); rang = []; somme = 0;
    }
    for(var i = a; i < b; i++){
      rang.push(i); somme += PO_R[i];
      if(somme * h + gap * (rang.length - 1) >= W) poser((W - gap * (rang.length - 1)) / somme);
    }
    if(rang.length){ var H = Math.min(h, (W - gap * (rang.length - 1)) / somme); if(H >= h){ poser(h); var dern = mur.lastChild.lastChild; dern.style.width = Math.floor(PO_R[b - 1] * h) + 'px'; } else poser(H); }
  }

  // ----- Le carrousel « cinéma » -----
  var cineI = 0, cineT = null;
  function charger(f, i){
    if(f.dataset.i == i) return; f.dataset.i = i;
    var im = f.querySelector('img'); im.src = mini(i); f.querySelector('.po-flou').style.backgroundImage = 'url(' + mini(i) + ')';
    var g = new Image(); g.onload = function(){ if(f.dataset.i == i) im.src = g.src; }; g.src = hd(i);
  }
  function cineMontrer(i){
    cineI = (i + NOFF) % NOFF;
    charger(figures[cineI], cineI); charger(figures[(cineI + 1) % NOFF], (cineI + 1) % NOFF);
    figures.forEach(function(f, j){ f.classList.toggle('on', j === cineI); });
    po.querySelectorAll('#po-points i').forEach(function(p, j){ p.classList.toggle('on', j === cineI); });
    var b = po.querySelector('#po-cine-barre'); b.classList.remove('va'); void b.offsetWidth; if(!reduit) b.classList.add('va');
  }
  function cineDemarrer(){ cineStop(); cineMontrer(cineI); cineT = setInterval(function(){ if(!document.hidden && !vueOuverte) cineMontrer(cineI + 1); }, 5500); }
  function cineStop(){ clearInterval(cineT); cineT = null; }

  // ----- Poussière d'or qui flotte derrière les photos -----
  var fondOn = false;
  function fond(){
    var c = po.querySelector('#po-fond'), x = c.getContext('2d'), P = [], W, H, dpr = Math.min(2, window.devicePixelRatio || 1);
    function taille(){ W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr; }
    taille(); window.addEventListener('resize', taille);
    for(var i = 0; i < 70; i++) P.push({x: Math.random(), y: Math.random(), r: (Math.random() * 1.8 + .5) * dpr, v: Math.random() * .00045 + .00012, d: Math.random() * 6.28, a: Math.random() * .5 + .2});
    (function boucle(t){
      if(!fondOn) return;
      x.clearRect(0, 0, W, H);
      if(!vueOuverte){
        for(var i = 0; i < P.length; i++){
          var p = P[i]; p.y -= p.v; if(p.y < -.02){ p.y = 1.02; p.x = Math.random(); }
          var px = (p.x + Math.sin(t / 1900 + p.d) * .015) * W, py = p.y * H, al = p.a * (.55 + .45 * Math.sin(t / 500 + p.d));
          x.beginPath(); x.arc(px, py, p.r, 0, 6.283); x.fillStyle = 'rgba(248,214,130,' + al.toFixed(3) + ')'; x.fill();
        }
      }
      requestAnimationFrame(boucle);
    })(0);
  }

  // ----- Ouvrir / fermer la galerie (le bouton « retour » du téléphone fonctionne aussi) -----
  var ouverte = false;
  function ouvrir(depuisHist){
    construire(); if(ouverte) return; ouverte = true;
    po.hidden = false; po.classList.remove('ouvert');
    document.documentElement.style.overflow = 'hidden';
    if(!depuisHist){ try{ history.pushState({po: 1}, '', '#photos-ouverture'); }catch(e){} }
    disposer(); defile.scrollTop = 0;
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ po.classList.add('ouvert'); }); });
    cineMontrer(0); setTimeout(cineDemarrer, reduit ? 0 : 1200);
    if(!reduit){ fondOn = true; if(!po.dataset.fond){ po.dataset.fond = 1; fond(); } }
    // Le compteur de photos qui défile
    var n = po.querySelector('#po-compte'), t0 = performance.now() + (reduit ? 0 : 2100);
    (function compte(t){ var p = Math.max(0, Math.min(1, (t - t0) / 1400)); n.textContent = Math.round(N * (1 - Math.pow(1 - p, 3))); if(p < 1 && ouverte) requestAnimationFrame(compte); })(performance.now());
    setTimeout(function(){ var b = po.querySelector('.po-retour'); if(b) b.focus({preventScroll: true}); }, 400);
  }
  function fermer(){
    if(!ouverte) return; ouverte = false;
    if(vueOuverte) fermerVue(true);
    po.hidden = true; po.classList.remove('ouvert', 'defile'); fondOn = false; cineStop();
    document.documentElement.style.overflow = '';
  }
  function retour(){ if(history.state && history.state.po){ history.back(); } else fermer(); }
  window.addEventListener('popstate', function(e){
    var s = e.state || {};
    if(vueOuverte && !s.vue) fermerVue(true);
    if(ouverte && !s.po) fermer();
    else if(!ouverte && s.po) ouvrir(true);
  });
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('[data-po]');
    if(!a) return; e.preventDefault(); ouvrir(false);
  }, true);
  // Lien direct vers la galerie (…/#photos-ouverture)
  if(location.hash === '#photos-ouverture'){
    try{ history.replaceState(null, '', location.pathname + location.search); history.pushState({po: 1}, '', '#photos-ouverture'); }catch(e){}
    var essai = function(){ ouvrir(true); };
    if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', essai); else essai();
  }

  // ----- La musique : on la laisse tourner, et on peut la couper/relancer d'ici -----
  function musiqueBouton(){
    var b = po.querySelector('.po-musique'), s = document.getElementById('son');
    function maj(){ var on = s && s.classList.contains('joue'); b.classList.toggle('joue', !!on); b.setAttribute('aria-label', on ? 'Couper la musique' : 'Activer la musique'); b.title = b.getAttribute('aria-label'); }
    b.addEventListener('click', function(){ if(s) s.click(); setTimeout(maj, 80); });
    if(s && 'MutationObserver' in window) new MutationObserver(maj).observe(s, {attributes: true, attributeFilter: ['class', 'aria-pressed']});
    maj();
  }

  // ----- La visionneuse plein écran -----
  var vue = null, scene, imgCour = null, cour = 0, vueOuverte = false, diapoT = null, calmeT = null;
  function construireVue(){
    if(vue) return;
    vue = el('div'); vue.id = 'po-vue'; vue.hidden = true; vue.setAttribute('role', 'dialog'); vue.setAttribute('aria-modal', 'true'); vue.setAttribute('aria-label', 'Photo agrandie');
    var partage = navigator.share ? '<button class="btn ligne" type="button" id="po-v-partage">' + ICO.partage + ' Partager</button>' : '';
    vue.innerHTML =
      '<div class="po-v-haut"><button class="po-retour" type="button" id="po-v-x">' + ICO.retour + 'Retour aux photos</button>' +
        '<div class="po-v-compte"><b id="po-v-n">1</b> / ' + N + '</div><button class="po-rond" type="button" id="po-v-ferme" aria-label="Fermer">' + ICO.x + '</button></div>' +
      '<div class="po-scene" id="po-scene"><div class="po-diapo-barre"><i id="po-diapo-barre"></i></div>' +
        '<button class="po-fl g" type="button" aria-label="Photo précédente">' + ICO.retour + '</button><button class="po-fl d" type="button" aria-label="Photo suivante">' + ICO.suiv + '</button></div>' +
      '<div class="po-v-bas"><div class="po-v-actions">' +
        '<a class="btn dore" id="po-v-dl" href="#" download>' + ICO.dl + ' Télécharger en Full HD</a>' + partage +
        '<button class="btn ligne" type="button" id="po-v-diapo">▶ Diaporama</button></div>' +
        '<div class="po-bande" id="po-bande"></div></div>';
    document.body.appendChild(vue);
    scene = vue.querySelector('#po-scene');
    var bande = vue.querySelector('#po-bande'), html = '';
    for(var i = 0; i < N; i++) html += '<button type="button" data-i="' + i + '" aria-label="Photo ' + (i + 1) + '"><img loading="lazy" decoding="async" alt="" src="' + mini(i) + '"></button>';
    bande.innerHTML = html;
    bande.addEventListener('click', function(e){ var b = e.target.closest('button'); if(b){ diapoStop(); montrer(+b.dataset.i, +b.dataset.i > cour ? 1 : -1); } });
    vue.querySelector('#po-v-x').addEventListener('click', retourVue);
    vue.querySelector('#po-v-ferme').addEventListener('click', retourVue);
    vue.querySelector('.po-fl.g').addEventListener('click', function(e){ e.stopPropagation(); diapoStop(); montrer(cour - 1, -1); });
    vue.querySelector('.po-fl.d').addEventListener('click', function(e){ e.stopPropagation(); diapoStop(); montrer(cour + 1, 1); });
    vue.querySelector('#po-v-diapo').addEventListener('click', function(){ diapoT ? diapoStop() : diapoGo(); });
    vue.querySelector('#po-v-dl').addEventListener('click', function(){ toast('⬇ Photo n° ' + (cour + 1) + ' : téléchargement Full HD'); });
    var pb = vue.querySelector('#po-v-partage');
    if(pb) pb.addEventListener('click', partager);
    // Glisser du doigt pour changer de photo ; toucher pour cacher/montrer les boutons
    var x0 = null, y0 = 0, dx = 0, t0 = 0;
    scene.addEventListener('pointerdown', function(e){ if(e.target.closest('.po-fl')) return; x0 = e.clientX; y0 = e.clientY; dx = 0; t0 = Date.now(); try{ scene.setPointerCapture(e.pointerId); }catch(x){} });
    scene.addEventListener('pointermove', function(e){ if(x0 == null || !imgCour) return; dx = e.clientX - x0; imgCour.style.transform = 'translate(calc(-50% + ' + dx + 'px),-50%) rotate(' + (dx / 60) + 'deg)'; });
    function lacher(e){
      if(x0 == null) return; var dy = e.clientY - y0; x0 = null;
      if(Math.abs(dx) > 60){ diapoStop(); montrer(cour + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1, dx); return; }
      if(imgCour){ imgCour.style.transition = 'transform .3s'; imgCour.style.transform = ''; var ic = imgCour; setTimeout(function(){ ic.style.transition = ''; }, 320); }
      if(Math.abs(dx) < 8 && Math.abs(dy) < 8 && Date.now() - t0 < 400) vue.classList.toggle('calme');
      else if(dy > 120 && Math.abs(dx) < 50) retourVue();
    }
    scene.addEventListener('pointerup', lacher); scene.addEventListener('pointercancel', lacher);
    document.addEventListener('keydown', function(e){
      if(!vueOuverte) { if(ouverte && e.key === 'Escape') retour(); return; }
      if(e.key === 'ArrowRight'){ diapoStop(); montrer(cour + 1, 1); }
      else if(e.key === 'ArrowLeft'){ diapoStop(); montrer(cour - 1, -1); }
      else if(e.key === 'Escape') retourVue();
    });
  }
  function ouvrirVue(i, diapo){
    construireVue(); vueOuverte = true; vue.hidden = false; vue.classList.remove('calme'); vue.classList.add('entre');
    try{ history.pushState({po: 1, vue: 1}, '', '#photos-ouverture'); }catch(e){}
    imgCour = null; scene.querySelectorAll('img.po-im').forEach(function(m){ m.remove(); });
    montrer(i, 0);
    if(diapo) diapoGo();
  }
  function fermerVue(){ if(!vueOuverte) return; vueOuverte = false; diapoStop(); vue.hidden = true; var t = tuiles[cour]; if(t && t.offsetParent){ t.scrollIntoView({block: 'center'}); } }
  function retourVue(){ if(history.state && history.state.vue) history.back(); else fermerVue(); }

  function montrer(i, dir, depuis){
    cour = (i + N) % N;
    var im = new Image(); im.className = 'po-im flou'; im.alt = 'Photo ' + (cour + 1) + ' de la cérémonie d\'ouverture'; im.draggable = false;
    im.src = mini(cour);
    var g = new Image(), c = cour; g.onload = function(){ if(cour === c){ im.src = g.src; im.classList.remove('flou'); } }; g.src = hd(cour);
    scene.appendChild(im);
    var ancien = imgCour; imgCour = im;
    var dist = Math.min(innerWidth * .6, 420);
    if(ancien){
      var tx = depuis || 0;
      var a = ancien.animate([{transform: 'translate(calc(-50% + ' + tx + 'px),-50%)', opacity: 1}, {transform: 'translate(calc(-50% + ' + (-dir * dist) + 'px),-50%) scale(.85) rotate(' + (-dir * 6) + 'deg)', opacity: 0}], {duration: reduit ? 1 : 520, easing: 'cubic-bezier(.4,0,.2,1)'});
      a.onfinish = function(){ ancien.remove(); };
    }
    if(!reduit) im.animate(dir ? [{transform: 'translate(calc(-50% + ' + (dir * dist) + 'px),-50%) scale(.9) rotate(' + (dir * 6) + 'deg)', opacity: 0}, {transform: 'translate(-50%,-50%)', opacity: 1}]
                              : [{transform: 'translate(-50%,-50%) scale(.6)', opacity: 0}, {transform: 'translate(-50%,-50%)', opacity: 1}], {duration: dir ? 560 : 420, easing: 'cubic-bezier(.2,.9,.25,1.1)'});
    if(diapoT && !reduit) im.classList.add('diapo');
    vue.querySelector('#po-v-n').textContent = cour + 1;
    var dl = vue.querySelector('#po-v-dl'); dl.href = hd(cour); dl.setAttribute('download', nomDl(cour));
    var bande = vue.querySelector('#po-bande');
    bande.querySelectorAll('button.on').forEach(function(b){ b.classList.remove('on'); });
    var b = bande.children[cour]; b.classList.add('on');
    bande.scrollTo({left: b.offsetLeft - bande.clientWidth / 2 + b.offsetWidth / 2, behavior: reduit ? 'auto' : 'smooth'});
    [cour + 1, cour - 1, cour + 2].forEach(function(j){ (new Image()).src = hd((j + N) % N); });
    if(diapoT) barreDiapo();
  }
  function barreDiapo(){ var b = vue.querySelector('#po-diapo-barre'); b.classList.remove('va'); void b.offsetWidth; b.classList.add('va'); }
  function diapoGo(){
    diapoStop(); var bt = vue.querySelector('#po-v-diapo'); bt.textContent = '❚❚ Pause'; bt.classList.add('on');
    diapoT = setInterval(function(){ if(!document.hidden) montrer(cour + 1, 1); }, 5000); barreDiapo();
    if(imgCour && !reduit) imgCour.classList.add('diapo');
    clearTimeout(calmeT); calmeT = setTimeout(function(){ if(diapoT) vue.classList.add('calme'); }, 1800);
  }
  function diapoStop(){
    if(!diapoT) return; clearInterval(diapoT); diapoT = null; clearTimeout(calmeT);
    var bt = vue.querySelector('#po-v-diapo'); bt.textContent = '▶ Diaporama'; bt.classList.remove('on');
    vue.querySelector('#po-diapo-barre').classList.remove('va'); vue.classList.remove('calme');
  }
  function partager(){
    var c = cour, url = location.origin + location.pathname + '#photos-ouverture';
    fetch(hd(c)).then(function(r){ return r.blob(); }).then(function(bl){
      var f = new File([bl], nomDl(c), {type: 'image/jpeg'});
      if(navigator.canShare && navigator.canShare({files: [f]})) return navigator.share({files: [f], title: "Adorons Sa Majesté 13e · Ouverture", text: "Photo de la cérémonie d'ouverture · " + url});
      return navigator.share({title: "Adorons Sa Majesté 13e · Les photos de l'ouverture", url: url});
    }).catch(function(){});
  }
  function toast(t){
    var d = document.querySelector('.po-toast'); if(!d){ d = el('div', 'po-toast'); document.body.appendChild(d); }
    d.textContent = t; d.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function(){ d.classList.remove('on'); }, 2200);
  }
})();
