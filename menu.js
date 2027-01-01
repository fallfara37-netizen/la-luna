document.addEventListener('DOMContentLoaded', () => {
  const conteneur = document.getElementById('menuComplet');

  if (!conteneur) return;

  /*
    PLAT DU JOUR ET MENU : données reprises des affiches du restaurant.
    - Chaque plat a : un nom, un prix (facultatif) et une image (nom du fichier de la photo).
    - Dépose les photos des plats dans le dossier images/menu/
      (par exemple images/menu/poulet-grille.webp). Format conseillé : carré, environ 600 x 600 px,
      moins de 150 Ko. Tant qu'une photo est absente, l'icône de la catégorie s'affiche à sa place.
    - Pour changer un plat : modifie nom, prix et image.
    - Pour ajouter un plat : copie une ligne { ... } et ajoute-la dans la liste "plats" (n'oublie pas la virgule).
    - Pour ajouter une catégorie : copie un bloc de catégorie (id unique, sans espace ni accent).
    - Les icônes viennent de Bootstrap Icons (icons.getbootstrap.com).
    - Si un nom contient une apostrophe, entoure-le de guillemets doubles : "Jus d'ananas".

    ⚠️ À VÉRIFIER : sur l'affiche, les petits pois sont à 25 000 F. J'ai mis 2 500 F (probable faute de frappe).
  */
  const DOSSIER_MENU = 'images/menu/';

  // Plat du jour (affiche : les prix ne sont pas indiqués)
  const PLAT_DU_JOUR = [
    { jour: 'Lundi',    plats: 'Thiebou Dieune & Mafé Yappe' },
    { jour: 'Mardi',    plats: 'Thiebou Dieune & Yassa Poisson' },
    { jour: 'Mercredi', plats: 'Thiebou Dieune & Soupe Kandié' },
    { jour: 'Jeudi',    plats: 'Thiebou Dieune & Yassa Poulet' },
    { jour: 'Vendredi', plats: 'Thiebou Dieune & Domada viande ou poisson' },
    { jour: 'Samedi',   plats: 'Cbon ou Thiebou Dieune' },
    { jour: 'Dimanche', plats: 'Thiebou Guinar' }
  ];

  const MENU = [
    {
      id: 'poulet',
      titre: 'Poulet et grillades',
      icone: 'bi-fire',
      plats: [
        { nom: 'Poulet entier',                    prix: '6 500 FCFA',     image: 'poulet-entier.webp' },
        { nom: '1/2 poulet',                       prix: '3 500 FCFA',     image: 'demi-poulet.webp' },
        { nom: '1/4 poulet',                       prix: '2 000 FCFA',     image: 'quart-poulet.webp' },
        { nom: 'Poulet pané',                      prix: '4 000 FCFA',     image: 'poulet-pane.webp' },
        { nom: 'Poulet grillé',                    prix: '4 000 FCFA',     image: 'poulet-grille.webp' },
        { nom: 'Bifteck',                          prix: '3 500 FCFA',     image: 'beaktek.webp' },
        { nom: 'Méchoui',                          prix: '4 000 FCFA',     image: 'mechoui.webp' },
        { nom: 'Dibi viande',         prix: '7 000 FCFA / kg', image: 'dibiterie.webp' },
        { nom: 'Dibi poulet',         prix: '7 500 FCFA / kg', image: 'dibiteriep.webp' }
      ]
    },
    {
      id: 'plats',
      titre: 'Plats',
      icone: 'bi-egg-fried',
      plats: [
        { nom: 'thieboudienne',      prix: '1 000 FCFA',                image: 'thieboudienne.webp' },
        { nom: 'Brochette',      prix: '1 000 FCFA',                image: 'Brossette.webp' },
        { nom: 'Spaghetti bolognaise', prix: '3 000 FCFA',                image: 'spaghetti-bolognaise.webp' },
        { nom: 'Vermicelle',           prix: '2 500 FCFA',                image: 'vermicelle.webp' },
        { nom: 'Ragot',                prix: '2 500 FCFA',                image: 'ragot.webp' },
        { nom: 'Yassa poulet',          prix: '1 000 FCFA',                image: 'poulet-yassa.webp' },
        { nom: 'Frite',                 prix: ' 500 FCFA',                image: 'frites.webp' },
        { nom: 'Poissons frits',       prix: '3 000 / 4 000 / 5 000 FCFA', image: 'poissons-frits.webp' }
      ]
    },
    {
      id: 'pizzas',
      titre: 'Pizzas',
      icone: 'bi-pie-chart-fill',
      plats: [
        { nom: 'Pizza Royal (grande)', prix: '6 500 FCFA', image: 'pizza-royal-grande.webp' },
        { nom: 'Pizza Royal (petite)', prix: '4 000 FCFA', image: 'pizza-royal-petite.webp' },
        { nom: 'Pizza Reine (grande)', prix: '5 500 FCFA', image: 'pizza-reine-grande.webp' },
        { nom: 'Pizza Reine (petite)', prix: '3 500 FCFA', image: 'pizza-reine-petite.webp' },
        { nom: 'Norvégienne',          prix: '1 500 FCFA', image: 'norvegienne.webp' }
      ]
    },
    {
      id: 'burgers',
      titre: 'Burgers et shawarma',
      icone: 'bi-layers-fill',
      plats: [
        { nom: 'Double burger',         prix: '2 000 FCFA', image: 'double-burger.webp' },
        { nom: 'Burger Royal',          prix: '1 500 FCFA', image: 'burger-royal.webp' },
        { nom: 'Burger poulet',         prix: '1 500 FCFA', image: 'burger-poulet.webp' },
        { nom: 'Shawarma Royal double', prix: '2 000 FCFA', image: 'shawarma-royal-double.webp' },
        { nom: 'Shawarma Royal',        prix: '1 500 FCFA', image: 'shawarma-royal.webp' },
        { nom: 'Shawarma poulet',       prix: '1 500 FCFA', image: 'shawarma-poulet.webp' }
      ]
    },
    {
      id: 'sandwichs',
      titre: 'Sandwichs et autres',
      icone: 'bi-basket2',
      plats: [
        { nom: 'Sandwich viande',    prix: '1 000 FCFA', image: 'sandwich-viande.webp' },
        { nom: 'Sandwich poulet',    prix: '1 000 FCFA', image: 'sandwich-poulet.webp' },
        { nom: 'Sandwich omelette',  prix: '1 000 FCFA', image: 'sandwich-omelette.webp' },
        { nom: 'Pacha',              prix: '2 000 FCFA', image: 'pacha.webp' },
        { nom: 'Fataya complet',     prix: '1 000 FCFA', image: 'fataya-complet.webp' },
        { nom: 'pain de mie',     prix: '1 000 FCFA', image: 'paindemie.webp' },
        { nom: 'croissant',     prix: '1 000 FCFA', image: 'croissant.webp' },
        { nom: 'Takoss',             prix: '2 500 FCFA', image: 'takoss.webp' }
      ]
    },
    {
      id: 'boissons',
      titre: 'Boissons et glaces',
      icone: 'bi-cup-straw',
      plats: [
        { nom: 'Jus de bissap',                   prix: '500 FCFA', image: 'jus-bissap.webp' },
        { nom: 'Jus de bouye',                     prix: '500 FCFA', image: 'jus-bouy.webp' },
        { nom: 'Jus de citron',                    prix: '500 FCFA', image: 'jus-citron.webp' },
        { nom: 'Jus de gingembre',                prix: '500 FCFA', image: 'jus-gingembre.webp' },
        { nom: "Jus de mangue",                    prix: '500 FCFA', image: 'jus-mangue.webp' },
        { nom: "Jus d'orange",                    prix: '500 FCFA', image: 'jus-orange.webp' },
        { nom: 'Jus papaye',                       prix: '500 FCFA', image: 'papaye.webp' },
        { nom: 'thiakri',                           prix: '500 FCFA',         image: 'thiacrit.webp' },
        { nom: 'Lait',                            prix:  '500  FCFA', image: 'Lait.webp' },
        { nom: 'Eau glacéee',                                   image: 'eauglacée.webp' },
         { nom: 'Salade de fruit',                                   image: 'saledefruit.webp' },
        { nom: "Gâteau d'anniversaire",           prix: 'Nous contacter', image: 'gateau-anniversaire.webp' }
      ]
    }
  ];

  /* ----- Jour actuel (heure de Dakar) pour mettre en évidence le plat du jour ----- */
  const JOURS_FR = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];

  const jourActuel = () => {
    try {
      const court = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Dakar', weekday: 'short' }).format(new Date());
      return JOURS_FR[['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(court)] || '';
    } catch (erreur) {
      return JOURS_FR[new Date().getDay()];
    }
  };

  /* ----- Photo absente : on cache l'image, l'icône du plat reste visible ----- */
  conteneur.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') {
      e.target.style.display = 'none';
    }
  }, true);

  /* ----- Séparateur en vague (même style que la vitrine Madipafarm) ----- */
  const vague = (couleur) => `
    <svg class="menu-wave" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
      <path fill="${couleur}" d="M0 45C220-5 420 15 640 40S1020 55 1200 5V80H0Z" />
    </svg>`;

  /* ----- Plat du jour : une carte par jour ----- */
  const aujourdhui = jourActuel();

  const cartesJours = PLAT_DU_JOUR.map((jour) => {
    const estAujourdhui = jour.jour === aujourdhui;
    return `
      <div class="col-12 col-sm-6 col-lg-3">
        <article class="jour-card${estAujourdhui ? ' est-aujourdhui' : ''}">
          ${estAujourdhui ? '<span class="jour-badge">Aujourd\'hui</span>' : ''}
          <h3 class="jour-nom">${jour.jour}</h3>
          <p class="jour-plats">${jour.plats}</p>
        </article>
      </div>
    `;
  }).join('');

  conteneur.insertAdjacentHTML('beforeend', `
    <section class="menu-categorie section-dark" id="plat-du-jour" aria-labelledby="titre-plat-du-jour">
      ${vague('#083F27')}
      <div class="container">
        <h2 class="menu-categorie-titre" id="titre-plat-du-jour">
          <span class="icone-cat"><i class="bi bi-calendar-week"></i></span>Plat du jour
        </h2>
        <div class="row g-3">${cartesJours}</div>
      </div>
    </section>
  `);

  /* ----- Catégories et cartes des plats (alternance vert / crème) ----- */
  MENU.forEach((categorie, index) => {
    const clair = index % 2 === 0;
    const cartes = categorie.plats.map((plat) => `
      <div class="col-6 col-md-4 col-lg-3">
        <article class="menu-card">
          <div class="menu-card-image">
            <i class="bi ${categorie.icone} menu-card-icone" aria-hidden="true"></i>
            ${plat.image ? `<img src="${DOSSIER_MENU}${plat.image}" alt="${plat.nom}" loading="lazy" decoding="async">` : ''}
          </div>
          <div class="menu-card-infos">
            <h3 class="menu-card-nom">${plat.nom}</h3>
            ${plat.prix ? `<span class="menu-card-prix">${plat.prix}</span>` : ''}
          </div>
        </article>
      </div>
    `).join('');

    conteneur.insertAdjacentHTML('beforeend', `
      <section class="menu-categorie ${clair ? 'section-light' : 'section-dark'}" id="cat-${categorie.id}" aria-labelledby="titre-${categorie.id}">
        ${vague(clair ? '#FAF8F4' : '#083F27')}
        <div class="container">
          <h2 class="menu-categorie-titre" id="titre-${categorie.id}">
            <span class="icone-cat"><i class="bi ${categorie.icone}"></i></span>${categorie.titre}
          </h2>
          <div class="row g-3">${cartes}</div>
        </div>
      </section>
    `);
  });

  /* ----- Transitions « reveal » automatiques (style Madipafarm) -----
     L'en-tête apparaît dès le chargement, puis les blocs au défilement. */
  if ('IntersectionObserver' in window) {
    const hero = document.querySelector('.menu-hero');
    const sections = [...document.querySelectorAll('.menu-categorie')];
    const cta = document.querySelector('.menu-cta');
    const estMobile = window.innerWidth < 768;

    // En-tête : apparition automatique depuis le haut
    if (hero) {
      hero.classList.add('reveal', 'from-top');
      requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('visible')));
    }

    const observateur = new IntersectionObserver((entrees) => {
      entrees.forEach((entree) => {
        entree.target.classList.toggle('visible', entree.isIntersecting);
      });
    }, { rootMargin: '-10% 0px -10% 0px', threshold: 0 });

    if (!estMobile) {
      // Ordinateur : glissement alterné gauche / droite par catégorie
      sections.forEach((section, index) => {
        section.classList.add('reveal', index % 2 === 0 ? 'from-left' : 'from-right');
      });
      if (cta) cta.classList.add('reveal', 'from-bottom');
      [...sections, cta].filter(Boolean).forEach((bloc) => observateur.observe(bloc));
    } else {
      // Téléphone : chaque titre et chaque carte de plat s'anime en entrant à l'écran
      const blocs = [];
      sections.forEach((section) => {
        const titre = section.querySelector('.menu-categorie-titre');
        if (titre) blocs.push(titre);
        section.querySelectorAll('.row > [class*="col"]').forEach((col) => blocs.push(col));
      });
      if (cta) blocs.push(cta);

      blocs.forEach((bloc) => {
        bloc.classList.add('reveal', 'from-bottom');
        observateur.observe(bloc);
      });
    }
  }

  /* ----- Accès direct à une catégorie depuis le sous-menu (ex. menu.html#cat-pizzas) -----
     Les sections étant créées ici, on amène la page à la catégorie après leur génération. */
  if (window.location.hash) {
    const cible = document.getElementById(window.location.hash.slice(1));
    if (cible) {
      requestAnimationFrame(() => cible.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  }
});
