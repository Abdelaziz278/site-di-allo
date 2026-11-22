/* ---------- Galerie : filtres et visionneuse ----------
   Pour ajouter une photo : déposer le fichier dans img/galerie/ (ou img/) et ajouter une ligne ci-dessous. */
(function () {
  /* src : image de la grille · full : grande image · video : fichier vidéo (lu dans la visionneuse) */
  const G = 'img/galerie/';
  const PHOTOS = [
    { src: G + 'can-trophee-m.webp', full: G + 'can-trophee.webp', cat: 'can', fr: "Sénégal champion d'Afrique : la remise du trophée", en: 'Senegal, African champions: the trophy ceremony' },
    { src: G + 'appart3-repas-m.webp', full: G + 'appart3-repas.webp', cat: 'hebergement', fr: 'Coin repas en rotin et décor en paille', en: 'Rattan dining corner with straw decor' },
    { src: G + 'camp-coucher-soleil-m.webp', full: G + 'camp-coucher-soleil.webp', cat: 'desert', fr: 'Coucher de soleil au camp du désert', en: 'Sunset at the desert camp' },
    { src: G + 'villa-piscine-pergola-m.webp', full: G + 'villa-piscine-pergola.webp', cat: 'hebergement', fr: 'Piscine de la villa vue depuis la pergola', en: 'Villa pool seen from the pergola' },
    { src: G + 'chefchaouen-m.webp', full: G + 'chefchaouen.webp', cat: 'villes', fr: 'Chefchaouen, la ville bleue', en: 'Chefchaouen, the blue city' },
    { src: G + 'villa2-piscine-facade-m.webp', full: G + 'villa2-piscine-facade.webp', cat: 'hebergement', fr: 'Villa avec piscine au milieu des oliviers', en: 'Villa with pool among olive trees' },
    { src: G + 'quad-amis-m.webp', full: G + 'quad-amis.webp', cat: 'activites', fr: 'Sortie en quad entre amis', en: 'Quad ride with friends' },
    { src: G + 'villa-piscine-m.webp', full: G + 'villa-piscine.webp', cat: 'hebergement', fr: 'Villa avec piscine', en: 'Villa with pool' },
    { src: G + 'statue-vivante-m.webp', full: G + 'statue-vivante.webp', cat: 'villes', fr: 'Statue vivante sur la place Jemaa el-Fna', en: 'Living statue on Jemaa el-Fna square' },
    { src: G + 'diallo-sunset-video.webp', video: 'video/galerie/diallo-sunset.mp4', cat: 'desert', fr: 'Coucher de soleil, moment de détente', en: 'Sunset, a moment to unwind' },
    { src: G + 'villa-fontaine-m.webp', full: G + 'villa-fontaine.webp', cat: 'hebergement', fr: "Fontaine en zellige dans le jardin d'une villa", en: 'Zellige fountain in a villa garden' },
    { src: G + 'diallo-appart-video.webp', video: 'video/galerie/diallo-appart.mp4', cat: 'hebergement', fr: 'Visite d’un appartement DI’ALLO', en: 'Tour of a DI’ALLO apartment' },
    { src: G + 'jemaa-el-fna-haut-m.webp', full: G + 'jemaa-el-fna-haut.webp', cat: 'villes', fr: 'Jemaa el-Fna vue des terrasses', en: 'Jemaa el-Fna seen from the rooftops' },
    { src: G + 'cracheur-feu-m.webp', full: G + 'cracheur-feu.webp', cat: 'desert', fr: 'Cracheur de feu au bivouac, la nuit dans le désert', en: 'Fire breather at the desert camp at night' },
    { src: G + 'appart-salon-m.webp', full: G + 'appart-salon.webp', cat: 'hebergement', fr: 'Salon lumineux d’un appartement', en: 'Bright apartment living room' },
    { src: G + 'balade-cheval-m.webp', full: G + 'balade-cheval.webp', cat: 'activites', fr: 'Balade à cheval au coucher du soleil', en: 'Horse ride at sunset' },
    { src: G + 'can-video-1.webp', video: 'video/galerie/can-1.mp4', cat: 'can', fr: 'Ambiance dans les tribunes', en: 'Atmosphere in the stands' },
    { src: G + 'jongleur-feu-m.webp', full: G + 'jongleur-feu.webp', cat: 'desert', fr: 'Jongleur de feu sous la lune', en: 'Fire juggler under the moon' },
    { src: G + 'villa2-cuisine-m.webp', full: G + 'villa2-cuisine.webp', cat: 'hebergement', fr: 'Cuisine avec îlot en granit', en: 'Kitchen with granite island' },
    { src: G + 'camp-piscine-crepuscule-m.webp', full: G + 'camp-piscine-crepuscule.webp', cat: 'desert', fr: 'Piscine du camp au crépuscule', en: 'Camp pool at dusk' },
    { src: G + 'ait-ben-haddou-m.webp', full: G + 'ait-ben-haddou.webp', cat: 'villes', fr: 'Ksar d’Aït Ben Haddou', en: 'Aït Ben Haddou ksar' },
    { src: 'img/chameaux-agafay.webp', cat: 'desert', fr: 'Coucher de soleil à Agafay', en: 'Sunset in Agafay' },
    { src: G + 'balade-chameau-groupe-m.webp', full: G + 'balade-chameau-groupe.webp', cat: 'desert', fr: 'Balade à dos de chameau en groupe', en: 'Group camel ride' },
    { src: G + 'soiree-camp-m.webp', full: G + 'soiree-camp.webp', cat: 'desert', fr: 'Soirée spectacle au camp du désert', en: 'Evening show at the desert camp' },
    { src: G + 'mosquee-hassan-ii-m.webp', full: G + 'mosquee-hassan-ii.webp', cat: 'villes', fr: 'Mosquée Hassan II, Casablanca', en: 'Hassan II Mosque, Casablanca' },
    { src: G + 'villa2-salle-manger-m.webp', full: G + 'villa2-salle-manger.webp', cat: 'hebergement', fr: 'Salle à manger ouverte sur la piscine', en: 'Dining room opening onto the pool' },
    { src: G + 'residence-piscine-allee-m.webp', full: G + 'residence-piscine-allee.webp', cat: 'hebergement', fr: 'Résidence avec piscine, à la tombée de la nuit', en: 'Residence with pool at nightfall' },
    { src: G + 'can-joueurs-m.webp', full: G + 'can-joueurs.webp', cat: 'can', fr: 'Les Lions de la Teranga saluent leurs supporters', en: 'The Lions of Teranga greet their supporters' },
    { src: G + 'hassan-ii-ciel-m.webp', full: G + 'hassan-ii-ciel.webp', cat: 'villes', fr: 'La mosquée Hassan II vue du ciel', en: 'Hassan II Mosque from above' },
    { src: G + 'quad-desert-m.webp', full: G + 'quad-desert.webp', cat: 'activites', fr: 'Quad sur les pistes du désert', en: 'Quad biking on desert tracks' },
    { src: G + 'appart-salon-bleu-m.webp', full: G + 'appart-salon-bleu.webp', cat: 'hebergement', fr: 'Salon en velours bleu', en: 'Blue velvet lounge' },
    { src: G + 'villa-salon-m.webp', full: G + 'villa-salon.webp', cat: 'hebergement', fr: "Salon marocain d'une villa", en: 'Moroccan lounge in a villa' },
    { src: G + 'appart2-verriere-m.webp', full: G + 'appart2-verriere.webp', cat: 'hebergement', fr: 'Appartement avec verrière', en: 'Apartment with glass partition' },
    { src: G + 'balade-chameau-agafay-m.webp', full: G + 'balade-chameau-agafay.webp', cat: 'desert', fr: 'Balade à dos de chameau à Agafay', en: 'Camel ride in Agafay' },
    { src: G + 'ourika-terrasse-m.webp', full: G + 'ourika-terrasse.webp', cat: 'activites', fr: "Terrasse au bord de l'oued, vallée de l'Ourika", en: 'Riverside terrace, Ourika valley' },
    { src: G + 'villa-visite-1-video.webp', video: 'video/galerie/villa-visite-1.mp4', cat: 'hebergement', fr: 'Visite d’une villa', en: 'Villa tour' },
    { src: G + 'souk-paniers-m.webp', full: G + 'souk-paniers.webp', cat: 'villes', fr: 'Paniers et sacs en osier du souk', en: 'Wicker baskets and bags in the souk' },
    { src: G + 'quad-groupe-m.webp', full: G + 'quad-groupe.webp', cat: 'activites', fr: 'Balade en quad en groupe', en: 'Group quad ride' },
    { src: G + 'can-video-2.webp', video: 'video/galerie/can-2.mp4', cat: 'can', fr: 'Tambours et chants des supporters', en: 'Supporters’ drums and songs' },
    { src: G + 'spectacle-feu-public-m.webp', full: G + 'spectacle-feu-public.webp', cat: 'desert', fr: 'Spectacle de feu devant les invités', en: 'Fire show in front of guests' },
    { src: G + 'villa-piscine-terrasse-m.webp', full: G + 'villa-piscine-terrasse.webp', cat: 'hebergement', fr: 'Terrasse ombragée face à la piscine', en: 'Shaded terrace facing the pool' },
    { src: G + 'camp-piscine-m.webp', full: G + 'camp-piscine.webp', cat: 'desert', fr: 'Piscine du camp face au désert', en: 'Camp pool facing the desert' },
    { src: G + 'villa2-jardin-m.webp', full: G + 'villa2-jardin.webp', cat: 'hebergement', fr: 'Jardin et oliviers de la villa', en: 'Villa garden and olive trees' },
    { src: G + 'can-stade-nuit-m.webp', full: G + 'can-stade-nuit.webp', cat: 'can', fr: 'Le stade illuminé un soir de match', en: 'The stadium lit up on match night' },
    { src: G + 'koutoubia-soir-m.webp', full: G + 'koutoubia-soir.webp', cat: 'villes', fr: 'La Koutoubia et Jemaa el-Fna le soir', en: 'The Koutoubia and Jemaa el-Fna at dusk' },
    { src: G + 'marina-agadir-m.webp', full: G + 'marina-agadir.webp', cat: 'villes', fr: "Marina d'Agadir", en: 'Agadir marina' },
    { src: G + 'caravane-chameaux-m.webp', full: G + 'caravane-chameaux.webp', cat: 'desert', fr: 'Caravane de chameaux', en: 'Camel caravan' },
    { src: G + 'villa-chambre-m.webp', full: G + 'villa-chambre.webp', cat: 'hebergement', fr: "Chambre d'une villa avec vue sur le jardin", en: 'Villa bedroom overlooking the garden' },
    { src: 'img/lanternes-jemaa-el-fna.webp', cat: 'villes', fr: 'Lanternes de la médina de Marrakech', en: 'Lanterns in the Marrakech medina' },
    { src: G + 'villa2-couloir-m.webp', full: G + 'villa2-couloir.webp', cat: 'hebergement', fr: 'Couloir et dressing', en: 'Hallway and dressing room' },
    { src: G + 'appart-chambre-m.webp', full: G + 'appart-chambre.webp', cat: 'hebergement', fr: 'Chambre d’appartement', en: 'Apartment bedroom' },
    { src: G + 'camp-spectacle-palmier-m.webp', full: G + 'camp-spectacle-palmier.webp', cat: 'desert', fr: 'Spectacle au coin du feu, au camp', en: 'Fireside show at the camp' },
    { src: G + 'fes-panorama-m.webp', full: G + 'fes-panorama.webp', cat: 'villes', fr: 'Panorama sur la médina de Fès', en: 'View over the Fez medina' },
    { src: G + 'ourika-coussins-m.webp', full: G + 'ourika-coussins.webp', cat: 'activites', fr: "Pause déjeuner au bord de l'oued, Ourika", en: 'Riverside lunch break, Ourika' },
    { src: G + 'villa-jardin-m.webp', full: G + 'villa-jardin.webp', cat: 'hebergement', fr: "Jardin et palmiers d'une villa", en: 'Villa garden and palm trees' },
    { src: G + 'camp-piscine-nuit-m.webp', full: G + 'camp-piscine-nuit.webp', cat: 'desert', fr: 'Piscine du camp, la nuit', en: 'Camp pool at night' },
    { src: G + 'villa2-chambre-m.webp', full: G + 'villa2-chambre.webp', cat: 'hebergement', fr: 'Chambre avec vue sur les oliviers', en: 'Bedroom overlooking the olive trees' },
    { src: G + 'camp-salon-berbere-m.webp', full: G + 'camp-salon-berbere.webp', cat: 'desert', fr: 'Salon berbère du camp', en: 'Berber lounge at the camp' },
    { src: G + 'can-tribune-m.webp', full: G + 'can-tribune.webp', cat: 'can', fr: 'Entre supporters au stade', en: 'With fellow supporters at the stadium' },
    { src: G + 'villa-visite-2-video.webp', video: 'video/galerie/villa-visite-2.mp4', cat: 'hebergement', fr: 'Villa contemporaine et sa piscine', en: 'Contemporary villa and its pool' },
    { src: G + 'hassan-ii-jardin-m.webp', full: G + 'hassan-ii-jardin.webp', cat: 'villes', fr: 'La mosquée Hassan II et ses jardins', en: 'Hassan II Mosque and its gardens' },
    { src: G + 'appart-salle-manger-m.webp', full: G + 'appart-salle-manger.webp', cat: 'hebergement', fr: 'Salle à manger', en: 'Dining room' },
    { src: G + 'residence-jardins-m.webp', full: G + 'residence-jardins.webp', cat: 'hebergement', fr: 'Jardins éclairés de la résidence', en: 'Lit gardens of the residence' },
    { src: G + 'cascades-ouzoud-m.webp', full: G + 'cascades-ouzoud.webp', cat: 'activites', fr: "Cascades d'Ouzoud", en: 'Ouzoud waterfalls' },
    { src: 'img/balade-chameau.webp', cat: 'desert', fr: 'Balade à dos de chameau', en: 'Camel ride' },
    { src: G + 'marina-agadir-video.webp', video: 'video/galerie/marina-agadir.mp4', cat: 'villes', fr: "Balade en bateau dans la marina d'Agadir", en: 'Boat ride in the Agadir marina' },
    { src: G + 'villa2-chambre-carte-m.webp', full: G + 'villa2-chambre-carte.webp', cat: 'hebergement', fr: "Chambre d'enfant avec carte du monde", en: 'Kids’ room with world map' },
    { src: G + 'feu-pleine-lune-m.webp', full: G + 'feu-pleine-lune.webp', cat: 'desert', fr: 'Cracheur de feu, nuit de pleine lune', en: 'Fire breather on a full-moon night' },
    { src: G + 'chefchaouen-2-m.webp', full: G + 'chefchaouen-2.webp', cat: 'villes', fr: 'Les maisons bleues de Chefchaouen', en: 'The blue houses of Chefchaouen' },
    { src: G + 'can-supporters-m.webp', full: G + 'can-supporters.webp', cat: 'can', fr: 'Supporters sénégalais dans les rues', en: 'Senegalese supporters in the streets' },
    { src: G + 'etincelles-feu-m.webp', full: G + 'etincelles-feu.webp', cat: 'desert', fr: 'Pluie d’étincelles, spectacle de nuit', en: 'Shower of sparks, night show' },
    { src: G + 'appart-sejour-m.webp', full: G + 'appart-sejour.webp', cat: 'hebergement', fr: 'Séjour et cuisine ouverte', en: 'Living room and open kitchen' },
    { src: G + 'villa-salon-2-m.webp', full: G + 'villa-salon-2.webp', cat: 'hebergement', fr: "Grand salon marocain d'une villa", en: 'Large Moroccan lounge in a villa' },
    { src: G + 'villa2-entree-m.webp', full: G + 'villa2-entree.webp', cat: 'hebergement', fr: 'Entrée de la villa', en: 'Villa entrance' },
    { src: 'img/cascade-ourika.webp', cat: 'activites', fr: "Cascades de la vallée de l'Ourika", en: 'Ourika valley waterfalls' },
    { src: G + 'appart-cuisine-2-m.webp', full: G + 'appart-cuisine-2.webp', cat: 'hebergement', fr: 'Cuisine équipée', en: 'Fitted kitchen' },
    { src: G + 'hassan-ii-ocean-m.webp', full: G + 'hassan-ii-ocean.webp', cat: 'villes', fr: 'La mosquée Hassan II face à l’océan', en: 'Hassan II Mosque facing the ocean' },
    { src: G + 'appart3-salon-m.webp', full: G + 'appart3-salon.webp', cat: 'hebergement', fr: 'Salon lumineux, canapé en velours bleu', en: 'Bright living room, blue velvet sofa' },
    { src: G + 'camp-spectacle-tente-m.webp', full: G + 'camp-spectacle-tente.webp', cat: 'desert', fr: 'Le spectacle vu depuis la tente', en: 'The show seen from the tent' },
    { src: G + 'can-video-3.webp', video: 'video/galerie/can-3.mp4', cat: 'can', fr: 'Au stade avant le match', en: 'At the stadium before kick-off' },
    { src: G + 'villa2-piscine-m.webp', full: G + 'villa2-piscine.webp', cat: 'hebergement', fr: 'Piscine de la villa', en: 'Villa pool' },
    { src: G + 'appart-cuisine-m.webp', full: G + 'appart-cuisine.webp', cat: 'hebergement', fr: 'Cuisine équipée', en: 'Fitted kitchen' },
    { src: G + 'residence-piscine-soir-m.webp', full: G + 'residence-piscine-soir.webp', cat: 'hebergement', fr: 'Détente au bord de la piscine, le soir', en: 'Relaxing by the pool in the evening' },
    { src: G + 'villa-visite-3-video.webp', video: 'video/galerie/villa-visite-3.mp4', cat: 'hebergement', fr: 'Piscine et salon de jardin', en: 'Pool and garden lounge' },
    { src: G + 'hassan-ii-fontaine-m.webp', full: G + 'hassan-ii-fontaine.webp', cat: 'villes', fr: 'Fontaine en zellige de la mosquée Hassan II', en: 'Zellige fountain at the Hassan II Mosque' },
    { src: 'img/souk-marrakech.webp', cat: 'villes', fr: 'Épices du souk de Marrakech', en: 'Spices in the Marrakech souk' },
    { src: G + 'appart-cuisine-3-m.webp', full: G + 'appart-cuisine-3.webp', cat: 'hebergement', fr: 'Cuisine équipée, avec lave-vaisselle', en: 'Fitted kitchen with dishwasher' },
    { src: G + 'appart2-salon-vert-m.webp', full: G + 'appart2-salon-vert.webp', cat: 'hebergement', fr: 'Salon avec canapé vert', en: 'Living room with green sofa' },
    { src: G + 'spectacle-feu-m.webp', full: G + 'spectacle-feu.webp', cat: 'desert', fr: 'Spectacle de feu au bivouac', en: 'Fire show at the camp' },
    { src: G + 'can-rencontre-m.webp', full: G + 'can-rencontre.webp', cat: 'can', fr: 'Rencontre avant le match', en: 'Meeting before the match' },
    { src: G + 'villa2-allee-m.webp', full: G + 'villa2-allee.webp', cat: 'hebergement', fr: 'Allée et parking de la villa', en: 'Villa driveway and parking' },
    { src: 'img/desert-liberte.webp', cat: 'desert', fr: 'Liberté dans le désert', en: 'Freedom in the desert' },
    { src: 'img/quad-agafay.webp', cat: 'activites', fr: 'Pause en quad à Agafay', en: 'Quad break in Agafay' },
    { src: G + 'appart2-coin-repas-m.webp', full: G + 'appart2-coin-repas.webp', cat: 'hebergement', fr: 'Coin repas', en: 'Dining nook' },
    { src: G + 'can-video-4.webp', video: 'video/galerie/can-4.mp4', cat: 'can', fr: 'Un match de la CAN depuis les tribunes', en: 'An AFCON match from the stands' },
    { src: 'img/svc-celebrer.webp', cat: 'villes', fr: 'Jemaa el-Fna à la nuit tombée', en: 'Jemaa el-Fna at nightfall' },
    { src: G + 'appart2-chambre-m.webp', full: G + 'appart2-chambre.webp', cat: 'hebergement', fr: 'Chambre cosy', en: 'Cosy bedroom' },
    { src: 'img/ville-fes.webp', cat: 'villes', fr: 'La médina de Fès', en: 'The Fez medina' },
    { src: 'img/ville-rabat.webp', cat: 'villes', fr: 'Tour Hassan, Rabat', en: 'Hassan Tower, Rabat' },
    { src: G + 'villa2-verger-m.webp', full: G + 'villa2-verger.webp', cat: 'hebergement', fr: 'Verger avec balançoire', en: 'Orchard with swing' },
    { src: 'img/ville-desert.webp', cat: 'desert', fr: 'Caravane dans les dunes', en: 'Caravan in the dunes' },
    { src: 'img/svc-activites.webp', cat: 'activites', fr: 'Sortie en quad entre amis', en: 'Quad ride with friends' },
    { src: G + 'villa2-vue-m.webp', full: G + 'villa2-vue.webp', cat: 'hebergement', fr: 'Vue sur la campagne et l’Atlas', en: 'View over the countryside and the Atlas' },
    { src: 'img/svc-transferts.webp', cat: 'services', fr: 'Notre véhicule pour vos transferts', en: 'Our vehicle for your transfers' },
    { src: G + 'villa-sanna-video.webp', video: 'video/galerie/villa-sanna.mp4', cat: 'hebergement', fr: 'Villa avec piscine chauffée et hammam, Marrakech', en: 'Villa with heated pool and hammam, Marrakech' },
  ];
  const CATS = [
    { id: 'all', fr: 'Tout', en: 'All' },
    { id: 'desert', fr: 'Désert et soirées', en: 'Desert and evenings' },
    { id: 'activites', fr: 'Activités', en: 'Activities' },
    { id: 'hebergement', fr: 'Hébergement', en: 'Accommodation' },
    { id: 'can', fr: 'CAN 2025', en: 'AFCON 2025' },
    { id: 'villes', fr: 'Villes', en: 'Cities' },
    { id: 'services', fr: 'Nos services', en: 'Our services' }
  ];
  const grille = document.getElementById('galerie-grille');
  const filtres = document.getElementById('galerie-filtres');
  if (!grille) return;
  const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  let filtre = 'all', vues = [], idx = 0, limite = 24;

  function render() {
    filtres.innerHTML = CATS.filter((c) => c.id === 'all' || PHOTOS.some((p) => p.cat === c.id))
      .map((c) => `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="${c.id === filtre}">${c[L()]}</button>`).join('');
    filtres.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => { filtre = b.dataset.cat; limite = 24; render(); }));
    vues = PHOTOS.filter((p) => filtre === 'all' || p.cat === filtre);
    const plus = document.getElementById('galerie-plus');
    if (plus) { plus.hidden = vues.length <= limite; plus.textContent = L() === 'en' ? `See more (${vues.length - limite})` : `Voir plus (${vues.length - limite})`; plus.onclick = () => { limite += 24; render(); }; }
    grille.innerHTML = vues.slice(0, limite).map((p, i) => `<figure class="g-item${p.video ? ' g-video' : ''}"><button type="button" data-i="${i}" aria-label="${p[L()]}"><img src="${p.src}" alt="${p[L()]}" loading="lazy">${p.video ? '<span class="g-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>' : ''}</button><figcaption>${p[L()]}</figcaption></figure>`).join('');
    grille.querySelectorAll('button[data-i]').forEach((b) => b.addEventListener('click', () => ouvrir(+b.dataset.i)));
  }

  /* Visionneuse */
  const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lb-img'), lbCap = document.getElementById('lb-cap');
  let dernierFocus = null;
  const lbVid = document.getElementById('lb-vid');
  function montrer() {
    const p = vues[idx];
    lbVid.pause();
    if (p.video) { lbImg.hidden = true; lbVid.hidden = false; lbVid.poster = p.src; lbVid.src = p.video; lbVid.play().catch(() => {}); }
    else { lbVid.hidden = true; lbVid.removeAttribute('src'); lbVid.load(); lbImg.hidden = false; lbImg.src = p.full || p.src; lbImg.alt = p[L()]; }
    lbCap.textContent = `${p[L()]} · ${idx + 1} / ${vues.length}`;
  }
  function ouvrir(i) { idx = i; dernierFocus = document.activeElement; montrer(); lb.hidden = false; document.body.style.overflow = 'hidden'; document.getElementById('lb-close').focus(); }
  function fermer() { lbVid.pause(); lb.hidden = true; document.body.style.overflow = ''; if (dernierFocus) dernierFocus.focus(); }
  const suiv = (d) => { idx = (idx + d + vues.length) % vues.length; montrer(); };
  document.getElementById('lb-close').addEventListener('click', fermer);
  document.getElementById('lb-prev').addEventListener('click', () => suiv(-1));
  document.getElementById('lb-next').addEventListener('click', () => suiv(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) fermer(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') fermer(); else if (e.key === 'ArrowRight') suiv(1); else if (e.key === 'ArrowLeft') suiv(-1);
  });
  let x0 = null;
  lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) suiv(dx < 0 ? 1 : -1); x0 = null; });

  document.addEventListener('langchange', render);
  render();
})();
