/* Articles du blog DI'ALLO Conciergerie.
   Ces articles servent de base. Quand le CRM publiera des articles dans Firebase
   (document public_site/blog), le site les affichera à la place de cette liste. */
window.BLOG_CATEGORIES = [
  { id: 'villes', fr: 'Villes et spécialités', en: 'Cities and specialities' },
  { id: 'decouvrir', fr: 'À découvrir', en: 'Places to discover' },
  { id: 'actualites', fr: 'Actualités du Maroc', en: 'Morocco news' },
  { id: 'evenements', fr: 'Événements touristiques', en: 'Tourist events' },
  { id: 'corporate', fr: 'Événements corporate', en: 'Corporate events' }
];

window.BLOG_ARTICLES = [
  {
    slug: 'halieutis-2027-agadir-salon-peche',
    cat: 'corporate',
    date: '2026-12-28',
    img: 'img/galerie/marina-agadir.webp',
    cover: { lieu: 'Halieutis 2027', region: { fr: 'Agadir · 28-31 janvier 2027', en: 'Agadir · 28-31 January 2027' } },
    title: {
      fr: 'Halieutis 2027 : le salon de la pêche et de l’aquaculture revient à Agadir',
      en: 'Halieutis 2027: the fishing and aquaculture show returns to Agadir'
    },
    excerpt: {
      fr: 'Du 28 au 31 janvier 2027, Agadir accueille la 8e édition d’Halieutis, avec près de 600 exposants venus de 59 pays. Nos repères pour préparer votre venue et profiter de la ville.',
      en: 'From 28 to 31 January 2027, Agadir hosts the 8th edition of Halieutis, with nearly 600 exhibitors from 59 countries. Our tips to plan your trip and make the most of the city.'
    },
    body: {
      fr: `<p>Fin janvier, Agadir devient le rendez-vous des professionnels de la mer. Armateurs, industriels de la transformation, aquaculteurs, chercheurs et délégations étrangères s'y retrouvent pour Halieutis, le grand salon marocain de la pêche maritime et de l'aquaculture. Une semaine qui se prépare dès maintenant.</p>
<h3>Un rendez-vous biennal devenu incontournable</h3>
<p>Organisé tous les deux ans par l'Association du Salon Halieutis, en lien avec le département de la Pêche maritime, le salon tiendra sa 8e édition du 28 au 31 janvier 2027 au parc des expositions d'Agadir. Le chemin parcouru est impressionnant : la première édition, en 2011, réunissait un peu plus de 200 exposants de 30 pays. Cette année, les organisateurs annoncent près de 600 exposants venus de 59 pays, dont 24 pays africains, et 95 % des surfaces étaient déjà réservées début décembre.</p>
<h3>Cinq halls et un thème d'actualité</h3>
<p>Le salon s'étend sur un site de 7 hectares, avec 20 000 m² de halls répartis en cinq espaces : institutionnel, valorisation et process, aquaculture, international, flotte et engins. Le thème retenu, « souveraineté alimentaire et durabilité des ressources halieutiques », sera au cœur de deux journées de conférences portées par un comité scientifique présidé par le directeur de l'Institut national de recherche halieutique, avec notamment des intervenants de la FAO.</p>
<h3>Rencontres d'affaires et nouveautés</h3>
<p>Nouveauté de cette édition : une application permettra de repérer les exposants, de consulter le programme et de planifier ses rendez-vous B2B. Un espace extérieur dédié aux rencontres, un food court et un village des enfants consacré à la protection des océans complètent le parcours. Un conseil : fixez vos rendez-vous avant d'arriver, les agendas se remplissent vite.</p>
<h3>Agadir après le salon</h3>
<p>En janvier, Agadir profite d'un hiver doux et souvent ensoleillé. Entre deux journées de salon, offrez-vous une promenade sur la corniche ou à la marina, un dîner de poisson frais près du port, la montée à la kasbah d'Agadir Oufella pour le coucher de soleil, ou une escapade vers les plages de Taghazout et la vallée du Paradis, dans l'arrière-pays.</p>
<h3>Notre conseil</h3>
<p>Pendant un salon de cette ampleur, les hôtels d'Agadir affichent vite complet : mieux vaut réserver dès maintenant. DI'ALLO Conciergerie s'occupe de votre hébergement, de vos transferts depuis l'aéroport d'Agadir-Al Massira, d'un chauffeur à disposition pour vos navettes vers le parc des expositions et vos rendez-vous, et peut organiser un dîner d'affaires ou une sortie pour vos invités. Que vous veniez seul ou en délégation, écrivez-nous : nous préparons votre séjour sur mesure.</p>`,
      en: `<p>At the end of January, Agadir becomes the meeting point for seafood and marine professionals. Shipowners, processors, fish farmers, researchers and foreign delegations gather there for Halieutis, Morocco's major show for sea fishing and aquaculture. It is a week worth preparing for right now.</p>
<h3>A biennial event that has become a must</h3>
<p>Held every two years by the Halieutis Show Association, together with Morocco's maritime fisheries department, the show will hold its 8th edition from 28 to 31 January 2027 at the Agadir exhibition centre. It has come a long way: the first edition, in 2011, brought together just over 200 exhibitors from 30 countries. This time, the organisers announce nearly 600 exhibitors from 59 countries, including 24 African nations, and 95% of the exhibition space was already booked in early December.</p>
<h3>Five halls and a timely theme</h3>
<p>The show covers a 7-hectare site, with 20,000 m² of halls split into five areas: institutional, processing and added value, aquaculture, international, and fleet and gear. The chosen theme, "food sovereignty and the sustainability of fishery resources", will be at the heart of two days of conferences led by a scientific committee chaired by the head of the National Institute for Fisheries Research, with speakers from the FAO among others.</p>
<h3>Business meetings and what's new</h3>
<p>New this year: an app will let you locate exhibitors, browse the programme and schedule your B2B meetings. An outdoor networking area, a food court and a children's village devoted to ocean protection round off the visit. Our tip: book your meetings before you arrive, as diaries fill up fast.</p>
<h3>Agadir beyond the show</h3>
<p>In January, Agadir enjoys a mild and often sunny winter. Between two days at the show, treat yourself to a stroll along the seafront or the marina, a fresh fish dinner near the port, the climb to the Agadir Oufella kasbah at sunset, or a trip to the beaches of Taghazout and to Paradise Valley in the hinterland.</p>
<h3>Our advice</h3>
<p>During a show of this size, Agadir's hotels fill up quickly, so it is best to book now. DI'ALLO Conciergerie takes care of your accommodation, your transfers from Agadir-Al Massira airport, a private driver for your shuttles to the exhibition centre and your meetings, and can arrange a business dinner or an outing for your guests. Whether you are coming alone or as a delegation, get in touch: we will tailor your stay.</p>`
    },
    sources: [
      { label: 'Salon Halieutis, site officiel (8e édition, 28-31 janvier 2027)', url: 'https://www.salonhalieutis.com/' },
      { label: 'Le Desk, le salon Halieutis du 28 au 31 janvier 2027', url: 'https://ledesk.ma/2026/12/09/le-salon-halieutis-aura-lieu-du-28-au-31-janvier-2027-a-agadir/' },
      { label: 'Finances News Hebdo, Halieutis 2027 à Agadir', url: 'https://fnh.ma/articles/halieutis-2027-agadir-prepare-une-8e-edition-record-autour-de-la-souverainete-alimentaire' },
      { label: 'La Vie éco, 585 exposants de 59 pays', url: 'https://www.lavieeco.com/affaires/halieutis-2027-agadir-accueillera-585-exposants-issus-de-59-pays' }
    ]
  },
  {
    slug: 'voyager-maroc-ramadan-2027',
    cat: 'actualites',
    date: '2026-12-09',
    img: 'img/galerie/koutoubia-soir.webp',
    cover: { lieu: 'Ramadan 2027', region: { fr: 'Maroc · Février-mars 2027', en: 'Morocco · February-March 2027' } },
    title: {
      fr: 'Ramadan 2027 au Maroc : dates, nouveautés et conseils pour bien voyager',
      en: 'Ramadan 2027 in Morocco: dates, what\'s new and tips for travellers'
    },
    excerpt: {
      fr: 'Le Ramadan devrait commencer autour du 8 février 2027, et pour la première fois depuis des années sans changement d\'heure. Voici comment profiter de ce mois si particulier au Maroc.',
      en: 'Ramadan should begin around 8 February 2027, and for the first time in years without a clock change. Here is how to enjoy this very special month in Morocco.'
    },
    body: {
      fr: '<p>Le mois sacré du Ramadan approche. Faut-il éviter le Maroc à cette période ? Bien au contraire : avec quelques repères, c\'est une façon unique de découvrir le pays et l\'hospitalité marocaine.</p>\n<h3>Quand tombe le Ramadan 2027 ?</h3>\n<p>D\'après les calculs astronomiques, le premier jour du Ramadan 1448 devrait être le lundi 8 février 2027, ou le mardi 9 si le croissant de lune n\'est pas observé la veille au soir. Le mois dure 29 ou 30 jours : l\'Aïd el-Fitr est donc attendu vers le 9 ou le 10 mars. Les dates officielles sont annoncées par le ministère des Habous et des Affaires islamiques, la veille au soir.</p>\n<h3>Nouveauté : plus de changement d\'heure</h3>\n<p>Pendant huit ans, le Maroc a vécu à l\'heure GMT+1 et reculait ses horloges d\'une heure le temps du Ramadan, ce qui obligeait à recalculer horaires de vols, transferts et rendez-vous. Depuis le 20 septembre 2026, le pays est revenu à l\'heure GMT toute l\'année. Le Ramadan 2027 se déroulera donc sans changement d\'heure : un casse-tête de moins pour organiser votre séjour.</p>\n<h3>Vos journées pendant le jeûne</h3>\n<p>En journée, la vie tourne au ralenti, surtout l\'après-midi. Dans les grandes villes comme Casablanca, Marrakech, Rabat ou Essaouira, les hôtels et de nombreux restaurants continuent de servir les voyageurs. Sur les routes du Sud, certaines haltes ferment : un chauffeur qui connaît les adresses ouvertes fait alors toute la différence. Sites et commerces restent accessibles, avec des horaires parfois décalés. Par respect, évitez de manger ou de fumer ostensiblement dans la rue ; boire discrètement un peu d\'eau ne pose pas de problème. Enfin, la vente d\'alcool est souvent interrompue dans les commerces pendant le mois sacré, à Fès par exemple : renseignez-vous auprès de votre hébergement.</p>\n<h3>Les soirées, le plus beau moment</h3>\n<p>Au coucher du soleil, l\'appel à la prière annonce le ftour, la rupture du jeûne. Les rues se vident quelques minutes, le temps de partager la harira, les dattes, les chebakia au miel et le thé à la menthe. Puis tout s\'anime : familles en promenade, cafés pleins, médinas illuminées tard dans la nuit. Vers la fin du mois, la 27e nuit, appelée Nuit du Destin, est vécue avec une ferveur toute particulière.</p>\n<h3>L\'Aïd el-Fitr et les trajets</h3>\n<p>L\'Aïd el-Fitr, qui clôt le Ramadan, est une grande fête de famille : nouvelles tenues, pâtisseries et visites aux proches. Les jours qui précèdent, beaucoup de Marocains rentrent chez les leurs : trains, cars et routes sont très chargés, et de nombreux commerces ferment le jour de la fête. Mieux vaut réserver ses trajets à l\'avance.</p>\n<h3>Notre conseil</h3>\n<p>Voyager pendant le Ramadan demande simplement un peu d\'anticipation. Choisissez un hébergement qui sert les repas en journée, évitez de prévoir un trajet à l\'heure du ftour, quand il devient difficile de trouver un taxi, et réservez tôt si vous visez la période de l\'Aïd. Chez DI\'ALLO, nous adaptons votre programme au rythme du mois sacré : riad ou appartement bien situé, transferts depuis l\'aéroport, chauffeur qui connaît les haltes ouvertes, et, si vous le souhaitez, un ftour traditionnel organisé pour vous. Dites-nous vos dates, nous nous occupons du reste.</p>',
      en: '<p>The holy month of Ramadan is approaching. Should you avoid Morocco at that time? Quite the opposite: with a few pointers, it is a unique way to discover the country and Moroccan hospitality.</p>\n<h3>When is Ramadan 2027?</h3>\n<p>According to astronomical calculations, the first day of Ramadan 1448 should be Monday 8 February 2027, or Tuesday 9 February if the crescent moon is not sighted the evening before. The month lasts 29 or 30 days, so Eid al-Fitr is expected around 9 or 10 March. The official dates are announced by the Ministry of Habous and Islamic Affairs the evening before.</p>\n<h3>What\'s new: no more clock change</h3>\n<p>For eight years, Morocco lived on GMT+1 and turned its clocks back by one hour for Ramadan, which meant recalculating flight times, transfers and appointments. Since 20 September 2026, the country has returned to GMT all year round. Ramadan 2027 will therefore take place without any clock change: one less headache when planning your stay.</p>\n<h3>Your days during the fast</h3>\n<p>During the day, life slows down, especially in the afternoon. In large cities such as Casablanca, Marrakech, Rabat or Essaouira, hotels and many restaurants keep serving travellers. On the roads of the south, some roadside stops close: a driver who knows which places are open makes all the difference. Sites and shops remain open, sometimes with adjusted hours. Out of respect, avoid eating or smoking openly in the street; discreetly sipping some water is not a problem. Finally, alcohol sales are often suspended in shops during the holy month, in Fez for example: check with your accommodation.</p>\n<h3>The evenings, the best moment</h3>\n<p>At sunset, the call to prayer announces ftour, the breaking of the fast. The streets empty for a few minutes while people share harira soup, dates, honey-coated chebakia and mint tea. Then everything comes alive: families out for a stroll, busy cafés and medinas lit up late into the night. Towards the end of the month, the 27th night, known as the Night of Destiny, is observed with special fervour.</p>\n<h3>Eid al-Fitr and getting around</h3>\n<p>Eid al-Fitr, which marks the end of Ramadan, is a big family celebration: new outfits, pastries and visits to relatives. In the days before, many Moroccans travel home: trains, coaches and roads are very busy, and many shops close on the day itself. It is best to book your journeys in advance.</p>\n<h3>Our advice</h3>\n<p>Travelling during Ramadan simply takes a little planning. Choose accommodation that serves meals during the day, avoid scheduling a journey at ftour time, when taxis become hard to find, and book early if you are aiming for the Eid period. At DI\'ALLO, we adapt your programme to the rhythm of the holy month: a well-located riad or apartment, airport transfers, a driver who knows which stops are open, and, if you wish, a traditional ftour arranged for you. Tell us your dates and we will take care of the rest.</p>'
    },
    sources: [
      { label: 'Wafir, dates prévues du Ramadan 2027 et de l’Aïd al-Fitr', url: 'https://wafir.ma/fr/guide/ramadan-2027-maroc-dates-aid-al-fitr-budget' },
      { label: 'Hespress, retour à l’heure GMT au 20 septembre 2026', url: 'https://fr.hespress.com/480202-maroc-le-retour-a-lheure-gmt-officiellement-acte-a-partir-du-20-septembre.html' },
      { label: 'Bladi, le Maroc abandonne GMT+1', url: 'https://www.bladi.net/maroc-abandonne-gmt-huit-va-changer-nuit,123861.html' },
      { label: 'Voyageurs du Monde, voyager au Maroc pendant le Ramadan', url: 'https://www.voyageursdumonde.fr/voyage-sur-mesure/magazine-voyage/voyager-au-maroc-pendant-le-ramadan-les-reponses-a-vos-questions' }
    ]
  },
  {
    slug: 'chefchaouen-en-hiver-perle-bleue-du-rif',
    cat: 'villes',
    date: '2026-12-02',
    img: 'img/galerie/chefchaouen.webp',
    cover: { lieu: 'Chefchaouen', region: { fr: 'Montagnes du Rif · La perle bleue', en: 'Rif Mountains · The blue pearl' } },
    title: {
      fr: 'Chefchaouen en hiver : la perle bleue du Rif, au calme',
      en: 'Chefchaouen in winter: the blue pearl of the Rif, without the crowds'
    },
    excerpt: {
      fr: 'Ruelles bleues sans la foule, soirées au coin du feu et randonnées vers Akchour : l’hiver est une belle saison pour découvrir Chefchaouen autrement.',
      en: 'Blue alleys without the crowds, cosy evenings and hikes towards Akchour: winter is a lovely season to see Chefchaouen in a different light.'
    },
    body: {
      fr: `<p>Accrochée aux montagnes du Rif, Chefchaouen est l'une des villes les plus photographiées du Maroc. Fondée en 1471 par Ali Ben Rachid comme une petite forteresse, elle séduit aujourd'hui par ses ruelles peintes de toutes les nuances de bleu. Et si vous la découvriez en hiver ?</p>
<h3>Pourquoi venir en hiver</h3>
<p>De décembre à février, les groupes se font plus rares et la médina retrouve son rythme tranquille. Les journées sont fraîches, autour de 15 °C en moyenne, souvent lumineuses entre deux averses, et les soirées sont froides. C'est le moment idéal pour flâner sans se presser, prendre ses photos sans la foule et profiter d'un riad chaleureux une fois la nuit tombée.</p>
<h3>Se perdre dans la médina bleue</h3>
<p>Le cœur de la ville bat sur la place Outa el-Hammam, bordée par la Grande Mosquée et par la kasbah. Cette ancienne citadelle en pisé abrite un petit musée et un jardin, et ses tours offrent une jolie vue sur les toits. Pourquoi tout ce bleu ? Les explications varient selon les habitants. Le mieux reste de monter et descendre les ruelles au hasard, entre portes ornées, escaliers et boutiques d'artisans.</p>
<h3>Ras El Maa et la mosquée espagnole</h3>
<p>Juste à l'est de la médina, la source de Ras El Maa alimentait autrefois la ville : on y voit encore un vieux moulin et un petit pont. De là, un sentier grimpe en une demi-heure environ jusqu'à la mosquée espagnole, construite dans les années 1920 sur la colline. Aujourd'hui inutilisée, elle est devenue le belvédère préféré des visiteurs pour admirer le coucher de soleil sur la ville bleue.</p>
<h3>Akchour et le parc de Talassemtane</h3>
<p>La ville est la porte d'entrée du parc national de Talassemtane, environ 580 km² de montagnes, de gorges et de forêts. À moins d'une heure de route, Akchour est le départ des randonnées vers ses cascades et vers le Pont de Dieu, une arche naturelle au-dessus de la rivière. En hiver, l'eau est abondante et les paysages très verts, mais les passages en bord de rivière peuvent devenir glissants après la pluie : partez bien chaussé, de préférence avec un guide.</p>
<h3>Que goûter et que rapporter</h3>
<p>Ne repartez pas sans goûter le jben, le fromage frais de chèvre de la région, servi au petit-déjeuner avec de l'huile d'olive et du pain ou des msemen. Par temps frais, une bissara, la soupe de fèves bien chaude, fait toujours plaisir. Côté souvenirs, la médina regorge de tissages et de couvertures en laine du Rif.</p>
<h3>Notre conseil</h3>
<p>Chefchaouen se trouve à un peu plus de deux heures de Tanger et à moins de quatre heures de Fès : elle s'intègre facilement à un circuit dans le nord du Maroc. Prévoyez au moins deux nuits pour profiter de la médina et d'Akchour, et emportez une veste chaude et de bonnes chaussures. Nous organisons votre chauffeur depuis Tanger, Fès ou Casablanca, réservons un riad confortable et chauffé, et vous trouvons un guide pour la randonnée. Dites-nous vos dates, nous construisons le séjour.</p>`,
      en: `<p>Clinging to the Rif Mountains, Chefchaouen is one of the most photographed towns in Morocco. Founded in 1471 by Ali Ben Rachid as a small fortress, it now charms visitors with its alleys painted in every shade of blue. Why not discover it in winter?</p>
<h3>Why come in winter</h3>
<p>From December to February, tour groups thin out and the medina slips back into its quiet rhythm. Days are cool, around 15 °C on average, often bright between showers, and evenings are cold. It is the perfect time to wander at your own pace, take photos without the crowds and enjoy a cosy riad once night falls.</p>
<h3>Getting lost in the blue medina</h3>
<p>The heart of town is Outa el-Hammam square, lined by the Great Mosque and the kasbah. This old rammed-earth citadel houses a small museum and a garden, and its towers offer a lovely view over the rooftops. Why all the blue? Explanations vary depending on who you ask. The best plan is to wander up and down the alleys, between decorated doors, stairways and craft shops.</p>
<h3>Ras El Maa and the Spanish Mosque</h3>
<p>Just east of the medina, the Ras El Maa spring once supplied the town with water: an old mill and a small bridge still stand there. From there, a path climbs for about half an hour to the Spanish Mosque, built in the 1920s on the hillside. No longer in use, it has become visitors' favourite viewpoint for watching the sun set over the blue town.</p>
<h3>Akchour and Talassemtane National Park</h3>
<p>The town is the gateway to Talassemtane National Park, some 580 km² of mountains, gorges and forests. Less than an hour's drive away, Akchour is the starting point for hikes to its waterfalls and to God's Bridge, a natural arch above the river. In winter the water is plentiful and the landscape very green, but riverside paths can become slippery after rain: wear good shoes and ideally go with a guide.</p>
<h3>What to taste and take home</h3>
<p>Don't leave without tasting jben, the region's fresh goat's cheese, served at breakfast with olive oil and bread or msemen. On a chilly day, a hot bowl of bissara, the broad bean soup, always hits the spot. For souvenirs, the medina is full of weaving and wool blankets from the Rif.</p>
<h3>Our tip</h3>
<p>Chefchaouen is a little over two hours from Tangier and under four hours from Fez, so it fits easily into a tour of northern Morocco. Allow at least two nights to enjoy both the medina and Akchour, and pack a warm jacket and good shoes. We arrange your driver from Tangier, Fez or Casablanca, book a comfortable heated riad and find you a guide for the hike. Tell us your dates and we will build your stay.</p>`
    },
    sources: [
      { label: 'Wikipédia, Chefchaouen (histoire, médina, Ras El Maa)', url: 'https://en.wikipedia.org/wiki/Chefchaouen' },
      { label: 'Lonely Planet, parc national de Talassemtane', url: 'https://www.lonelyplanet.com/destinations/morocco/talassemtane-national-park' },
      { label: 'Fondation Slow Food, le jben de chèvre de Chefchaouen', url: 'https://www.fondazioneslowfood.com/en/ark-of-taste-slow-food/chefchaouen-goats-jben/' },
      { label: 'Kimkim, se rendre à Chefchaouen', url: 'https://kimkim.com/ab/getting-to-chefchaouen' }
    ]
  },
  {
    slug: 'reveillon-2027-maroc-desert-medina-ocean',
    cat: 'evenements',
    date: '2026-11-30',
    img: 'img/galerie/feu-pleine-lune.webp',
    title: {
      fr: 'Réveillon 2027 au Maroc : désert, médina ou océan ?',
      en: 'New Year’s Eve 2027 in Morocco: desert, medina or ocean?'
    },
    excerpt: {
      fr: 'Le 31 décembre tombe un jeudi : un long week-end parfait pour fêter la nouvelle année sous les étoiles d’Agafay, dans un riad de Marrakech ou au soleil d’Agadir.',
      en: '31 December falls on a Thursday: a perfect long weekend to see in the new year under the Agafay stars, in a Marrakech riad or in the Agadir sunshine.'
    },
    body: {
      fr: `<p>Cette année, le 31 décembre tombe un jeudi. Avec le 1er janvier férié, beaucoup de voyageurs en profitent pour s'offrir un long week-end au Maroc. Trois ambiances s'offrent à vous.</p>
<h3>Dans le désert d'Agafay, à 40 minutes de Marrakech</h3>
<p>C'est la formule la plus demandée : un dîner sous tente, de la musique, un spectacle autour du feu et un ciel plein d'étoiles, sans faire des heures de route. On part en fin d'après-midi pour admirer le dernier coucher de soleil de l'année, et l'on peut dormir sur place ou rentrer à Marrakech dans la nuit.</p>
<h3>Au cœur du Sahara, pour les plus aventuriers</h3>
<p>Merzouga (dunes de l'Erg Chebbi) ou l'Erg Chegaga demandent plusieurs jours de route depuis Marrakech, mais le réveillon y prend une autre dimension : silence total, grandes dunes et lever de soleil du 1er janvier sur le sable. Comptez au moins trois à quatre jours.</p>
<h3>En ville, entre riads et rooftops</h3>
<p>Marrakech vit une vraie ambiance de fête : restaurants, rooftops, dîners dans les riads et animation autour de Jemaa el-Fna. En décembre, les journées restent douces, autour de 18 à 20 °C. Casablanca, Rabat ou Essaouira offrent aussi de belles soirées, plus calmes.</p>
<h3>Au soleil, à Agadir</h3>
<p>Pour fêter la nouvelle année en profitant de la plage l'après-midi, Agadir reste la ville la plus douce du pays en hiver, avec plus de 20 °C en journée.</p>
<h3>Notre conseil</h3>
<p>Les camps d'Agafay, les riads et les vols se remplissent dès la mi-décembre, et les prix montent à l'approche du 31. Habillez-vous chaudement pour la soirée dans le désert : les nuits peuvent descendre près de 0 °C. Dites-nous quelle ambiance vous tente : nous réservons le camp ou le restaurant, l'hébergement et les transferts aller-retour.</p>`,
      en: `<p>This year, 31 December falls on a Thursday. With 1 January a public holiday, many travellers treat themselves to a long weekend in Morocco. There are three moods to choose from.</p>
<h3>In the Agafay desert, 40 minutes from Marrakech</h3>
<p>This is the most popular option: dinner in a tent, music, a show around the fire and a sky full of stars, without hours on the road. Leave in the late afternoon to watch the last sunset of the year, then sleep at the camp or head back to Marrakech during the night.</p>
<h3>Deep in the Sahara, for the more adventurous</h3>
<p>Merzouga (the Erg Chebbi dunes) or Erg Chegaga take several days on the road from Marrakech, but New Year's Eve there is something else: total silence, towering dunes and the first sunrise of the year over the sand. Allow at least three to four days.</p>
<h3>In town, between riads and rooftops</h3>
<p>Marrakech has a real party atmosphere: restaurants, rooftops, dinners in riads and the buzz around Jemaa el-Fna. In December, days stay mild, around 18 to 20 °C. Casablanca, Rabat and Essaouira also offer lovely, quieter evenings.</p>
<h3>In the sun, in Agadir</h3>
<p>If you want an afternoon on the beach before the countdown, Agadir is the mildest city in the country in winter, with daytime temperatures above 20 °C.</p>
<h3>Our tip</h3>
<p>Agafay camps, riads and flights fill up from mid-December, and prices rise as the 31st approaches. Dress warmly for the desert evening: nights can drop close to 0 °C. Tell us which mood appeals to you: we book the camp or restaurant, your accommodation and return transfers.</p>`
    },
    sources: [
      { label: 'TourMaG, réveillon et fêtes de fin d’année au Maroc', url: 'https://www.tourmag.com/Reveillon-et-fetes-de-fin-d-annee-au-Maroc-entre-desert-montagnes-et-magie-de-Marrakech_a131680.html' },
      { label: 'La Vie éco, destinations du Nouvel An', url: 'https://www.lavieeco.com/affaires/hors-cadre/nouvel-an-ces-destinations-pour-changer-lannee-autrement/' }
    ]
  },
  {
    slug: 'maroc-en-hiver-ou-trouver-le-soleil',
    cat: 'decouvrir',
    date: '2026-11-29',
    img: 'https://images.pexels.com/photos/30557503/pexels-photo-30557503.jpeg?auto=compress&cs=tinysrgb&w=1400',
    cover: { lieu: 'Agadir · Dakhla', region: { fr: 'Le soleil d’hiver au Maroc', en: 'Winter sun in Morocco' } },
    title: {
      fr: 'Le Maroc en hiver : où trouver le soleil de décembre à février',
      en: 'Morocco in winter: where to find the sun from December to February'
    },
    excerpt: {
      fr: 'Plus de 20 °C à Agadir et à Dakhla, des journées douces à Marrakech : le Maroc reste une valeur sûre quand l’Europe grelotte.',
      en: 'Over 20 °C in Agadir and Dakhla, mild days in Marrakech: Morocco is a safe bet when Europe is shivering.'
    },
    body: {
      fr: `<p>À quelques heures de vol de Paris, Bruxelles ou Dakar, le Maroc garde un climat doux une bonne partie de l'hiver. Encore faut-il choisir la bonne région.</p>
<h3>Agadir, la valeur sûre</h3>
<p>Protégée par l'Atlas, Agadir affiche environ 21 à 23 °C l'après-midi en décembre, avec peu de pluie. Matins et soirées restent frais (10 à 14 °C) : prévoyez une veste. Idéal pour marcher sur la corniche, profiter de la marina et rayonner vers Taghazout, Paradise Valley ou Aglou.</p>
<h3>Dakhla, le soleil presque garanti</h3>
<p>Plus au sud, Dakhla connaît des journées de 19 à 23 °C et presque pas de pluie en décembre. Sa lagune est une référence mondiale du kitesurf, et le vent y souffle une grande partie de l'année. Un séjour à part, à combiner avec un vol direct depuis Casablanca.</p>
<h3>Marrakech, douce le jour</h3>
<p>À Marrakech, les journées tournent autour de 18 à 20 °C, souvent sous un grand ciel bleu. C'est la bonne saison pour visiter les palais, les jardins et la médina sans la chaleur de l'été. Les nuits sont fraîches : choisissez un riad bien chauffé.</p>
<h3>Le désert, à condition de bien s'équiper</h3>
<p>Agafay ou Merzouga se visitent très bien en hiver : journées agréables, ciel limpide pour les étoiles. En revanche, les nuits peuvent approcher 0 °C : bonnet et polaire sont indispensables.</p>
<h3>À éviter si vous cherchez la chaleur</h3>
<p>Le Moyen et le Haut Atlas (Ifrane, Azrou, Imlil) sont froids, souvent enneigés. Parfait pour voir la neige, beaucoup moins pour bronzer !</p>
<p>Vous hésitez entre plusieurs villes ? Dites-nous vos dates et vos envies : nous vous proposons l'itinéraire le plus ensoleillé, avec l'hébergement et les transferts.</p>`,
      en: `<p>Just a few hours' flight from Paris, Brussels or Dakar, Morocco stays mild for much of the winter. You simply need to pick the right region.</p>
<h3>Agadir, the safe bet</h3>
<p>Sheltered by the Atlas, Agadir sees around 21 to 23 °C in the afternoon in December, with little rain. Mornings and evenings stay cool (10 to 14 °C), so bring a jacket. Ideal for strolling the seafront, enjoying the marina and exploring Taghazout, Paradise Valley or Aglou.</p>
<h3>Dakhla, almost guaranteed sunshine</h3>
<p>Further south, Dakhla enjoys days of 19 to 23 °C and almost no rain in December. Its lagoon is a world-famous kitesurfing spot, with wind for much of the year. A trip of its own, easy to reach with a direct flight from Casablanca.</p>
<h3>Marrakech, mild by day</h3>
<p>In Marrakech, days hover around 18 to 20 °C, often under clear blue skies. It is the right season to visit the palaces, gardens and medina without the summer heat. Nights are cool, so choose a well-heated riad.</p>
<h3>The desert, if you come prepared</h3>
<p>Agafay and Merzouga are lovely in winter: pleasant days and crystal-clear skies for stargazing. Nights, however, can approach 0 °C, so a hat and a fleece are essential.</p>
<h3>Avoid if you want warmth</h3>
<p>The Middle and High Atlas (Ifrane, Azrou, Imlil) are cold and often snowy. Perfect for seeing snow, much less so for a tan!</p>
<p>Torn between several cities? Tell us your dates and what you enjoy: we will suggest the sunniest itinerary, with accommodation and transfers.</p>`
    },
    sources: [
      { label: 'Holafly, Agadir en décembre', url: 'https://esim.holafly.com/fr/conseils-voyage/agadir-decembre/' },
      { label: 'Où et quand, Dakhla en décembre', url: 'https://www.ou-et-quand.net/partir/quand/afrique/maroc/dakhla/mois/decembre/' },
      { label: 'Airalo, partir au Maroc en décembre', url: 'https://www.airalo.com/fr/blog/partir-au-maroc-en-decembre' },
      { label: 'Photo : Moussa Idrissi, Pexels', url: 'https://www.pexels.com/photo/sunny-day-at-agadir-beach-with-visitors-30557503/' }
    ]
  },
  {
    slug: 'neige-maroc-ifrane-michlifen-oukaimeden',
    cat: 'decouvrir',
    date: '2026-11-28',
    img: 'https://images.pexels.com/photos/29801781/pexels-photo-29801781.jpeg?auto=compress&cs=tinysrgb&w=1400',
    cover: { lieu: 'Ifrane', region: { fr: 'Moyen Atlas · La neige au Maroc', en: 'Middle Atlas · Snow in Morocco' } },
    title: {
      fr: 'De la neige au Maroc ? Ifrane, Michlifen et Oukaïmeden',
      en: 'Snow in Morocco? Ifrane, Michlifen and Oukaïmeden'
    },
    excerpt: {
      fr: 'Forêts de cèdres sous la neige, luge et premières glissades : le Maroc a aussi son visage d’hiver, à quelques heures de Fès ou de Marrakech.',
      en: 'Snow-covered cedar forests, sledging and first slides: Morocco has a winter face too, a few hours from Fez or Marrakech.'
    },
    body: {
      fr: `<p>Beaucoup de nos clients sont surpris de l'apprendre : on peut toucher la neige au Maroc. De décembre à mars, avec un pic en janvier et février, le Moyen et le Haut Atlas se couvrent de blanc et attirent familles et curieux venus de tout le pays.</p>
<h3>Ifrane, « la petite Suisse »</h3>
<p>Construite dans les années 1930 comme station d'altitude, Ifrane surprend avec ses toits pentus, ses parcs et ses rues très propres. Sous la neige, la ville prend un air alpin. À environ une heure de Fès, elle se visite facilement à la journée.</p>
<h3>Michlifen et la forêt d'Azrou</h3>
<p>À quelques kilomètres d'Ifrane, Michlifen est une petite station : peu de remontées, mais un décor superbe au milieu des cèdres. Tout près, la forêt de cèdres d'Azrou abrite les singes magots, que l'on aperçoit souvent au bord de la route.</p>
<h3>Oukaïmeden, la haute montagne près de Marrakech</h3>
<p>Perchée vers 2 600 m d'altitude, à environ 75 km de Marrakech, Oukaïmeden est la plus haute station de ski d'Afrique. Elle est en pleine modernisation : un nouveau programme, confié en 2026 au français Poma, vise à en faire une destination ouverte toute l'année. L'enneigement varie beaucoup d'un hiver à l'autre : avant de partir skier, nous vérifions pour vous la neige et les remontées ouvertes. Même sans ski, luge, balades et cafés de montagne font une très belle journée.</p>
<h3>Bien préparer sa sortie</h3>
<p>Prévoyez des vêtements chauds et des chaussures adaptées. Les routes de montagne peuvent être fermées après de fortes chutes de neige : mieux vaut partir avec un chauffeur qui connaît la région. Nous organisons l'excursion à la journée depuis Fès ou Marrakech, ou un séjour de deux jours avec une nuit en chalet ou en hôtel.</p>`,
      en: `<p>Many of our clients are surprised to learn it: you can play in the snow in Morocco. From December to March, peaking in January and February, the Middle and High Atlas turn white and draw families and the curious from all over the country.</p>
<h3>Ifrane, the "little Switzerland"</h3>
<p>Built in the 1930s as a mountain resort, Ifrane surprises visitors with its steep roofs, parks and spotless streets. Under the snow, the town looks almost Alpine. About an hour from Fez, it makes an easy day trip.</p>
<h3>Michlifen and the Azrou forest</h3>
<p>A few kilometres from Ifrane, Michlifen is a small resort: only a few lifts, but a stunning setting among the cedars. Nearby, the Azrou cedar forest is home to Barbary macaques, often spotted by the roadside.</p>
<h3>Oukaïmeden, high mountains near Marrakech</h3>
<p>Perched at around 2,600 m, about 75 km from Marrakech, Oukaïmeden is Africa's highest ski resort. It is being modernised: a new programme, awarded in 2026 to the French company Poma, aims to make it a year-round destination. Snow cover varies a lot from one winter to the next, so before you go skiing we check the snow and which lifts are open. Even without skiing, sledging, walks and mountain cafés make for a great day out.</p>
<h3>Planning your trip</h3>
<p>Bring warm clothes and suitable shoes. Mountain roads can close after heavy snowfall, so it is best to travel with a driver who knows the area. We organise day trips from Fez or Marrakech, or a two-day stay with a night in a chalet or hotel.</p>`
    },
    sources: [
      { label: 'TelQuel, six destinations marocaines sous la neige', url: 'https://telquel.ma/2026/01/20/cap-sur-la-neige-six-destinations-marocaines-a-redecouvrir_1971300' },
      { label: 'Médias24, la transformation d’Oukaïmeden confiée à Poma', url: 'https://medias24.com/2026/06/25/la-transformation-de-la-station-de-loukaimeden-enfin-attribuee-au-francais-poma-sas-pour-11737-mdh-1708255/' },
      { label: 'Le Matin, premières neiges à Oukaïmeden et Michlifen', url: 'https://lematin.ma/regions/oukaimeden-michlifen-boulemane-premieres-neiges-premiers-visiteurs/318680' },
      { label: 'Photo : Moussa Idrissi, Pexels', url: 'https://www.pexels.com/photo/charming-snow-covered-house-in-ifrane-morocco-29801781/' }
    ]
  },
  {
    slug: 'yennayer-2977-nouvel-an-amazigh',
    cat: 'actualites',
    date: '2026-11-27',
    img: 'img/galerie/ait-ben-haddou.webp',
    title: {
      fr: 'Yennayer 2977 : le Nouvel An amazigh, le 14 janvier',
      en: 'Yennayer 2977: the Amazigh New Year on 14 January'
    },
    excerpt: {
      fr: 'Jour férié depuis 2024, Yennayer se fête en famille autour de la tagoula et de son noyau porte-bonheur. En 2027, il tombe un jeudi.',
      en: 'A public holiday since 2024, Yennayer is celebrated with family around tagoula and its lucky date pit. In 2027 it falls on a Thursday.'
    },
    body: {
      fr: `<p>Le 14 janvier, le Maroc fête Id Yennayer, le Nouvel An amazigh. Le jeudi 14 janvier 2027 marquera l'entrée dans l'année 2977 du calendrier amazigh. Cette fête liée aux cycles agricoles est un jour férié et payé depuis 2024, après une décision royale de mai 2023.</p>
<h3>Une fête de la terre et du partage</h3>
<p>Yennayer célèbre la nouvelle saison agricole et l'espoir de bonnes récoltes. On se souhaite « Asseggas ameggaz » (bonne année) et, selon la tradition, on laisse la table bien garnie pour que l'abondance dure toute l'année.</p>
<h3>La tagoula et son noyau porte-bonheur</h3>
<p>Le plat phare est la tagoula, une bouillie d'orge ou de maïs servie avec du smen (beurre clarifié), de l'huile d'argan ou d'olive et du miel. On y cache un noyau de datte, parfois une amande : celui qui le trouve est promis à une année chanceuse. Dans la région de Tafraout, on prépare aussi l'ourkimen, un plat de légumineuses et de céréales mijoté toute la nuit.</p>
<h3>Où vivre Yennayer ?</h3>
<p>La fête est particulièrement vivante dans le Souss, autour d'Agadir et de Tiznit, ainsi que dans l'Atlas. Concerts, marchés artisanaux et animations s'y organisent souvent, et de nombreux restaurants proposent des menus spéciaux.</p>
<h3>Notre conseil</h3>
<p>Un séjour à Agadir mi-janvier permet de combiner soleil d'hiver et découverte de cette tradition. Nous pouvons vous organiser un repas de Yennayer chez l'habitant ou dans une maison d'hôtes, avec les transferts.</p>`,
      en: `<p>On 14 January, Morocco celebrates Id Yennayer, the Amazigh New Year. Thursday 14 January 2027 will mark the start of the year 2977 in the Amazigh calendar. Rooted in the farming cycle, the celebration has been a paid public holiday since 2024, following a royal decision in May 2023.</p>
<h3>A celebration of the land and of sharing</h3>
<p>Yennayer celebrates the new farming season and the hope of a good harvest. People wish each other "Asseggas ameggaz" (happy new year) and, by tradition, leave the table well stocked so that abundance lasts all year.</p>
<h3>Tagoula and its lucky date pit</h3>
<p>The signature dish is tagoula, a barley or corn porridge served with smen (clarified butter), argan or olive oil and honey. A date pit, or sometimes an almond, is hidden inside: whoever finds it can look forward to a lucky year. In the Tafraout region, families also prepare ourkimen, a dish of pulses and grains simmered all night.</p>
<h3>Where to experience Yennayer?</h3>
<p>Celebrations are especially lively in the Souss region, around Agadir and Tiznit, and in the Atlas. Concerts, craft markets and events are often held there, and many restaurants offer special menus.</p>
<h3>Our tip</h3>
<p>A stay in Agadir in mid-January lets you combine winter sunshine with this tradition. We can arrange a Yennayer meal with a local family or in a guesthouse, including transfers.</p>`
    },
    sources: [
      { label: 'Le Matin, premier Yennayer férié', url: 'https://lematin.ma/nation/le-nouvel-an-amazigh-celebre-ce-dimanche-au-maroc/208719' },
      { label: 'Yabiladi, la tagoula de Yennayer', url: 'https://en.yabiladi.com/articles/details/158332/yennayer-tagoula-ancestral-specialty-amazigh.html' },
      { label: 'Hespress, les rituels d’Id Yennayer', url: 'https://fr.hespress.com/297538-assegas-amegaz-2973-id-yennayer-celebre-au-maroc-en-bonne-et-due-forme.html' }
    ]
  },
  {
    slug: 'tanger-ville-du-detroit',
    cat: 'villes',
    date: '2026-11-22',
    img: 'img/blog/tanger-medina.webp',
    cover: { lieu: 'Tanger', region: { fr: 'Nord · Détroit de Gibraltar', en: 'North · Strait of Gibraltar' } },
    title: { fr: 'Tanger, la ville du détroit entre deux mers', en: 'Tangier, the city of the strait between two seas' },
    excerpt: {
      fr: 'Kasbah, Café Hafa, cap Spartel et grottes d’Hercule : Tanger se rejoint en un peu plus de 2 heures de TGV depuis Casablanca.',
      en: 'Kasbah, Café Hafa, Cape Spartel and the Caves of Hercules: Tangier is just over 2 hours from Casablanca by high-speed train.'
    },
    body: {
      fr: `<p>Face à l'Espagne, Tanger regarde à la fois la Méditerranée et l'Atlantique. Ville d'écrivains et d'artistes, elle mélange influences marocaines, andalouses et européennes, et reste la porte d'entrée idéale pour découvrir le nord du Maroc.</p>
<h3>La kasbah et la médina</h3>
<p>Le cœur historique se découvre à pied : les ruelles blanches de la kasbah, son musée installé dans l'ancien palais, la médina, le Petit Socco et la Grande Mosquée. Séjourner dans la kasbah permet de tout faire à pied.</p>
<h3>Un thé au Café Hafa</h3>
<p>Ouvert en 1921 dans le quartier du Marshan, le Café Hafa est une institution. Ses terrasses en gradins dominent le détroit de Gibraltar : on y boit le thé à la menthe en regardant le coucher du soleil, comme les nombreux artistes qui y sont passés.</p>
<h3>Cap Spartel et grottes d'Hercule</h3>
<p>À environ 14 km de la ville, le cap Spartel et son phare marquent la rencontre entre l'Atlantique et la Méditerranée. Quelques kilomètres plus au sud, les grottes d'Hercule, creusées par la mer, sont l'une des visites les plus populaires de la région. Les plages d'Achakar complètent bien la demi-journée.</p>
<h3>Venir à Tanger</h3>
<p>Le TGV Al Boraq relie Casablanca à Tanger en un peu plus de 2 heures, avec un arrêt à Rabat et Kénitra. Tanger se combine facilement avec Asilah, Tétouan, Chefchaouen ou le village de Belyounech. Nous organisons vos billets, vos transferts, l'hébergement et les visites guidées.</p>`,
      en: `<p>Facing Spain, Tangier looks out over both the Mediterranean and the Atlantic. A city of writers and artists, it blends Moroccan, Andalusian and European influences and is the ideal gateway to northern Morocco.</p>
<h3>The kasbah and the medina</h3>
<p>The historic heart is best explored on foot: the white alleys of the kasbah, its museum in the former palace, the medina, the Petit Socco and the Great Mosque. Staying in the kasbah lets you walk everywhere.</p>
<h3>Tea at Café Hafa</h3>
<p>Opened in 1921 in the Marshan district, Café Hafa is an institution. Its tiered terraces overlook the Strait of Gibraltar: you sip mint tea while watching the sunset, like the many artists who came before you.</p>
<h3>Cape Spartel and the Caves of Hercules</h3>
<p>About 14 km from the city, Cape Spartel and its lighthouse mark the meeting point of the Atlantic and the Mediterranean. A few kilometres south, the Caves of Hercules, carved by the sea, are one of the most popular sights in the region. The Achakar beaches round off the half-day nicely.</p>
<h3>Getting to Tangier</h3>
<p>The Al Boraq high-speed train links Casablanca to Tangier in just over 2 hours, stopping at Rabat and Kenitra. Tangier combines easily with Asilah, Tetouan, Chefchaouen or the village of Belyounech. We arrange your tickets, transfers, accommodation and guided visits.</p>`
    },
    sources: [
      { label: 'Lonely Planet, visiter Tanger', url: 'https://www.lonelyplanet.fr/article/visiter-tanger-au-maroc-le-guide-complet' },
      { label: 'Barceló, le cap Spartel', url: 'https://www.barcelo.com/guia-turismo/fr/?p=650830' },
      { label: 'Hespress, Al Boraq Casablanca-Tanger', url: 'https://fr.hespress.com/483501-le-san-francisco-chronicle-salue-al-boraq-premier-et-unique-tgv-dafrique.html' }
    ]
  },
  {
    slug: 'belyounech-village-cache',
    cat: 'decouvrir',
    date: '2026-11-22',
    img: 'img/blog/belyounech.webp',
    cover: { lieu: 'Belyounech', region: { fr: 'Nord · Détroit de Gibraltar', en: 'North · Strait of Gibraltar' } },
    title: { fr: 'Belyounech, le village caché face à Gibraltar', en: 'Belyounech, the hidden village facing Gibraltar' },
    excerpt: {
      fr: 'Un village de pêcheurs entre montagne et Méditerranée, au pied du Jbel Moussa, à quelques kilomètres de Ceuta.',
      en: 'A fishing village between mountain and Mediterranean, at the foot of Jbel Moussa, a few kilometres from Ceuta.'
    },
    body: {
      fr: `<p>Tout au nord du Maroc, à environ 7 km à l'ouest de Ceuta, Belyounech est un petit village de pêcheurs serré entre la montagne et la mer. Beaucoup de voyageurs passent sur la route sans s'y arrêter : c'est justement ce qui fait son charme.</p>
<h3>Le Jbel Moussa et les colonnes d'Hercule</h3>
<p>Le village est dominé par le Jbel Moussa (851 m), que l'on surnomme « la femme endormie » à cause de sa silhouette. Avec le rocher de Gibraltar, de l'autre côté du détroit, il formait dans l'Antiquité les fameuses colonnes d'Hercule. Les randonneurs peuvent monter au sommet : comptez environ cinq heures à rythme modéré, avec une vue sur l'Europe toute proche.</p>
<h3>Une nature protégée</h3>
<p>Le secteur fait partie d'une aire protégée d'environ 50 km², reconnue pour sa grande richesse naturelle sur la côte méditerranéenne. En bas, une petite plage de galets, une eau claire appréciée des amateurs de plongée et quelques cafés où l'on mange du poisson frais avec un thé à la menthe.</p>
<h3>Comment en profiter</h3>
<p>Belyounech se visite facilement en excursion depuis Tanger ou Tétouan, ou en étape d'un circuit dans le nord avec Chefchaouen. Nous organisons le transport, un guide pour la randonnée du Jbel Moussa et un déjeuner face au détroit.</p>`,
      en: `<p>At the very north of Morocco, about 7 km west of Ceuta, Belyounech is a small fishing village squeezed between mountain and sea. Many travellers drive past without stopping, which is exactly what makes it charming.</p>
<h3>Jbel Moussa and the Pillars of Hercules</h3>
<p>The village is overlooked by Jbel Moussa (851 m), nicknamed "the sleeping woman" because of its silhouette. Together with the Rock of Gibraltar across the strait, it formed the famous Pillars of Hercules in ancient times. Hikers can climb to the summit: allow about five hours at a moderate pace, with views of nearby Europe.</p>
<h3>Protected nature</h3>
<p>The area is part of a protected zone of about 50 km², known for its rich wildlife on the Mediterranean coast. Below, there is a small pebble beach, clear water popular with divers, and a few cafés serving fresh fish and mint tea.</p>
<h3>How to enjoy it</h3>
<p>Belyounech is an easy day trip from Tangier or Tetouan, or a stop on a northern tour with Chefchaouen. We arrange transport, a guide for the Jbel Moussa hike and lunch facing the strait.</p>`
    },
    sources: [
      { label: 'Bewildered in Morocco, Belyounech et le Jbel Moussa', url: 'https://bewilderedinmorocco.com/?p=9454' },
      { label: 'Carte de l’aire protégée du Jbel Moussa (RAC/SPA)', url: 'https://rac-spa.org/sites/default/files/doc_medmpa_network/morocco/carte_sur_jbel_moussa.pdf' }
    ]
  },
  {
    slug: 'aglou-plage-grottes-pecheurs',
    cat: 'decouvrir',
    date: '2026-11-21',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sunset_at_Aglou_Beach_-_panoramio.jpg?width=1400',
    cover: { lieu: 'Aglou', region: { fr: 'Sud · Près de Tiznit', en: 'South · Near Tiznit' } },
    title: { fr: 'Aglou, la plage tranquille et ses grottes de pêcheurs', en: 'Aglou, the quiet beach and its fishermen’s caves' },
    excerpt: {
      fr: 'À 15 km de Tiznit : une grande plage labellisée Pavillon Bleu, du surf pour débutants et des grottes creusées dans la falaise.',
      en: '15 km from Tiznit: a long Blue Flag beach, beginner-friendly surf and caves carved into the cliffs.'
    },
    body: {
      fr: `<p>À une quinzaine de kilomètres de Tiznit et une centaine au sud d'Agadir, Aglou est l'escapade préférée des habitants de la région pour fuir la chaleur. Pour les voyageurs, c'est encore un secret bien gardé.</p>
<h3>Une plage préservée</h3>
<p>La grande plage de sable fin a obtenu le label Pavillon Bleu pour la quinzième année consécutive. On y vient pour la baignade, la promenade au coucher du soleil, les balades à dos de chameau ou en quad, et le surf : les vagues régulières conviennent bien aux débutants.</p>
<h3>Les grottes de pêcheurs</h3>
<p>La curiosité d'Aglou, ce sont ses grottes creusées à même la falaise par les pêcheurs. Certaines ont été aménagées pour y dormir : une nuit au son des vagues, avec un tajine de poulpe ou des sardines grillées, c'est une expérience qu'on n'oublie pas.</p>
<h3>À combiner avec Tiznit</h3>
<p>Ne manquez pas la médina de Tiznit, réputée pour ses bijoux en argent. Depuis l'aéroport d'Agadir, comptez environ 1 h 30 de route : nous nous occupons du transfert, de l'hébergement et des activités.</p>`,
      en: `<p>About fifteen kilometres from Tiznit and a hundred south of Agadir, Aglou is where locals go to escape the heat. For travellers, it is still a well-kept secret.</p>
<h3>An unspoilt beach</h3>
<p>The long sandy beach has held the Blue Flag label for fifteen years in a row. People come for swimming, sunset walks, camel or quad rides, and surfing: the regular waves suit beginners well.</p>
<h3>The fishermen's caves</h3>
<p>Aglou's highlight is its caves, dug into the cliffs by fishermen. Some have been converted for overnight stays: a night to the sound of the waves, with an octopus tagine or grilled sardines, is an experience you won't forget.</p>
<h3>Combine it with Tiznit</h3>
<p>Don't miss the Tiznit medina, famous for its silver jewellery. From Agadir airport, allow about 1.5 hours by road: we take care of the transfer, accommodation and activities.</p>`
    },
    sources: [
      { label: 'Maroc.ma, la plage Sidi Moussa Aglou', url: 'https://maroc.ma/fr/actualites/la-plage-sidi-moussa-aglou-une-destination-prisee-pour-sa-beaute-naturelle-et-sa-tranquillite' },
      { label: 'Routard, Aglou', url: 'https://www.routard.com/fr/guide/afrique/maroc/cote-atlantique/aglou' },
      { label: 'Aujourd’hui le Maroc, les grottes d’Aglou', url: 'https://aujourdhui.ma/?p=123750' },
      { label: 'Photo : Angela Stefanoni, Wikimedia Commons (licence libre)', url: 'https://commons.wikimedia.org/wiki/File:Sunset_at_Aglou_Beach_-_panoramio.jpg' }
    ]
  },
  {
    slug: 'tamaris-dar-bouazza-plages',
    cat: 'decouvrir',
    date: '2026-11-20',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tamaris_beach,_Dar_bouazza.JPG?width=1400',
    cover: { lieu: 'Tamaris', region: { fr: 'Dar Bouazza · Casablanca', en: 'Dar Bouazza · Casablanca' } },
    title: { fr: 'Tamaris, la plage des Casablancais à 20 minutes de la ville', en: 'Tamaris, Casablanca’s beach 20 minutes from the city' },
    excerpt: {
      fr: 'À Dar Bouazza, les plages de Tamaris ont fait peau neuve. Idéal pour une pause océan avant ou après un séjour à Casablanca.',
      en: 'In Dar Bouazza, the Tamaris beaches have been renovated. Ideal for an ocean break before or after a stay in Casablanca.'
    },
    body: {
      fr: `<p>À une vingtaine de kilomètres à l'ouest de Casablanca, Dar Bouazza est devenue l'escapade balnéaire des Casablancais. Son quartier le plus connu, Tamaris, aligne plusieurs plages le long de l'Atlantique.</p>
<h3>Des plages rénovées</h3>
<p>Les plages Tamaris 1, 2 et 3 ont été réaménagées pour l'été 2026, avec de nouveaux équipements gratuits pour les visiteurs. Au sud de la pointe de Tamaris, une longue plage permet de marcher plusieurs kilomètres face à l'océan.</p>
<h3>Une nature inattendue</h3>
<p>Près de la côte se trouvent les dayas, des zones humides devenues rares dans la région de Casablanca. Les ornithologues y ont recensé 177 espèces d'oiseaux depuis 2011.</p>
<h3>Pourquoi y séjourner</h3>
<p>Tamaris compte de nombreuses résidences avec piscine, à moins d'une heure de l'aéroport Mohammed V. C'est une bonne option pour une famille ou un groupe qui veut le calme de la mer tout en restant proche de Casablanca. Selon les disponibilités de nos partenaires, nous trouvons le logement adapté et organisons vos trajets.</p>`,
      en: `<p>About twenty kilometres west of Casablanca, Dar Bouazza has become the city's seaside getaway. Its best-known area, Tamaris, has several beaches along the Atlantic.</p>
<h3>Renovated beaches</h3>
<p>The Tamaris 1, 2 and 3 beaches were refurbished for summer 2026, with new free facilities for visitors. South of Tamaris point, a long beach lets you walk for several kilometres along the ocean.</p>
<h3>Unexpected nature</h3>
<p>Near the coast lie the dayas, wetlands that have become rare in the Casablanca area. Birdwatchers have recorded 177 bird species there since 2011.</p>
<h3>Why stay there</h3>
<p>Tamaris has many residences with pools, less than an hour from Mohammed V airport. It is a good option for families or groups who want a quiet seaside stay close to Casablanca. Depending on our partners' availability, we find the right accommodation and arrange your transport.</p>`
    },
    sources: [
      { label: 'Le360, les plages de Tamaris en 2026', url: 'https://fr.le360.ma/societe/a-tamaris-les-plages-se-reinventent-avec-wi-fi-gratuit-piscine-et-nouveaux-services_NOWOR7XNP5CTVE3M2MALV7Q3BE/' },
      { label: 'Le Matin, Dar Bouazza', url: 'https://lematin.ma/journal/2009/Dar-Bouazza_Le-nouvel-eden-des-Casablancais/121320.html' },
      { label: 'Wikipédia, Dar Bouazza', url: 'https://www.wikipedia.org/wiki/Dar_Bouazza' },
      { label: 'Photo : Fabien Barbier, Wikimedia Commons (licence libre)', url: 'https://commons.wikimedia.org/wiki/File:Tamaris_beach,_Dar_bouazza.JPG' }
    ]
  },
  {
    slug: 'pepites-meconnues-cote-marocaine',
    cat: 'decouvrir',
    date: '2026-11-19',
    img: 'img/blog/legzira.webp',
    cover: { lieu: 'Pépites méconnues', region: { fr: 'Côte atlantique', en: 'Atlantic coast' } },
    title: { fr: '4 pépites méconnues de la côte marocaine', en: '4 hidden gems on the Moroccan coast' },
    excerpt: {
      fr: 'Oualidia, Mirleft, Legzira, Imsouane : loin des foules, quatre lieux à glisser dans votre prochain voyage.',
      en: 'Oualidia, Mirleft, Legzira, Imsouane: away from the crowds, four places for your next trip.'
    },
    body: {
      fr: `<h3>Oualidia, la lagune aux huîtres</h3>
<p>Entre El Jadida et Safi, à environ 160 km de Casablanca, Oualidia s'organise autour d'une lagune protégée par un cordon de dunes. Eaux calmes, oiseaux migrateurs et parcs à huîtres : parfait pour une escapade gourmande et reposante.</p>
<h3>Mirleft, le secret du Sud</h3>
<p>À environ 2 h 30 de route au sud d'Agadir, Mirleft offre une côte sauvage, des falaises et des plages presque désertes. Le village est une bonne base pour découvrir Sidi Ifni et Tafraout.</p>
<h3>Legzira, les arches rouges</h3>
<p>Entre Mirleft et Sidi Ifni, la plage de Legzira est célèbre pour ses arches de roche rouge qui tranchent avec le sable. Un paradis pour les photographes. Attention : la baignade y est déconseillée à cause des vents et des courants forts.</p>
<h3>Imsouane, le village des surfeurs</h3>
<p>Entre Agadir et Essaouira, Imsouane est un petit village de pêcheurs connu des surfeurs pour ses longues vagues. On y vient pour l'ambiance simple, le poisson du port et les couchers de soleil.</p>
<p>Ces lieux sont parfois loin des grandes villes : nous construisons l'itinéraire, réservons les étapes et organisons les transferts pour que vous n'ayez qu'à profiter.</p>`,
      en: `<h3>Oualidia, the oyster lagoon</h3>
<p>Between El Jadida and Safi, about 160 km from Casablanca, Oualidia sits around a lagoon sheltered by a line of dunes. Calm waters, migratory birds and oyster farms: perfect for a relaxing foodie getaway.</p>
<h3>Mirleft, the secret of the South</h3>
<p>About 2.5 hours' drive south of Agadir, Mirleft offers a wild coastline, cliffs and almost deserted beaches. The village is a good base for exploring Sidi Ifni and Tafraout.</p>
<h3>Legzira, the red arches</h3>
<p>Between Mirleft and Sidi Ifni, Legzira beach is famous for its red rock arches standing out against the sand. A paradise for photographers. Note: swimming is not recommended because of strong winds and currents.</p>
<h3>Imsouane, the surfers' village</h3>
<p>Between Agadir and Essaouira, Imsouane is a small fishing village known to surfers for its long waves. People come for the laid-back atmosphere, fish from the harbour and the sunsets.</p>
<p>These places can be far from the big cities: we build the itinerary, book each stop and arrange transfers so you only have to enjoy.</p>`
    },
    sources: [
      { label: 'Le360, Oualidia selon Le Figaro', url: 'https://fr.le360.ma/medias/les-4-echappees-secretes-a-moins-de-deux-heures-de-casablanca-a-visiter-selon-le-figaro_JRM5R7VDZBA3FFBALBIJNY7YUI/' },
      { label: 'Journey Beyond Travel, villes côtières', url: 'https://www.journeybeyondtravel.com/blog/6-moroccan-coastal-towns.html' },
      { label: 'Lonely Planet, les plus belles plages du Maroc', url: 'https://www.lonelyplanet.fr/article/les-8-plus-belles-plages-du-maroc' }
    ]
  },
  {
    slug: 'can-maroc-vlog-supporters-senegalais',
    cat: 'evenements',
    date: '2026-11-22',
    img: 'img/video-can.webp',
    video: { id: 'hJXlPzY1_Cc', start: 330 },
    title: {
      fr: 'La CAN 2025 au Maroc en vidéo, avec Ibra « L’agent FIFA »',
      en: 'AFCON 2025 in Morocco on video, with Ibra "L’agent FIFA"'
    },
    excerpt: {
      fr: 'TGV, bus, stades neufs : le vlogueur sénégalais part à Tanger pour le match Sénégal-Botswana.',
      en: 'High-speed train, buses, new stadiums: the Senegalese vlogger heads to Tangier for the Senegal–Botswana match.'
    },
    body: {
      fr: `<p>Fin décembre 2025, le vlogueur Ibra, de la chaîne YouTube « L'agent FIFA », a partagé son voyage à la Coupe d'Afrique des nations au Maroc. Il y montre les infrastructures mises en place pour la compétition : le TGV entre les grandes villes, les bus modernes et les nouveaux stades, jusqu'à son arrivée à Tanger pour le match Sénégal-Botswana.</p>
{{VIDEO}}
<p>La vidéo démarre à 5 min 30. Vous pouvez aussi la regarder directement sur YouTube.</p>
<h3>Venir au Maroc pour un grand événement sportif</h3>
<p>Le Maroc accueille de plus en plus de compétitions internationales, et coorganisera la Coupe du monde 2030. Pour un groupe de supporters, une famille ou une entreprise, nous organisons l'hébergement près des stades, les transferts, les billets de train et les sorties entre deux matchs.</p>`,
      en: `<p>In late December 2025, vlogger Ibra, from the YouTube channel "L'agent FIFA", shared his trip to the Africa Cup of Nations in Morocco. He shows the infrastructure built for the tournament: the high-speed train between major cities, modern buses and new stadiums, all the way to his arrival in Tangier for the Senegal–Botswana match.</p>
{{VIDEO}}
<p>The video starts at 5:30. You can also watch it directly on YouTube.</p>
<h3>Coming to Morocco for a major sporting event</h3>
<p>Morocco hosts more and more international competitions and will co-host the 2030 World Cup. For a group of supporters, a family or a company, we arrange accommodation near the stadiums, transfers, train tickets and outings between matches.</p>`
    },
    sources: [
      { label: 'Ibra I L’agent FIFA, la vidéo sur YouTube', url: 'https://www.youtube.com/watch?v=hJXlPzY1_Cc&t=330s' }
    ]
  },
  {
    slug: 'festival-film-marrakech-2026',
    cat: 'evenements',
    date: '2026-11-22',
    img: 'img/lanternes-jemaa-el-fna.webp',
    title: {
      fr: "Festival du film de Marrakech : la 23e édition jusqu'au 28 novembre",
      en: 'Marrakech Film Festival: the 23rd edition runs until 28 November'
    },
    excerpt: {
      fr: "76 films venus de 39 pays : la ville ocre vit au rythme du cinéma jusqu'au 28 novembre 2026.",
      en: 'Seventy-six films from 39 countries: the Red City lives to the rhythm of cinema until 28 November 2026.'
    },
    body: {
      fr: `<p>Le Festival international du film de Marrakech (FIFM) tient sa 23e édition du 20 au 28 novembre 2026. Au programme : 76 films issus de 39 pays, dont une compétition officielle de premiers et deuxièmes longs métrages, des hommages et des rencontres avec des cinéastes.</p>
<p>Pour le public, l'accès se fait avec un e-pass gratuit, réservé aux plus de 18 ans. C'est l'occasion de profiter de la douceur de Marrakech en novembre, avec des journées autour de 20 °C, entre deux séances.</p>
<h3>Notre conseil</h3>
<p>Pendant le festival, les hôtels du quartier de l'Hivernage sont très demandés. Si vous voulez combiner cinéma, médina et une soirée dans le désert d'Agafay, prévenez-nous tôt : nous trouvons un logement bien placé et organisons vos trajets entre les lieux de projection.</p>`,
      en: `<p>The Marrakech International Film Festival (FIFM) holds its 23rd edition from 20 to 28 November 2026. The programme features 76 films from 39 countries, including an official competition for first and second features, tributes and meetings with filmmakers.</p>
<p>The public gets in with a free e-pass, open to anyone over 18. It is a great chance to enjoy Marrakech's mild November weather, with days around 20 °C, between screenings.</p>
<h3>Our tip</h3>
<p>During the festival, hotels in the Hivernage district are in high demand. If you want to combine cinema, the medina and an evening in the Agafay desert, let us know early: we will find well-located accommodation and arrange your transfers between venues.</p>`
    },
    sources: [
      { label: 'Le360, programme de la 23e édition', url: 'https://fr.le360.ma/culture/fifm-2026-76-films-trois-hommages-et-dix-rencontres-au-programme-de-la-23eme-edition_YKR2YKZHTND4HKBBIR2VO7ZQQY/' },
      { label: 'TelQuel, FIFM 2026', url: 'https://telquel.ma/instant-t/2026/11/02/marrakech-2026-le-fifm-devoile-les-films-de-la-competition-officielle-et-le-reste-de-la-programmation_2016142/' }
    ]
  },
  {
    slug: 'tourisme-maroc-2026',
    cat: 'actualites',
    date: '2026-11-21',
    img: 'img/chameaux-agafay.webp',
    title: {
      fr: 'Tourisme : le Maroc enchaîne les records et vise 26 millions de visiteurs en 2030',
      en: 'Tourism: Morocco keeps breaking records and targets 26 million visitors by 2030'
    },
    excerpt: {
      fr: 'Après 19,8 millions de touristes en 2025, la dynamique se poursuit en 2026 avec 15,7 millions d’arrivées à fin septembre.',
      en: 'After 19.8 million tourists in 2025, momentum continues in 2026 with 15.7 million arrivals by the end of September.'
    },
    body: {
      fr: `<p>Le Maroc a accueilli 19,8 millions de touristes en 2025, une hausse de 14 % par rapport à 2024. Le mouvement continue en 2026 : à fin septembre, le pays comptait déjà 15,7 millions d'arrivées, soit 5 % de plus qu'un an plus tôt.</p>
<p>L'objectif affiché par le ministère du Tourisme est d'atteindre 26 millions de visiteurs par an d'ici 2030, l'année où le Maroc coorganisera la Coupe du monde de football.</p>
<h3>Ce que cela change pour votre voyage</h3>
<p>Plus de visiteurs, c'est plus de vols directs, mais aussi des hôtels et des activités qui se remplissent plus vite, surtout pendant les vacances scolaires et les grands événements. Réserver tôt et passer par quelqu'un sur place permet d'obtenir les bons logements, au bon prix, sans mauvaise surprise.</p>`,
      en: `<p>Morocco welcomed 19.8 million tourists in 2025, up 14% on 2024. The trend continues in 2026: by the end of September, the country had already recorded 15.7 million arrivals, 5% more than a year earlier.</p>
<p>The Ministry of Tourism's stated goal is to reach 26 million visitors a year by 2030, the year Morocco co-hosts the FIFA World Cup.</p>
<h3>What this means for your trip</h3>
<p>More visitors means more direct flights, but also hotels and activities that fill up faster, especially during school holidays and major events. Booking early and working with someone on the ground helps you secure the right accommodation at the right price, with no unpleasant surprises.</p>`
    },
    sources: [
      { label: 'Le360, record de 2025', url: 'https://fr.le360.ma/economie/une-annee-record-pour-le-tourisme-marocain-pres-de-20-millions-de-visiteurs-en-2025_I2KJAKHVRJBYPBLNJZYKB6CZ3M/' },
      { label: 'TelQuel, chiffres à fin septembre 2026', url: 'https://telquel.ma/instant-t/2026/10/08/157-millions-de-touristes-accueillis-au-maroc-a-fin-septembre-2026_2012035/' }
    ]
  },
  {
    slug: 'gitex-africa-siam-2027',
    cat: 'corporate',
    date: '2026-11-20',
    img: 'img/svc-affaires.webp',
    title: {
      fr: 'GITEX Africa, SIAM : les salons professionnels à préparer pour 2027',
      en: 'GITEX Africa, SIAM: the trade shows to plan for in 2027'
    },
    excerpt: {
      fr: 'Technologie à Marrakech, agriculture à Meknès : deux grands rendez-vous d’affaires en avril 2027.',
      en: 'Technology in Marrakech, agriculture in Meknes: two major business events in April 2027.'
    },
    body: {
      fr: `<p><strong>GITEX Africa</strong>, le grand salon africain de la technologie et des start-up, est annoncé pour sa 5e édition du 26 au 28 avril 2027 à Marrakech. Les organisateurs attendent plus de 1 600 exposants et environ 60 000 visiteurs, avec l'intelligence artificielle comme thème central.</p>
<p>Quelques jours plus tôt, le <strong>Salon international de l'agriculture au Maroc (SIAM)</strong> revient à Meknès à partir du 19 avril 2027. L'édition 2026 avait réuni plus d'un million de visiteurs et près de 1 600 exposants venus de 76 pays.</p>
<h3>Venir en délégation</h3>
<p>Ces semaines-là, les hôtels de Marrakech et de Meknès se remplissent très vite. Pour une entreprise ou une délégation, nous organisons l'hébergement, les transferts depuis l'aéroport, les navettes vers le salon et, si vous le souhaitez, un dîner ou une excursion pour vos invités.</p>`,
      en: `<p><strong>GITEX Africa</strong>, Africa's leading technology and startup show, has announced its 5th edition for 26 to 28 April 2027 in Marrakech. Organisers expect more than 1,600 exhibitors and around 60,000 visitors, with artificial intelligence as the central theme.</p>
<p>A few days earlier, the <strong>International Agriculture Show in Morocco (SIAM)</strong> returns to Meknes from 19 April 2027. The 2026 edition drew more than a million visitors and nearly 1,600 exhibitors from 76 countries.</p>
<h3>Coming as a delegation</h3>
<p>During those weeks, hotels in Marrakech and Meknes fill up very quickly. For a company or a delegation, we arrange accommodation, airport transfers, shuttles to the show and, if you wish, a dinner or an excursion for your guests.</p>`
    },
    sources: [
      { label: 'Financial Afrik, GITEX Africa 2027', url: 'https://www.financialafrik.com/agenda/marrakech-5eme-edition-du-gitex-africa/' },
      { label: 'Team France Export, SIAM 2027', url: 'https://www.teamfrance-export.fr/evenements/siam-2027-pavillon-france-equipements-et-solutions-pour-lagriculture-et-lagroalimentaire-maroc' }
    ]
  },
  {
    slug: 'agenda-2027-marathon-gnaoua',
    cat: 'evenements',
    date: '2026-11-19',
    img: 'img/svc-groupes.webp',
    title: {
      fr: 'Agenda 2027 : marathon de Marrakech, festival Gnaoua et Mawazine',
      en: '2027 calendar: Marrakech Marathon, Gnaoua Festival and Mawazine'
    },
    excerpt: {
      fr: 'Courir dans la ville ocre en janvier, vibrer à Essaouira et à Rabat en juin : les dates à noter.',
      en: 'Running through the Red City in January, dancing in Essaouira and Rabat in June: the dates to save.'
    },
    body: {
      fr: `<h3>Marathon international de Marrakech : 31 janvier 2027</h3>
<p>La 37e édition partira le dimanche 31 janvier 2027 de l'avenue de la Ménara, avec un marathon et un semi-marathon sur un parcours plat qui longe les remparts. Nouveauté : une course de 5 km ouverte à tous la veille, le samedi 30 janvier.</p>
<h3>Festival Gnaoua d'Essaouira : 24 au 26 juin 2027</h3>
<p>Le festival Gnaoua et musiques du monde a réuni plus de 300 000 personnes en 2026. Sa 28e édition est annoncée du 24 au 26 juin 2027, avec ses concerts sur les places et les remparts de la médina.</p>
<h3>Mawazine à Rabat : fin juin</h3>
<p>Le grand festival de musique de Rabat et Salé se tient habituellement fin juin (du 19 au 27 juin en 2026). Les dates 2027 ne sont pas encore annoncées : nous mettrons cet article à jour.</p>
<p>Vous voulez courir, danser ou simplement profiter de l'ambiance ? Nous réservons votre hébergement près des lieux et organisons vos déplacements.</p>`,
      en: `<h3>Marrakech International Marathon: 31 January 2027</h3>
<p>The 37th edition starts on Sunday 31 January 2027 from Avenue de la Ménara, with a marathon and a half marathon on a flat course along the city walls. New this year: a 5 km race open to everyone the day before, Saturday 30 January.</p>
<h3>Gnaoua Festival in Essaouira: 24 to 26 June 2027</h3>
<p>The Gnaoua and World Music Festival drew more than 300,000 people in 2026. Its 28th edition is announced for 24 to 26 June 2027, with concerts on the squares and ramparts of the medina.</p>
<h3>Mawazine in Rabat: late June</h3>
<p>Rabat and Salé's big music festival usually takes place in late June (19 to 27 June in 2026). The 2027 dates have not been announced yet: we will update this article.</p>
<p>Want to run, dance or simply soak up the atmosphere? We book your accommodation close to the venues and arrange your transport.</p>`
    },
    sources: [
      { label: 'Marathon international de Marrakech (site officiel)', url: 'https://marathonmarrakech.ma/?lang=en' },
      { label: 'Le Desk, clôture du festival Gnaoua 2026', url: 'https://ledesk.ma/culture/le-festival-gnaoua-et-musiques-du-monde-cloture-sa-27e-edition-a-essaouira/' },
      { label: 'Morocco World News, Mawazine 2026', url: 'https://www.moroccoworldnews.com/2026/04/288645/mawazine-festival-returns-for-21st-edition-from-june-19-27/' }
    ]
  },
  {
    slug: 'marrakech-specialites',
    cat: 'villes',
    date: '2026-11-18',
    img: 'img/souk-marrakech.webp',
    title: {
      fr: 'Marrakech : que goûter et que rapporter de la ville ocre',
      en: 'Marrakech: what to taste and what to bring home from the Red City'
    },
    excerpt: {
      fr: 'Tanjia, pastilla, thé à la menthe, babouches et lanternes : le meilleur de Marrakech, à table et dans les souks.',
      en: 'Tanjia, pastilla, mint tea, babouches and lanterns: the best of Marrakech, at the table and in the souks.'
    },
    body: {
      fr: `<h3>À goûter</h3>
<p>La <strong>tanjia</strong> est le plat emblématique de Marrakech : de la viande de bœuf ou d'agneau, du citron confit, de l'ail et des épices, cuits lentement dans une jarre en terre enfouie dans les cendres du four d'un hammam. On la partage le plus souvent entre amis.</p>
<p>Autour de la place Jemaa el-Fna, le soir, les stands proposent brochettes, escargots au bouillon épicé et jus d'orange pressé. Pour finir, rien ne vaut un <strong>thé à la menthe</strong> servi bien sucré.</p>
<h3>À rapporter</h3>
<p>Dans les souks, on trouve des <strong>babouches</strong> en cuir, des <strong>lanternes</strong> en métal ciselé, des tapis berbères, des épices et de l'huile d'argan. N'hésitez pas à négocier : c'est la tradition, et cela fait partie de l'expérience.</p>
<p>Vous ne savez pas où acheter en confiance ? Nous vous accompagnons chez des artisans sérieux, et nous pouvons même gérer l'envoi de vos achats.</p>`,
      en: `<h3>What to taste</h3>
<p><strong>Tanjia</strong> is Marrakech's signature dish: beef or lamb, preserved lemon, garlic and spices, slow-cooked in a clay jar buried in the embers of a hammam furnace. It is usually shared among friends.</p>
<p>Around Jemaa el-Fna square in the evening, food stalls serve skewers, snails in a spicy broth and fresh orange juice. To finish, nothing beats a sweet <strong>mint tea</strong>.</p>
<h3>What to bring home</h3>
<p>In the souks you will find leather <strong>babouches</strong>, chiselled metal <strong>lanterns</strong>, Berber rugs, spices and argan oil. Feel free to haggle: it is the tradition, and part of the experience.</p>
<p>Not sure where to shop with confidence? We take you to reliable artisans, and we can even handle shipping your purchases.</p>`
    },
    sources: []
  },
  {
    slug: 'fes-capitale-spirituelle',
    cat: 'villes',
    date: '2026-11-17',
    img: 'img/ville-fes.webp',
    title: {
      fr: 'Fès, capitale spirituelle et artisanale du Maroc',
      en: "Fez, Morocco's spiritual and craft capital"
    },
    excerpt: {
      fr: 'La plus grande médina du pays, ses tanneries, son zellige et sa pastilla : Fès se découvre lentement.',
      en: "The country's largest medina, its tanneries, its zellige tiles and its pastilla: Fez is best discovered slowly."
    },
    body: {
      fr: `<p>Fondée au IXe siècle, Fès possède avec <strong>Fès el-Bali</strong> l'une des plus grandes médinas du monde, inscrite au patrimoine mondial de l'UNESCO. Ses milliers de ruelles se parcourent à pied, idéalement avec un guide pour ne pas s'y perdre.</p>
<h3>Les incontournables</h3>
<p>Les <strong>tanneries Chouara</strong>, avec leurs cuves de couleurs, se regardent depuis les terrasses des boutiques voisines. La <strong>médersa Bou Inania</strong> montre le meilleur du travail du bois, du stuc et du zellige. En fin de journée, la vue depuis les tombeaux mérinides offre un panorama sur toute la médina.</p>
<h3>Les spécialités</h3>
<p>Fès est réputée pour sa <strong>pastilla</strong> sucrée-salée, sa poterie bleue et son zellige, ces mosaïques de terre cuite émaillée taillées à la main.</p>
<p>Fès se combine facilement avec Rabat, Meknès ou Chefchaouen. Dites-nous combien de jours vous avez, nous construisons l'itinéraire.</p>`,
      en: `<p>Founded in the 9th century, Fez is home to <strong>Fez el-Bali</strong>, one of the largest medinas in the world and a UNESCO World Heritage site. Its thousands of alleys are explored on foot, ideally with a guide so you don't get lost.</p>
<h3>Must-sees</h3>
<p>The <strong>Chouara tanneries</strong>, with their vats of colour, are best viewed from the terraces of nearby shops. The <strong>Bou Inania madrasa</strong> shows the finest woodwork, stucco and zellige. At the end of the day, the view from the Marinid tombs offers a panorama over the whole medina.</p>
<h3>Specialities</h3>
<p>Fez is famous for its sweet-and-savoury <strong>pastilla</strong>, its blue pottery and its zellige, hand-cut glazed terracotta mosaics.</p>
<p>Fez combines easily with Rabat, Meknes or Chefchaouen. Tell us how many days you have, and we will build the itinerary.</p>`
    },
    sources: []
  },
  {
    slug: 'casablanca-au-dela-hassan-ii',
    cat: 'villes',
    date: '2026-11-16',
    img: 'img/ville-casablanca.webp',
    title: {
      fr: 'Casablanca, bien plus qu’une ville d’arrivée',
      en: 'Casablanca, much more than an arrival city'
    },
    excerpt: {
      fr: 'Mosquée Hassan II, quartier des Habous, Corniche et poisson frais : nos idées pour une à deux journées.',
      en: 'Hassan II Mosque, the Habous quarter, the Corniche and fresh fish: our ideas for one or two days.'
    },
    body: {
      fr: `<p>Beaucoup de voyageurs atterrissent à Casablanca et repartent aussitôt. Dommage : la ville mérite une ou deux journées.</p>
<h3>Nos incontournables</h3>
<p>La <strong>mosquée Hassan II</strong>, construite en partie sur l'océan, est l'une des rares mosquées du Maroc ouvertes aux visiteurs non musulmans, lors de visites guidées. Le <strong>quartier des Habous</strong> est parfait pour flâner et acheter de l'artisanat ou des pâtisseries. Le centre-ville garde de beaux immeubles Art déco.</p>
<p>En fin de journée, la <strong>Corniche d'Aïn Diab</strong> se prête à la promenade face à l'Atlantique, avant un dîner de poisson et de fruits de mer.</p>
<h3>Le bon réflexe</h3>
<p>Arriver à Casablanca après un long vol, c'est fatigant. Avec un chauffeur qui vous attend à l'aéroport Mohammed V et un logement prêt, votre séjour commence sereinement.</p>`,
      en: `<p>Many travellers land in Casablanca and leave straight away. A shame: the city deserves one or two days.</p>
<h3>Our must-sees</h3>
<p>The <strong>Hassan II Mosque</strong>, partly built over the ocean, is one of the few mosques in Morocco open to non-Muslim visitors, on guided tours. The <strong>Habous quarter</strong> is perfect for strolling and buying crafts or pastries. The city centre still has fine Art Deco buildings.</p>
<p>At the end of the day, the <strong>Aïn Diab Corniche</strong> is ideal for a walk along the Atlantic, before a seafood dinner.</p>
<h3>A good habit</h3>
<p>Arriving in Casablanca after a long flight is tiring. With a driver waiting at Mohammed V airport and your accommodation ready, your stay starts serenely.</p>`
    },
    sources: []
  },
  {
    slug: 'desert-agafay-ou-merzouga',
    cat: 'decouvrir',
    date: '2026-11-15',
    img: 'img/ville-desert.webp',
    title: {
      fr: 'Une nuit dans le désert : Agafay ou Merzouga ?',
      en: 'A night in the desert: Agafay or Merzouga?'
    },
    excerpt: {
      fr: 'Désert de pierres à une heure de Marrakech ou grandes dunes du Sahara : comment choisir selon votre temps.',
      en: 'A stone desert an hour from Marrakech or the great Sahara dunes: how to choose depending on your time.'
    },
    body: {
      fr: `<h3>Agafay : le désert à portée de Marrakech</h3>
<p>À environ une heure de Marrakech, le désert d'Agafay est un plateau de pierres et de collines, avec l'Atlas en toile de fond. Idéal si vous avez peu de temps : quad, balade à dos de chameau au coucher du soleil, dîner sous tente et retour en ville le soir même, ou nuit en camp.</p>
<h3>Merzouga : les grandes dunes du Sahara</h3>
<p>Pour les dunes de sable de carte postale, direction l'<strong>Erg Chebbi</strong>, à Merzouga. La route depuis Marrakech est longue (une bonne journée), mais spectaculaire : col du Tizi n'Tichka, kasbahs, vallée du Dadès. Comptez au moins trois jours aller-retour, avec une nuit en bivouac au milieu des dunes.</p>
<h3>Notre conseil</h3>
<p>Un court séjour ? Choisissez Agafay. Une semaine ou plus ? Merzouga vaut le voyage. Dans les deux cas, prévoyez une veste : les nuits sont fraîches, même en été.</p>`,
      en: `<h3>Agafay: the desert on Marrakech's doorstep</h3>
<p>About an hour from Marrakech, the Agafay desert is a plateau of stones and hills, with the Atlas mountains as a backdrop. Ideal if you are short on time: quad biking, a camel ride at sunset, dinner in a tent and back in town the same evening, or a night at a camp.</p>
<h3>Merzouga: the great Sahara dunes</h3>
<p>For postcard sand dunes, head to <strong>Erg Chebbi</strong> in Merzouga. The drive from Marrakech is long (a full day) but spectacular: the Tizi n'Tichka pass, kasbahs, the Dades valley. Allow at least three days for the round trip, with a night in a camp among the dunes.</p>
<h3>Our tip</h3>
<p>A short stay? Choose Agafay. A week or more? Merzouga is worth the journey. Either way, bring a jacket: nights are cool, even in summer.</p>`
    },
    sources: []
  },
  {
    slug: 'rabat-capitale-a-pied',
    cat: 'decouvrir',
    date: '2026-11-14',
    img: 'img/ville-rabat.webp',
    title: {
      fr: 'Rabat, la capitale qui se visite à pied',
      en: 'Rabat, the capital you can explore on foot'
    },
    excerpt: {
      fr: 'Tour Hassan, Kasbah des Oudayas et jardins andalous : une journée paisible dans la capitale.',
      en: 'Hassan Tower, the Kasbah of the Udayas and Andalusian gardens: a peaceful day in the capital.'
    },
    body: {
      fr: `<p>Plus calme que Casablanca ou Marrakech, Rabat est une capitale verte et agréable, classée au patrimoine mondial de l'UNESCO.</p>
<h3>Une journée à Rabat</h3>
<p>Commencez par la <strong>tour Hassan</strong>, minaret inachevé du XIIe siècle, et le <strong>mausolée Mohammed V</strong> juste en face. Rejoignez ensuite la <strong>Kasbah des Oudayas</strong>, ses ruelles bleues et blanches et sa vue sur l'embouchure du Bouregreg. Les jardins andalous, juste en dessous, sont parfaits pour une pause.</p>
<p>L'après-midi, flânez dans la médina, puis le long de la Corniche au coucher du soleil.</p>
<h3>Facile à combiner</h3>
<p>Rabat n'est qu'à une heure de Casablanca en train ou en voiture. Elle s'intègre très bien à un circuit des villes impériales avec Meknès et Fès.</p>`,
      en: `<p>Calmer than Casablanca or Marrakech, Rabat is a green and pleasant capital, listed as a UNESCO World Heritage site.</p>
<h3>A day in Rabat</h3>
<p>Start with the <strong>Hassan Tower</strong>, an unfinished 12th-century minaret, and the <strong>Mohammed V Mausoleum</strong> just opposite. Then head to the <strong>Kasbah of the Udayas</strong>, with its blue-and-white alleys and views over the mouth of the Bouregreg. The Andalusian gardens just below are perfect for a break.</p>
<p>In the afternoon, wander through the medina, then along the Corniche at sunset.</p>
<h3>Easy to combine</h3>
<p>Rabat is only an hour from Casablanca by train or car. It fits perfectly into an imperial cities tour with Meknes and Fez.</p>`
    },
    sources: []
  }
];
