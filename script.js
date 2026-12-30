document.addEventListener('DOMContentLoaded', () => {
  /* Évite que le navigateur restaure une ancienne position de défilement
     au changement de page (ce qui faisait sauter/clignoter la navbar) */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!window.location.hash) window.scrollTo(0, 0);

  const nav = document.getElementById('mainNav');
  const navMenu = document.getElementById('navMenu');

  /* ========== NAVBAR (accueil et page menu) ========== */

  // 1. Navbar : ombre légèrement renforcée dès qu'on défile (hauteur constante)
  const gererScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  };
  gererScroll();
  window.addEventListener('scroll', gererScroll, { passive: true });

  // 2. Menu mobile : classe ajoutée pendant l'ouverture du menu
  navMenu.addEventListener('show.bs.collapse', () => nav.classList.add('menu-open'));
  navMenu.addEventListener('hidden.bs.collapse', () => nav.classList.remove('menu-open'));

  // 3. Menu mobile : se referme après un clic sur un lien
  const menuBootstrap = bootstrap.Collapse.getOrCreateInstance(navMenu, { toggle: false });
  document.querySelectorAll('#navMenu a').forEach((lien) => {
    lien.addEventListener('click', () => {
      if (navMenu.classList.contains('show')) {
        menuBootstrap.hide();
      }
    });
  });

  // 4. Sous-menu « Menu » : un clic sur le mot retire le focus,
  //    pour que les raccourcis disparaissent dès que le curseur s'éloigne
  document.querySelectorAll('.nav-drop > .nav-link').forEach((lien) => {
    lien.addEventListener('click', () => lien.blur());
  });

  /* ========== FOOTER : ANNÉE AUTOMATIQUE (accueil et page menu) ========== */

  const annee = document.getElementById('annee');
  if (annee) {
    annee.textContent = new Date().getFullYear();
  }

  /* ========== ACCUEIL : TEXTE MACHINE À ÉCRIRE ========== */

  // Les phrases qui défilent (modifie-les librement)
  const phrases = [
    'Une cuisine authentique…',
    'Un cadre pour se détendre et se rencontrer…',
    'Des desserts et pâtisseries à savourer…',
    'Dalal ak jam si La Luna...'
    //'Bienvenue chez La Luna !'
  ];

  const VITESSE_ECRITURE = 70;    // ms entre deux lettres écrites
  const VITESSE_EFFACEMENT = 35;  // ms entre deux lettres effacées
  const PAUSE_FIN_PHRASE = 1800;  // pause quand la phrase est complète
  const PAUSE_ENTRE_PHRASES = 500;

  const cible = document.getElementById('typed-text');

  if (cible) {
    let indexPhrase = 0;
    let indexLettre = 0;
    let enEffacement = false;

    const animer = () => {
      const phrase = phrases[indexPhrase];

      if (!enEffacement) {
        indexLettre++;
        cible.textContent = phrase.slice(0, indexLettre);

        if (indexLettre === phrase.length) {
          enEffacement = true;
          setTimeout(animer, PAUSE_FIN_PHRASE);
          return;
        }
        setTimeout(animer, VITESSE_ECRITURE);
      } else {
        indexLettre--;
        cible.textContent = phrase.slice(0, indexLettre);

        if (indexLettre === 0) {
          enEffacement = false;
          indexPhrase = (indexPhrase + 1) % phrases.length;
          setTimeout(animer, PAUSE_ENTRE_PHRASES);
          return;
        }
        setTimeout(animer, VITESSE_EFFACEMENT);
      }
    };

    animer();
  }

  /* ========== GALERIE : FILTRES, MOSAÏQUE ET VISIONNEUSE ========== */

  /*
    Galerie des photos du restaurant.
    - Dépose tes fichiers dans images/galerie/ avec les noms indiqués dans "fichier".
    - "legende" = texte affiché au survol et dans la visionneuse.
    - Pour ajouter une photo : copie une ligne { ... } et ajoute-la (n'oublie pas la virgule).
  */
  const DOSSIER_GALERIE = 'images/galerie/';
  const PHOTOS_PAR_PAGE = 12; // nombre de photos affichées au départ, et à chaque clic sur « Voir plus »

  // Charge la photo ; si elle est absente, on garde l'icône provisoire.
  const chargerPhoto = (image, photo, siAbsente) => {
    image.onerror = () => {
      image.onerror = null;
      siAbsente();
    };
    image.src = DOSSIER_GALERIE + photo.fichier;
  };

  const GALERIE = [
    { fichier: 'Poulet pané.webp',    legende: 'Poulet pané' },
    { fichier: 'couscous.webp',       legende: 'Couscous' },
    { fichier: 'Vermicelles.webp',    legende: 'Vermicelles' },
    { fichier: 'thiéré.webp',         legende: 'Thiéré' },
    { fichier: 'thiou.webp',          legende: 'Thiou' },
    { fichier: 'Domada boulette.webp',legende: 'Domada boulette' },
    { fichier: 'Mafé.webp',           legende: 'Mafé' },
    { fichier: 'Soupe kandia.webp',   legende: 'Soupe kandia' },
    { fichier: 'soow.webp',           legende: 'Sow' },
    { fichier: 'yassa poulet.webp',   legende: 'Yassa poulet' },
    { fichier: 'Thiakri.webp',        legende: 'Thiakri' },
    { fichier: 'lakhe.webp',          legende: 'Lakhe' },
    { fichier: 'Thiébou Dieune.webp', legende: 'Thiébou Dieune' },
    { fichier: 'Thiébouyappe.webp',   legende: 'Thiébou Yappe' },
    { fichier: 'TiébouGuinare.webp',  legende: 'Tiébou Guinare' },
    { fichier: 'Spakétille.webp',     legende: 'Spakétille' }
  ];

  // Construction de la galerie (ne pas modifier)
  const grille = document.getElementById('galerieGrille');
  const boutonPlus = document.getElementById('galerieVoirPlus');
  const lightbox = document.getElementById('lightbox');

  if (grille && boutonPlus && lightbox) {
    let nombreAffiche = PHOTOS_PAR_PAGE;
    let listeCourante = []; // numéros des photos de la catégorie active

    /* ----- Visionneuse (lightbox) ----- */
    const lbImg = document.getElementById('lbImg');
    const lbPlaceholder = document.getElementById('lbPlaceholder');
    const lbLegende = document.getElementById('lbLegende');
    const lbCompteur = document.getElementById('lbCompteur');
    const lbFermer = lightbox.querySelector('.lb-close');
    const lbPrecedent = lightbox.querySelector('.lb-prev');
    const lbSuivant = lightbox.querySelector('.lb-next');

    let positionLb = 0;          // position de la photo affichée, dans listeCourante
    let dernierDeclencheur = null;

    const afficherPhoto = () => {
      const photo = GALERIE[listeCourante[positionLb]];

      // Si la photo n'existe pas encore, on montre l'emplacement provisoire
      lbPlaceholder.classList.add('d-none');
      lbImg.classList.remove('d-none');
      lbImg.alt = photo.legende;
      lbLegende.textContent = photo.legende;
      lbCompteur.textContent = `${positionLb + 1} / ${listeCourante.length}`;

      chargerPhoto(lbImg, photo, () => {
        lbImg.classList.add('d-none');
        lbPlaceholder.classList.remove('d-none');
      });
    };

    const ouvrirLightbox = (numeroPhoto) => {
      positionLb = listeCourante.indexOf(numeroPhoto);
      dernierDeclencheur = document.activeElement;
      afficherPhoto();
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lbFermer.focus();
    };

    const fermerLightbox = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (dernierDeclencheur) {
        dernierDeclencheur.focus();
      }
    };

    const aller = (pas) => {
      const total = listeCourante.length;
      positionLb = (positionLb + pas + total) % total;
      afficherPhoto();
    };

    lbFermer.addEventListener('click', fermerLightbox);
    lbPrecedent.addEventListener('click', () => aller(-1));
    lbSuivant.addEventListener('click', () => aller(1));

    // Clic sur le fond sombre : on ferme
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        fermerLightbox();
      }
    });

    // Clavier : Échap pour fermer, flèches pour naviguer
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') fermerLightbox();
      else if (e.key === 'ArrowLeft') aller(-1);
      else if (e.key === 'ArrowRight') aller(1);
    });

    // Mobile : glisser le doigt à gauche ou à droite
    let departX = null;
    lightbox.addEventListener('touchstart', (e) => {
      departX = e.touches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      if (departX === null) return;
      const ecart = e.changedTouches[0].clientX - departX;
      if (Math.abs(ecart) > 50) {
        aller(ecart > 0 ? -1 : 1);
      }
      departX = null;
    });

    /* ----- Photos de la mosaïque ----- */
    const tuiles = GALERIE.map((photo, numero) => {
      const tuile = document.createElement('button');
      tuile.type = 'button';
      tuile.className = 'gal-item';
      tuile.setAttribute('aria-label', `Agrandir la photo : ${photo.legende}`);
      tuile.innerHTML = `
        <i class="bi bi-camera gal-item-icone" aria-hidden="true"></i>
        <img alt="${photo.legende}" loading="lazy" decoding="async">
        <span class="gal-item-legende">${photo.legende}</span>
        <span class="gal-item-zoom" aria-hidden="true"><i class="bi bi-zoom-in"></i></span>
      `;

      // Photo introuvable : on cache l'image et on garde l'icône provisoire
      const image = tuile.querySelector('img');
      chargerPhoto(image, photo, () => {
        image.style.display = 'none';
      });

      tuile.addEventListener('click', () => ouvrirLightbox(numero));
      grille.appendChild(tuile);
      return tuile;
    });

    /* ----- Mise à jour de l'affichage ----- */
    const actualiser = () => {
      listeCourante = GALERIE.map((photo, numero) => numero);

      tuiles.forEach((tuile, numero) => {
        const position = listeCourante.indexOf(numero);
        const visible = position !== -1 && position < nombreAffiche;
        tuile.classList.toggle('is-hidden', !visible);
      });

      // Le bouton « Voir plus » disparaît quand tout est affiché
      boutonPlus.classList.toggle('d-none', nombreAffiche >= listeCourante.length);
    };

    boutonPlus.addEventListener('click', () => {
      nombreAffiche += PHOTOS_PAR_PAGE;
      actualiser();
    });

    actualiser();
  }

  /* ========== AVIS CLIENTS : CARROUSEL ========== */

  /*
    ⚠️ AVIS D'EXEMPLE : les commentaires ci-dessous sont des textes provisoires.
    Remplace-les par ce que ces personnes ont réellement dit (avec leur accord) avant de publier.
    - "nom"         : prénom et nom (ou prénom et initiale).
    - "note"        : de 1 à 5 (les demi-étoiles sont acceptées : 4.5).
    - "commentaire" : garde-le court (environ 200 caractères) pour que le carrousel reste stable.
    - Pour ajouter un avis : copie une ligne { ... } et ajoute-la (n'oublie pas la virgule).
    - Si un commentaire contient des guillemets doubles, écris \" à la place.
  */
  const AVIS = [
    { nom: 'Cheikh Birane', note: 5,   commentaire: "Thiébe yi nékhna amna soule amna Beuguëdië. Je recommande vivement. " },
    { nom: 'Mouhamed Fall', note: 5,   commentaire: "Parfait pour un déjeuner entre collègues : service rapide, plats savoureux et prix corrects. Le mafé m'a régalé." },
    { nom: 'Astou Diop',    note: 4.5, commentaire: "Les desserts sont un vrai délice, surtout le thiakri. Une belle adresse pour se retrouver entre amis." },
    { nom: 'Oumar Sarr',    note: 5,   commentaire: "Une soirée entre amis très réussie : ambiance détendue, bonne cuisine et personnel aux petits soins." },
    { nom: 'Aminata Diaw',  note: 4,   commentaire: "Tout était frais et bien préparé et le service est rapide. Je reviendrai avec ma famille." }
  ];

  // Construction du carrousel (ne pas modifier)
  const avisSlides = document.getElementById('avisSlides');
  const avisIndicateurs = document.getElementById('avisIndicateurs');

  if (avisSlides && avisIndicateurs) {
    // Étoiles : pleines, demi ou vides selon la note
    const etoiles = (note) => {
      let html = '';
      for (let i = 1; i <= 5; i++) {
        if (note >= i) html += '<i class="bi bi-star-fill"></i>';
        else if (note >= i - 0.5) html += '<i class="bi bi-star-half"></i>';
        else html += '<i class="bi bi-star"></i>';
      }
      return html;
    };

    AVIS.forEach((avis, index) => {
      const actif = index === 0;
      const initiale = avis.nom.trim().charAt(0).toUpperCase();
      const noteTexte = String(avis.note).replace('.', ',');

      avisIndicateurs.insertAdjacentHTML('beforeend', `
        <button type="button"
                data-bs-target="#avisCarousel"
                data-bs-slide-to="${index}"
                class="${actif ? 'active' : ''}"
                ${actif ? 'aria-current="true"' : ''}
                aria-label="Avis ${index + 1}"></button>
      `);

      avisSlides.insertAdjacentHTML('beforeend', `
        <div class="carousel-item${actif ? ' active' : ''}">
          <figure class="avis-card">
            <div class="avis-quote" aria-hidden="true"><i class="bi bi-quote"></i></div>
            <div class="avis-etoiles" role="img" aria-label="Note : ${noteTexte} sur 5">${etoiles(avis.note)}</div>
            <blockquote class="avis-texte">${avis.commentaire}</blockquote>
            <figcaption class="avis-auteur">
              <span class="avis-avatar" aria-hidden="true">${initiale}</span>
              <span class="avis-identite">
                <strong>${avis.nom}</strong>
                <small>Avis client</small>
              </span>
            </figcaption>
          </figure>
        </div>
      `);
    });

    // Le défilement automatique démarre SEULEMENT maintenant que les avis existent.
    // Si on laisse Bootstrap s'initialiser tout seul (data-bs-ride), il démarre sur
    // un carrousel vide et n'avance qu'après un premier clic.
    new bootstrap.Carousel(document.getElementById('avisCarousel'), {
      interval: 6000,   // change d'avis toutes les 6 secondes
      ride: 'carousel', // démarrage automatique dès le chargement
      pause: false,     // continue même si la souris passe dessus
      wrap: true        // retour au premier avis après le dernier
    });
  }

  /* ========== CONTACT : BADGE « OUVERT / FERMÉ » ========== */

  /*
    Horaires utilisés pour le badge « Ouvert actuellement / Fermé actuellement ».
    Si les horaires changent, modifie aussi les textes dans index.html (section Contact et footer),
    dans menu.html (footer) et dans les données structurées du <head> de index.html.
    - jours      : jours où le restaurant OUVRE (0 = dimanche, 1 = lundi, ... 6 = samedi)
    - ouverture  : heure d'ouverture (8 = 8h00)
    - fermeture  : heure de fermeture, le LENDEMAIN matin (1 = 1h00 du matin)
  */
  const HORAIRES = { jours: [0, 1, 2, 3, 4, 5, 6], ouverture: 8, fermeture: 1 };

  const etatOuverture = document.getElementById('etatOuverture');

  if (etatOuverture) {
    // Jour et heure actuels à Dakar, quel que soit le pays du visiteur
    const lireHeureDakar = () => {
      const parties = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Africa/Dakar',
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        hourCycle: 'h23'
      }).formatToParts(new Date());

      const valeur = (type) => parties.find((p) => p.type === type).value;
      const jour = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(valeur('weekday'));
      const minutes = Number(valeur('hour')) * 60 + Number(valeur('minute'));
      return { jour, minutes };
    };

    // Ouvert ? On tient compte de la fermeture après minuit (service de la veille)
    const estOuvert = ({ jour, minutes }) => {
      const debut = HORAIRES.ouverture * 60;
      const fin = HORAIRES.fermeture * 60;

      if (minutes >= debut) {
        return HORAIRES.jours.includes(jour);
      }
      if (minutes < fin) {
        return HORAIRES.jours.includes((jour + 6) % 7); // le jour d'avant
      }
      return false;
    };

    const majEtatOuverture = () => {
      try {
        const ouvert = estOuvert(lireHeureDakar());
        etatOuverture.textContent = ouvert ? 'Ouvert actuellement' : 'Fermé actuellement';
        etatOuverture.classList.toggle('est-ouvert', ouvert);
        etatOuverture.classList.toggle('est-ferme', !ouvert);
      } catch (erreur) {
        etatOuverture.textContent = ''; // navigateur trop ancien : on masque le badge
      }
    };

    majEtatOuverture();
    setInterval(majEtatOuverture, 60000); // mise à jour chaque minute
  }

  /* ========== ANIMATIONS D'APPARITION (toutes les sections de l'accueil) ========== */

  /*
    Fonctionnement :
    - Toute <section data-anime> est animée dès qu'elle apparaît dans l'écran,
      en descendant COMME en remontant (bande symétrique de 10 % à 90 % de la hauteur).
    - Quand elle sort de cette bande, elle est réinitialisée : l'animation
      se rejoue à chaque passage, dans les deux sens.
    - Les sections sans éléments .anime définis à la main voient leurs grands blocs
      animés automatiquement, avec un léger décalage.
  */
  const sectionsAnimees = document.querySelectorAll('[data-anime]');
  const estMobile = window.innerWidth < 768;

  if (sectionsAnimees.length && 'IntersectionObserver' in window) {
    // Un seul IntersectionObserver pour tout le site, réversible dans les deux sens
    const observateur = new IntersectionObserver((entrees) => {
      entrees.forEach((entree) => {
        entree.target.classList.toggle('anime-visible', entree.isIntersecting);
      });
    }, { rootMargin: '-10% 0px -10% 0px', threshold: 0 });

    sectionsAnimees.forEach((section) => {
      section.classList.add('anime-pret'); // état « caché » de départ

      if (!estMobile) {
        // Ordinateur : animation groupée par section (comportement d'origine)
        if (!section.querySelector('.anime')) {
          const conteneur = section.querySelector(':scope > .container');
          if (conteneur) {
            [...conteneur.children].forEach((bloc, index) => {
              bloc.classList.add('anime');
              bloc.style.setProperty('--delai', `${Math.min(index * 0.12, 0.5)}s`);
            });
          }
        }
        observateur.observe(section);
        return;
      }

      // Téléphone : chaque bloc/carte s'anime au moment où IL entre à l'écran
      // (sinon, dans une section très longue, les cartes du bas s'animaient hors écran)
      const conteneur = section.querySelector(':scope > .container');
      const cibles = [];
      const ajouter = (el) => { if (el && !cibles.includes(el)) cibles.push(el); };

      // Descend jusqu'aux bons blocs sans jamais imbriquer deux animations
      const collecter = (bloc) => {
        if (!bloc || !(bloc instanceof Element)) return;
        if (bloc.classList.contains('anime')) { ajouter(bloc); return; }
        if (bloc.id === 'galerieGrille') {
          [...bloc.children].forEach(ajouter);
          return;
        }
        if (bloc.classList.contains('row') || bloc.querySelector('.anime')) {
          [...bloc.children].forEach(collecter);
          return;
        }
        ajouter(bloc);
      };

      section.querySelectorAll(':scope > .anime').forEach(ajouter);
      if (conteneur) [...conteneur.children].forEach(collecter);

      cibles.forEach((el) => {
        el.classList.add('anime');
        el.style.setProperty('--delai', '0s');
        observateur.observe(el);
      });
    });
  }
});