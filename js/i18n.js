/* ============================================
   KILLARNEY TOWN — Internationalisation (i18n)
   Languages: EN · GA · FR · ES · IT · DE
   ============================================ */
(function () {
  'use strict';

  const LANG_KEY = 'fe-site-lang';
  const DEFAULT  = 'en';

  /* ── Flag emoji + native names ── */
  const LANGUAGES = {
    en: { flag: '🇬🇧', name: 'English',   short: 'EN' },
    ga: { flag: '🇮🇪', name: 'Gaeilge',   short: 'GA' },
    fr: { flag: '🇫🇷', name: 'Français',  short: 'FR' },
    es: { flag: '🇪🇸', name: 'Español',   short: 'ES' },
    it: { flag: '🇮🇹', name: 'Italiano',  short: 'IT' },
    de: { flag: '🇩🇪', name: 'Deutsch',   short: 'DE' }
  };

  /* ══════════════════════════════════════════
     TRANSLATIONS
     ══════════════════════════════════════════ */
  const T = {

    /* ── Navigation ── */
    nav_home:      { en:'Home',     ga:'Baile',     fr:'Accueil',    es:'Inicio',   it:'Home',      de:'Startseite' },
    nav_gallery:   { en:'Gallery',  ga:'Gailearaí', fr:'Galerie',    es:'Galería',  it:'Galleria',  de:'Galerie'    },
    nav_about:     { en:'About',    ga:'Maidir',    fr:'À propos',   es:'Acerca',   it:'Chi siamo', de:'Über uns'   },
    nav_location:  { en:'Location', ga:'Suíomh',    fr:'Emplacement',es:'Ubicación',it:'Posizione', de:'Lage'       },
    nav_contact:   { en:'Contact',  ga:'Teagmháil', fr:'Contact',    es:'Contacto', it:'Contatto',  de:'Kontakt'    },
    theme_luminous:{ en:'Luminous', ga:'Lonrach',   fr:'Lumineux',   es:'Luminoso', it:'Luminoso',  de:'Leuchtend'  },
    theme_heritage:{ en:'Heritage', ga:'Oidhreacht',fr:'Patrimoine', es:'Herencia', it:'Patrimonio',de:'Erbe'       },


    /* ── Loader ── */
    loader_text:   { en:'Killarney Town', ga:'Killarney Town', fr:'Killarney Town', es:'Killarney Town', it:'Killarney Town', de:'Killarney Town' },

    /* ── Hero ── */
    hero_eyebrow:  { en:'Welcome to Killarney',       ga:'Fáilte go Cill Airne',       fr:'Bienvenue à Killarney',       es:'Bienvenido a Killarney',       it:'Benvenuti a Killarney',       de:'Willkommen in Killarney'       },
    hero_title:    { en:'Your Perfect<br>Irish Retreat',ga:'Do Chúlú<br>Foirfe in Éirinn',fr:'Votre Retraite<br>Irlandaise Parfaite',es:'Su Retiro<br>Irlandés Perfecto',it:'Il Vostro Perfetto<br>Rifugio Irlandese',de:'Ihr Perfekter<br>Irischer Rückzugsort' },
    hero_subtitle: { en:'4 Bedrooms · 2 Bathrooms · Free Parking · Sleeps 6', ga:'4 Sheomra Leapa · 2 Seomra Folctha · Páirceáil Saor in Aisce · Codladh 6', fr:'4 Chambres · 2 Salles de Bain · Parking Gratuit · 6 Voyageurs', es:'4 Dormitorios · 2 Baños · Aparcamiento Gratuito · 6 Huéspedes', it:'4 Camere · 2 Bagni · Parcheggio Gratuito · 6 Ospiti', de:'4 Schlafzimmer · 2 Badezimmer · Kostenloser Parkplatz · 6 Gäste' },
    hero_scroll:   { en:'Explore',  ga:'Féach',     fr:'Explorer',   es:'Explorar', it:'Esplora',   de:'Entdecken'  },

    /* ── Stats ── */
    stat_beds:     { en:'Bedrooms',     ga:'Seomraí Leapa',         fr:'Chambres',           es:'Dormitorios',            it:'Camere',                 de:'Schlafzimmer'          },
    stat_baths:    { en:'Bathrooms',   ga:'Seomraí Folctha',   fr:'Salles de Bain',  es:'Baños',              it:'Bagni',              de:'Badezimmer'        },
    stat_guests:   { en:'Guests',      ga:'Aíonna',            fr:'Voyageurs',       es:'Huéspedes',          it:'Ospiti',             de:'Gäste'             },
    stat_parking_v:{ en:'Free',        ga:'Saor',              fr:'Gratuit',         es:'Gratis',             it:'Gratuito',           de:'Kostenlos'         },
    stat_parking:  { en:'Parking',     ga:'Páirceáil',         fr:'Parking',         es:'Aparcamiento',       it:'Parcheggio',         de:'Parkplatz'         },

    /* ── Gallery ── */
    gallery_label: { en:'— Gallery',             ga:'— Gailearaí',            fr:'— Galerie',              es:'— Galería',              it:'— Galleria',             de:'— Galerie'              },
    gallery_title: { en:'Explore Every Room',     ga:'Féach ar Gach Seomra',   fr:'Explorez Chaque Pièce',  es:'Explore Cada Habitación', it:'Esplora Ogni Stanza',    de:'Entdecken Sie Jeden Raum'},

    /* ── Carousel captions ── */
    cap_property:  { en:'The Property',    ga:'An Réadmhaoin',       fr:'La Propriété',      es:'La Propiedad',       it:'La Proprietà',      de:'Das Anwesen'         },
    cap_mountain:  { en:'Mountain Views',  ga:'Radhairc Sléibhe',    fr:'Vue sur les Montagnes',es:'Vistas a la Montaña',it:'Vista sulle Montagne',de:'Bergblick'          },
    cap_master:    { en:'Master Bedroom',  ga:'Príomhsheomra Leapa', fr:'Chambre Principale', es:'Dormitorio Principal',it:'Camera Principale',  de:'Hauptschlafzimmer'   },
    cap_bed2:      { en:'Bedroom 2',       ga:'Seomra Leapa 2',      fr:'Chambre 2',          es:'Dormitorio 2',       it:'Camera 2',           de:'Schlafzimmer 2'      },
    cap_bed3:      { en:'Bedroom 3',       ga:'Seomra Leapa 3',      fr:'Chambre 3',          es:'Dormitorio 3',       it:'Camera 3',           de:'Schlafzimmer 3'      },
    cap_bed4:      { en:'Bedroom 4',       ga:'Seomra Leapa 4',      fr:'Chambre 4',          es:'Dormitorio 4',       it:'Camera 4',           de:'Schlafzimmer 4'      },
    cap_guest:     { en:'Guest Room',      ga:'Seomra na nAíonna',   fr:'Chambre d\'Amis',    es:'Habitación de Invitados',it:'Camera degli Ospiti',de:'Gästezimmer'       },
    cap_single:    { en:'Single Room',     ga:'Seomra Singil',       fr:'Chambre Simple',     es:'Habitación Individual',it:'Camera Singola',    de:'Einzelzimmer'        },
    cap_bathroom:  { en:'Bathroom',        ga:'Seomra Folctha',      fr:'Salle de Bain',      es:'Baño',               it:'Bagno',              de:'Badezimmer'          },
    cap_wc:        { en:'WC',              ga:'Leithreas',           fr:'WC',                 es:'Aseo',               it:'WC',                 de:'WC'                  },
    cap_ensuite:   { en:'En-suite',        ga:'En-suite',            fr:'Salle d\'Eau',       es:'Baño Privado',       it:'Bagno Privato',      de:'Ensuite'             },

    /* ── Scenic Banner ── */
    scenic_label:  { en:'— Nearby Attraction',           ga:'— Tarraingt in Aice Láimhe',         fr:'— Attraction à Proximité',           es:'— Atracción Cercana',               it:'— Attrazione Vicina',               de:'— Nahegelegene Attraktion'          },
    scenic_title:  { en:'Ross Castle<br>&amp; the Lakes',ga:'Caisleán an Rois<br>&amp; na Lochanna',fr:'Château de Ross<br>&amp; les Lacs', es:'Castillo de Ross<br>&amp; los Lagos',it:'Castello di Ross<br>&amp; i Laghi',  de:'Ross Castle<br>&amp; die Seen'      },
    scenic_text:   {
      en:'Just minutes from your doorstep — discover the iconic 15th-century castle, pristine lakes and the stunning Killarney National Park.',
      ga:'Díreach nóiméid ó do dhoras — aimsigh an caisleán iomráiteach ón 15ú haois, lochanna glana agus Páirc Náisiúnta iontach Chill Airne.',
      fr:'À quelques minutes de votre porte — découvrez le château emblématique du XVe siècle, les lacs cristallins et le magnifique Parc National de Killarney.',
      es:'A solo minutos de su puerta — descubra el emblemático castillo del siglo XV, lagos prístinos y el impresionante Parque Nacional de Killarney.',
      it:'A pochi minuti dalla vostra porta — scoprite l\'iconico castello del XV secolo, laghi incontaminati e lo splendido Parco Nazionale di Killarney.',
      de:'Nur wenige Minuten von Ihrer Haustür — entdecken Sie die ikonische Burg aus dem 15. Jahrhundert, kristallklare Seen und den atemberaubenden Killarney-Nationalpark.'
    },

    /* ── About ── */
    about_label:   { en:'— About the Property',          ga:'— Maidir leis an Réadmhaoin',        fr:'— À Propos de la Propriété',         es:'— Sobre la Propiedad',               it:'— Informazioni sulla Proprietà',     de:'— Über das Anwesen'                 },
    about_title:   { en:'Your Perfect Stay in Killarney', ga:'Do Fhanacht Foirfe i gCill Airne',   fr:'Votre Séjour Parfait à Killarney',   es:'Su Estancia Perfecta en Killarney',   it:'Il Vostro Soggiorno Perfetto a Killarney', de:'Ihr Perfekter Aufenthalt in Killarney' },
    about_text:    {
      en:'Welcome to Oakdale — a spacious and bright 4-bedroom home, perfect for families and groups. Featuring a fully equipped kitchen, bright living areas and free private parking for up to 5 cars. Ideally located just a 5-minute walk from Killarney town centre, adjacent to Aldi, Tesco and M&S. The perfect base for exploring Killarney National Park, the Ring of Kerry and the INEC arena.',
      ga:'Fáilte go Oakdale — teach fairsing geal le 4 sheomra leapa, foirfe do theaghlaigh agus do ghrúpaí. Le cistin lán-fheistithe, limistéir chónaithe geala agus páirceáil phríobháideach saor in aisce do suas le 5 charr. Suite díreach 5 nóiméad ar shiúl ó lár bhaile Chill Airne, in aice le Aldi, Tesco agus M&S.',
      fr:'Bienvenue à Oakdale — une maison spacieuse et lumineuse de 4 chambres, parfaite pour les familles et les groupes. Avec une cuisine entièrement équipée, des espaces de vie lumineux et un parking privé gratuit pour 5 voitures. Idéalement situé à 5 minutes à pied du centre-ville de Killarney.',
      es:'Bienvenido a Oakdale — un hogar espacioso y luminoso de 4 dormitorios, perfecto para familias y grupos. Con cocina totalmente equipada, áreas de estar luminosas y aparcamiento privado gratuito para 5 coches. Idealmente ubicado a solo 5 minutos a pie del centro de Killarney.',
      it:'Benvenuti a Oakdale — una casa spaziosa e luminosa con 4 camere da letto, perfetta per famiglie e gruppi. Con cucina completamente attrezzata, zone giorno luminose e parcheggio privato gratuito per 5 auto. Idealmente situato a soli 5 minuti a piedi dal centro di Killarney.',
      de:'Willkommen in Oakdale — ein geräumiges und helles Haus mit 4 Schlafzimmern, perfekt für Familien und Gruppen. Mit voll ausgestatteter Küche, hellen Wohnbereichen und kostenlosem Privatparkplatz für 5 Autos. Ideal gelegen, nur 5 Gehminuten vom Zentrum von Killarney entfernt.'
    },

    /* ── Location ── */
    loc_label:     { en:'— Excellent Location',                ga:'— Suíomh den Scoth',                    fr:'— Emplacement Excellent',              es:'— Ubicación Excelente',                it:'— Posizione Eccellente',               de:'— Hervorragende Lage'               },
    loc_title:     { en:'Everything Within Walking Distance',   ga:'Gach Rud ar Shiúlóid',                  fr:'Tout à Distance de Marche',            es:'Todo a Poca Distancia a Pie',          it:'Tutto a Distanza a Piedi',             de:'Alles in Gehweite'                  },

    /* Location cards */
    loc_aldi_t:    { en:'Aldi — Next Door',                    ga:'Aldi — In Aice Láimhe',                 fr:'Aldi — Juste à Côté',                 es:'Aldi — Al Lado',                       it:'Aldi — Accanto',                       de:'Aldi — Nebenan'                     },
    loc_aldi:      {
      en:'Right next door — one of Ireland\'s most popular supermarkets, offering excellent value on fresh produce, bakery items, wine and everyday essentials.',
      ga:'Ceann de na hollmhargaí is mó tóir in Éirinn, a thairgeann luach ar leith ar tháirgí úra, earraí bácúis, fíon agus bunriachtanais laethúla.',
      fr:'L\'un des supermarchés les plus populaires d\'Irlande, offrant un excellent rapport qualité-prix sur les produits frais, la boulangerie, le vin et les produits essentiels.',
      es:'Uno de los supermercados más populares de Irlanda, que ofrece excelente relación calidad-precio en productos frescos, panadería, vinos y productos esenciales.',
      it:'Uno dei supermercati più popolari d\'Irlanda, che offre un eccellente rapporto qualità-prezzo su prodotti freschi, panetteria, vino e beni di prima necessità.',
      de:'Einer der beliebtesten Supermärkte Irlands mit hervorragendem Preis-Leistungs-Verhältnis bei frischen Produkten, Backwaren, Wein und täglichem Bedarf.'
    },
    loc_deer_t:    { en:'Deerpark Retail Park',                ga:'Páirc Miondíola Deerpark',              fr:'Centre Commercial Deerpark',           es:'Centro Comercial Deerpark',            it:'Centro Commerciale Deerpark',          de:'Deerpark Einkaufspark'              },
    loc_deer:      {
      en:'Right on your doorstep: Tesco, Marks &amp; Spencer, Dealz, Maxi Zoo, Boots pharmacy, Costa Coffee and a wide range of shops.',
      ga:'Ar leac an dorais: Tesco, Marks &amp; Spencer, Dealz, Maxi Zoo, cógaslann Boots, Costa Coffee agus raon leathan siopaí.',
      fr:'Juste à votre porte : Tesco, Marks &amp; Spencer, Dealz, Maxi Zoo, pharmacie Boots, Costa Coffee et un large choix de boutiques.',
      es:'Justo a su puerta: Tesco, Marks &amp; Spencer, Dealz, Maxi Zoo, farmacia Boots, Costa Coffee y una amplia variedad de tiendas.',
      it:'Proprio sulla vostra soglia: Tesco, Marks &amp; Spencer, Dealz, Maxi Zoo, farmacia Boots, Costa Coffee e una vasta gamma di negozi.',
      de:'Direkt vor Ihrer Haustür: Tesco, Marks &amp; Spencer, Dealz, Maxi Zoo, Boots-Apotheke, Costa Coffee und eine große Auswahl an Geschäften.'
    },
    loc_town_t:    { en:'Killarney Town — 5 min walk',          ga:'Baile Chill Airne — 5 nóim ar shiúl',   fr:'Centre-ville — 5 min à pied',         es:'Centro de Killarney — 5 min a pie',    it:'Centro di Killarney — 5 min a piedi',  de:'Killarney Zentrum — 5 Min. zu Fuß'  },
    loc_town:      {
      en:'Just a 5-minute walk to the town centre. Traditional Irish pubs with live music, fine restaurants, boutiques and souvenir shops.',
      ga:'Díreach 5 nóiméad ar shiúl go lár an bhaile. Tithe tábhairne traidisiúnta le ceol beo, bialanna den chéad scoth, búitíocí agus siopaí cuimhneachán.',
      fr:'À seulement 5 minutes à pied du centre-ville. Pubs irlandais traditionnels avec musique live, restaurants raffinés, boutiques et magasins de souvenirs.',
      es:'A solo 5 minutos a pie del centro. Pubs irlandeses tradicionales con música en vivo, buenos restaurantes, boutiques y tiendas de recuerdos.',
      it:'A soli 5 minuti a piedi dal centro. Pub irlandesi tradizionali con musica dal vivo, ristoranti raffinati, boutique e negozi di souvenir.',
      de:'Nur 5 Gehminuten zum Zentrum. Traditionelle irische Pubs mit Live-Musik, gehobene Restaurants, Boutiquen und Souvenirläden.'
    },
    loc_park_t:    { en:'Free Parking — 5 Cars',                ga:'Páirceáil Saor — 5 Charr',              fr:'Parking Gratuit — 5 Voitures',        es:'Aparcamiento Gratis — 5 Coches',       it:'Parcheggio Gratis — 5 Auto',           de:'Kostenloser Parkplatz — 5 Autos'   },
    loc_park:      {
      en:'Free private parking for up to 5 cars directly at the house — a major advantage in tourist-popular Killarney, where central parking can be limited and expensive.',
      ga:'Páirceáil phríobháideach saor in aisce do suas le 5 charr díreach ag an teach — buntáiste mór i gCill Airne ina mbíonn turasóirí.',
      fr:'Parking privé gratuit pour 5 voitures directement à la maison — un avantage majeur dans le Killarney touristique.',
      es:'Aparcamiento privado gratuito para hasta 5 coches directamente en la casa — una gran ventaja en el turístico Killarney.',
      it:'Parcheggio privato gratuito per 5 auto direttamente presso la casa — un grande vantaggio nella turistica Killarney.',
      de:'Kostenloser Privatparkplatz für bis zu 5 Autos direkt am Haus — ein großer Vorteil im touristisch beliebten Killarney.'
    },
    loc_nature_t:  { en:'Nature &amp; Attractions',            ga:'An Dúlra &amp; Turais',                 fr:'Nature &amp; Attractions',             es:'Naturaleza &amp; Atracciones',         it:'Natura &amp; Attrazioni',              de:'Natur &amp; Sehenswürdigkeiten'     },
    loc_nature:    {
      en:'Killarney National Park (UNESCO), Ross Castle, Muckross House &amp; Gardens, Torc Waterfall — all just minutes away.',
      ga:'Páirc Náisiúnta Chill Airne (UNESCO), Caisleán an Rois, Teach &amp; Gairdíní Mhucros, Eas an Toirc — go léir díreach nóiméid ar shiúl.',
      fr:'Parc National de Killarney (UNESCO), Château de Ross, Muckross House &amp; Gardens, Cascade Torc — tous à quelques minutes.',
      es:'Parque Nacional de Killarney (UNESCO), Castillo de Ross, Muckross House &amp; Gardens, Cascada Torc — todo a pocos minutos.',
      it:'Parco Nazionale di Killarney (UNESCO), Castello di Ross, Muckross House &amp; Gardens, Cascata Torc — tutti a pochi minuti.',
      de:'Killarney-Nationalpark (UNESCO), Ross Castle, Muckross House &amp; Gärten, Torc-Wasserfall — alles nur wenige Minuten entfernt.'
    },
    loc_trans_t:   { en:'INEC & Transport',                     ga:'INEC & Iompar',                         fr:'INEC & Transports',                    es:'INEC & Transporte',                    it:'INEC & Trasporti',                     de:'INEC & Verkehr'                     },
    loc_trans:     {
      en:'INEC (Ireland\'s National Event Centre) — just 6 min by car. Train & Bus Station within walking distance. Kerry Airport 13 km away.',
      ga:'INEC (Ionad Náisiúnta Imeachtaí na hÉireann) — díreach 6 nóiméad ar charr. Stáisiún Traenach & Bus ar shiúlóid. Aerfort Chiarraí 13 km ar shiúl.',
      fr:'INEC (Centre National des Événements d\'Irlande) — à 6 min en voiture. Gare ferroviaire & routière à distance de marche. Aéroport de Kerry à 13 km.',
      es:'INEC (Centro Nacional de Eventos de Irlanda) — a 6 min en coche. Estación de tren y autobús a poca distancia. Aeropuerto de Kerry a 13 km.',
      it:'INEC (Centro Nazionale Eventi d\'Irlanda) — a 6 min in auto. Stazione treni e autobus raggiungibile a piedi. Aeroporto di Kerry a 13 km.',
      de:'INEC (Irlands Nationales Veranstaltungszentrum) — nur 6 Min. mit dem Auto. Bahn- & Busbahnhof in Gehweite. Kerry Airport 13 km entfernt.'
    },

    /* ── Why section ── */
    why_label:     { en:'— Why This Property',                 ga:'— Cén Fáth an Réadmhaoin Seo',          fr:'— Pourquoi Cette Propriété',           es:'— Por Qué Esta Propiedad',            it:'— Perché Questa Proprietà',            de:'— Warum Dieses Anwesen'             },
    why_title:     { en:'The Optimal Choice',                  ga:'An Rogha is Fearr',                     fr:'Le Choix Optimal',                    es:'La Elección Óptima',                   it:'La Scelta Ottimale',                   de:'Die Optimale Wahl'                  },
    why_p1:        {
      en:'Maximum convenience without needing a car — all major shops, cafés and services are within 50–300 metres. Perfect for families, couples, groups of friends or extended stays.',
      ga:'Uasáisiúlacht gan carr a bheith ag teastáil — tá na siopaí móra, na caifítí agus na seirbhísí go léir laistigh de 50–300 méadar. Foirfe do theaghlaigh, do lánúineacha, do ghrúpaí cairde nó d\'fhanachtaí fada.',
      fr:'Un confort maximal sans avoir besoin d\'une voiture — tous les magasins, cafés et services principaux sont à 50-300 mètres. Parfait pour les familles, les couples, les groupes d\'amis ou les séjours prolongés.',
      es:'Máxima comodidad sin necesidad de coche — todas las tiendas principales, cafés y servicios están a 50-300 metros. Perfecto para familias, parejas, grupos de amigos o estancias prolongadas.',
      it:'Massima comodità senza bisogno di un\'auto — tutti i negozi principali, caffè e servizi sono entro 50-300 metri. Perfetto per famiglie, coppie, gruppi di amici o soggiorni prolungati.',
      de:'Maximaler Komfort ohne Auto — alle wichtigen Geschäfte, Cafés und Dienstleistungen sind innerhalb von 50–300 Metern erreichbar. Perfekt für Familien, Paare, Freundesgruppen oder Langzeitaufenthalte.'
    },
    why_p2:        {
      en:'Ideal base for exploring the Ring of Kerry, Gap of Dunloe, Ladies View and the entire Kerry Peninsula. Located in a peaceful residential quarter, combining tranquillity and safety with full urban infrastructure.',
      ga:'Bunáit idéalach chun Fáinne Chiarraí, Bearna an Daingin, Radharc na mBan agus Leithinis Chiarraí ar fad a thaiscéaladh. Suite i gceantar cónaithe síochánta, ag meascadh suaimhneas agus sábháilteacht le bonneagar iomlán cathrach.',
      fr:'Base idéale pour explorer l\'Anneau du Kerry, le Gap of Dunloe, Ladies View et toute la péninsule du Kerry. Situé dans un quartier résidentiel paisible, alliant tranquillité et sécurité avec une infrastructure urbaine complète.',
      es:'Base ideal para explorar el Anillo de Kerry, Gap of Dunloe, Ladies View y toda la Península de Kerry. Ubicado en un barrio residencial tranquilo, combinando tranquilidad y seguridad con infraestructura urbana completa.',
      it:'Base ideale per esplorare l\'Anello di Kerry, il Gap of Dunloe, Ladies View e l\'intera Penisola di Kerry. Situato in un quartiere residenziale tranquillo, che unisce serenità e sicurezza con infrastrutture urbane complete.',
      de:'Idealer Ausgangspunkt für den Ring of Kerry, Gap of Dunloe, Ladies View und die gesamte Kerry-Halbinsel. In einem ruhigen Wohnviertel gelegen, das Ruhe und Sicherheit mit vollständiger städtischer Infrastruktur verbindet.'
    },
    why_p3:        {
      en:'This is a practical, well-thought-out solution for guests who value comfort, time efficiency and the opportunity to fully enjoy one of Ireland\'s most beautiful regions.',
      ga:'Is réiteach praiticiúil, smaoineach é seo d\'aíonna a bhfuil meas acu ar chompord, ar éifeachtúlacht ama agus ar an deis taitneamh iomlán a bhaint as ceann de na réigiúin is áille in Éirinn.',
      fr:'C\'est une solution pratique et bien pensée pour les voyageurs qui apprécient le confort, l\'efficacité et l\'opportunité de profiter pleinement de l\'une des plus belles régions d\'Irlande.',
      es:'Esta es una solución práctica y bien pensada para huéspedes que valoran la comodidad, la eficiencia del tiempo y la oportunidad de disfrutar plenamente de una de las regiones más hermosas de Irlanda.',
      it:'Questa è una soluzione pratica e ben studiata per gli ospiti che apprezzano il comfort, l\'efficienza del tempo e l\'opportunità di godere appieno di una delle regioni più belle d\'Irlanda.',
      de:'Dies ist eine praktische, durchdachte Lösung für Gäste, die Komfort, Zeiteffizienz und die Möglichkeit schätzen, eine der schönsten Regionen Irlands voll zu genießen.'
    },
    why_quote:     {
      en:'"Previous guests frequently comment that this location perfectly balances relaxed living with easy access to both town life and spectacular nature. We look forward to welcoming you."',
      ga:'"Is minic a deir aíonna roimhe seo go gcothromaíonn an suíomh seo maireachtáil shuaimhneach le rochtain éasca ar shaol an bhaile agus ar an dúlra iontach. Táimid ag tnúth le fáilte a chur romhat."',
      fr:'«&nbsp;Les précédents voyageurs commentent fréquemment que cet emplacement équilibre parfaitement un mode de vie détendu avec un accès facile à la vie urbaine et à une nature spectaculaire. Nous avons hâte de vous accueillir.&nbsp;»',
      es:'"Huéspedes anteriores comentan frecuentemente que esta ubicación equilibra perfectamente la vida relajada con fácil acceso tanto a la vida urbana como a la naturaleza espectacular. Esperamos darle la bienvenida."',
      it:'"Gli ospiti precedenti commentano spesso che questa posizione bilancia perfettamente una vita rilassata con un facile accesso sia alla vita cittadina che alla natura spettacolare. Non vediamo l\'ora di darvi il benvenuto."',
      de:'„Frühere Gäste bemerken häufig, dass dieser Standort entspanntes Wohnen perfekt mit einfachem Zugang zum Stadtleben und spektakulärer Natur verbindet. Wir freuen uns darauf, Sie willkommen zu heißen."'
    },

    /* ── Footer ── */
    footer_vid_t:  { en:'Discover Killarney',                  ga:'Aimsigh Cill Airne',                    fr:'Découvrez Killarney',                  es:'Descubra Killarney',                   it:'Scopri Killarney',                     de:'Entdecken Sie Killarney'            },
    footer_vid_s:  { en:'Ross Castle &amp; the Lakes',         ga:'Caisleán an Rois &amp; na Lochanna',    fr:'Château de Ross &amp; les Lacs',       es:'Castillo de Ross &amp; los Lagos',     it:'Castello di Ross &amp; i Laghi',       de:'Ross Castle &amp; die Seen'         },
    footer_tagline:{ en:'Your home away from home in Killarney',ga:'Do bhaile ó bhaile i gCill Airne',     fr:'Votre chez-vous loin de chez vous à Killarney',es:'Su hogar lejos del hogar en Killarney',it:'La vostra casa lontano da casa a Killarney',de:'Ihr Zuhause fern der Heimat in Killarney' },
    footer_copy:   { en:'© 2026 Killarney Town Airbnb Booking', ga:'© 2026 Killarney Town Airbnb Booking', fr:'© 2026 Killarney Town Airbnb Booking', es:'© 2026 Killarney Town Airbnb Booking', it:'© 2026 Killarney Town Airbnb Booking', de:'© 2026 Killarney Town Airbnb Booking' },
    footer_loc:    { en:'Killarney, Co. Kerry, Ireland',        ga:'Cill Airne, Co. Chiarraí, Éire',        fr:'Killarney, Co. Kerry, Irlande',        es:'Killarney, Co. Kerry, Irlanda',        it:'Killarney, Co. Kerry, Irlanda',        de:'Killarney, Co. Kerry, Irland'       },

    /* ── Navigation (missing) ── */
    nav_booking:   { en:'Book Now', ga:'Cuir in Áirithe', fr:'Réserver', es:'Reservar', it:'Prenota Ora', de:'Jetzt Buchen' },

    /* ── Amenities Section ── */
    amenities_label: { en:'— What This Place Offers', ga:'— Cad a Thairgeann an Áit Seo', fr:'— Ce Que Ce Lieu Offre', es:'— Lo Que Ofrece Este Lugar', it:'— Cosa Offre Questo Luogo', de:'— Was Dieser Ort Bietet' },
    amenities_title: { en:'Amenities & Comfort', ga:'Áiseanna & Compord', fr:'Équipements & Confort', es:'Comodidades & Confort', it:'Comfort & Servizi', de:'Ausstattung & Komfort' },
    amen_kitchen_t:  { en:'Full Kitchen', ga:'Cistin Iomlán', fr:'Cuisine Complète', es:'Cocina Completa', it:'Cucina Completa', de:'Voll Ausgestattete Küche' },
    amen_kitchen:    { en:'Refrigerator, oven, microwave, dishwasher, kettle, toaster, pots & pans, dishes, wine glasses — everything for home cooking.', ga:'Cuisneoir, oigheann, micreathonnán, miasnitheoir, citeal, tóstaer, potaí & pannóga, soithí, gloiní fíona — gach rud le haghaidh cócaireachta baile.', fr:'Réfrigérateur, four, micro-ondes, lave-vaisselle, bouilloire, grille-pain, casseroles, vaisselle, verres à vin — tout pour cuisiner.', es:'Refrigerador, horno, microondas, lavavajillas, hervidor, tostadora, ollas y sartenes, vajilla, copas de vino — todo para cocinar.', it:'Frigorifero, forno, microonde, lavastoviglie, bollitore, tostapane, pentole, piatti, bicchieri da vino — tutto per cucinare.', de:'Kühlschrank, Backofen, Mikrowelle, Geschirrspüler, Wasserkocher, Toaster, Töpfe & Pfannen, Geschirr, Weingläser — alles zum Kochen.' },
    amen_wifi_t:     { en:'Free WiFi', ga:'WiFi Saor in Aisce', fr:'WiFi Gratuit', es:'WiFi Gratis', it:'WiFi Gratuito', de:'Kostenloses WLAN' },
    amen_wifi:       { en:'High-speed wireless internet throughout the house — stay connected, stream, and work remotely with ease.', ga:'Idirlíon gan sreang ardluais ar fud an tí — fan ceangailte, sruthú, agus obair go cianda go héasca.', fr:'Internet haut débit sans fil dans toute la maison — restez connecté, streamez et travaillez à distance facilement.', es:'Internet inalámbrico de alta velocidad en toda la casa — manténgase conectado, transmita y trabaje remotamente con facilidad.', it:'Internet wireless ad alta velocità in tutta la casa — rimanete connessi, guardate streaming e lavorate da remoto con facilità.', de:'Highspeed-WLAN im ganzen Haus — bleiben Sie verbunden, streamen und arbeiten Sie bequem aus der Ferne.' },
    amen_parking_t:  { en:'Free Parking', ga:'Páirceáil Saor', fr:'Parking Gratuit', es:'Aparcamiento Gratis', it:'Parcheggio Gratuito', de:'Kostenloser Parkplatz' },
    amen_parking:    { en:'Private parking on premises for up to 5 cars — a rare advantage in tourist-popular Killarney.', ga:'Páirceáil phríobháideach ar an láithreán do suas le 5 charr — buntáiste annamh i gCill Airne.', fr:'Parking privé sur place pour 5 voitures — un avantage rare dans le Killarney touristique.', es:'Aparcamiento privado en la propiedad para hasta 5 coches — una ventaja rara en el turístico Killarney.', it:'Parcheggio privato in loco per 5 auto — un raro vantaggio nella turistica Killarney.', de:'Privatparkplatz vor Ort für 5 Autos — ein seltener Vorteil im touristischen Killarney.' },
    amen_laundry_t:  { en:'Washer & Dryer', ga:'Meaisín Níocháin & Triomadóir', fr:'Lave-linge & Sèche-linge', es:'Lavadora & Secadora', it:'Lavatrice & Asciugatrice', de:'Waschmaschine & Trockner' },
    amen_laundry:    { en:'Full-size washing machine and dryer, iron, hangers, and bed linens provided. Perfect for longer stays.', ga:'Meaisín níocháin agus triomadóir lánmhéide, iarann, crochóirí, agus línéadaigh leapa curtha ar fáil. Foirfe d\'fhanachtaí fada.', fr:'Lave-linge et sèche-linge pleine taille, fer à repasser, cintres et linge de lit fournis. Parfait pour les longs séjours.', es:'Lavadora y secadora de tamaño completo, plancha, perchas y ropa de cama proporcionados. Perfecto para estancias largas.', it:'Lavatrice e asciugatrice a grandezza naturale, ferro da stiro, grucce e biancheria da letto forniti. Perfetto per soggiorni lunghi.', de:'Waschmaschine und Trockner in voller Größe, Bügeleisen, Kleiderbügel und Bettwäsche vorhanden. Perfekt für längere Aufenthalte.' },
    amen_heating_t:  { en:'Central Heating', ga:'Téamh Lárnach', fr:'Chauffage Central', es:'Calefacción Central', it:'Riscaldamento Centrale', de:'Zentralheizung' },
    amen_heating:    { en:'Whole-house central heating for comfortable warmth in all seasons — cosy Irish evenings guaranteed.', ga:'Téamh lárnach ar fud an tí le haghaidh teasa compordach i ngach séasúr — tráthnónta cluthar Éireannacha cinnte.', fr:'Chauffage central dans toute la maison pour une chaleur confortable en toutes saisons — soirées irlandaises douillettes garanties.', es:'Calefacción central en toda la casa para una calidez confortable en todas las estaciones — noches irlandesas acogedoras garantizadas.', it:'Riscaldamento centralizzato in tutta la casa per un calore confortevole in tutte le stagioni — serate irlandesi accoglienti garantite.', de:'Zentralheizung im ganzen Haus für angenehme Wärme zu jeder Jahreszeit — gemütliche irische Abende garantiert.' },
    amen_bath_t:     { en:'Bathtub & En-suites', ga:'Folcadán & En-suites', fr:'Baignoire & Salles d\'eau', es:'Bañera & Baños Privados', it:'Vasca & Bagni Privati', de:'Badewanne & Ensuite-Bäder' },
    amen_bath:       { en:'2 bathrooms including a full bathtub, 2 en-suites, hair dryer and hot water. Towels provided.', ga:'2 seomra folctha lena n-áirítear folcadán iomlán, 2 en-suite, triomadóir gruaige agus uisce te. Tuáillí curtha ar fáil.', fr:'2 salles de bain dont une baignoire, 2 salles d\'eau, sèche-cheveux et eau chaude. Serviettes fournies.', es:'2 baños incluyendo bañera completa, 2 baños privados, secador de pelo y agua caliente. Toallas proporcionadas.', it:'2 bagni con vasca completa, 2 bagni privati, asciugacapelli e acqua calda. Asciugamani forniti.', de:'2 Badezimmer mit Badewanne, 2 Ensuite-Bäder, Föhn und Warmwasser. Handtücher vorhanden.' },
    amen_tv_t:       { en:'Television', ga:'Teilifíseán', fr:'Télévision', es:'Televisión', it:'Televisore', de:'Fernseher' },
    amen_tv:         { en:'TV available for entertainment — relax after a day exploring the Ring of Kerry.', ga:'Teilifíseán ar fáil le haghaidh siamsaíochta — lig do scíth tar éis lá ag taiscéaladh Fháinne Chiarraí.', fr:'TV disponible pour le divertissement — détendez-vous après une journée d\'exploration de l\'Anneau du Kerry.', es:'TV disponible para entretenimiento — relájese después de un día explorando el Anillo de Kerry.', it:'TV disponibile per l\'intrattenimento — rilassatevi dopo una giornata esplorando l\'Anello di Kerry.', de:'TV für Unterhaltung verfügbar — entspannen Sie sich nach einem Tag am Ring of Kerry.' },
    amen_garden_t:   { en:'Private Garden', ga:'Gairdín Príobháideach', fr:'Jardin Privé', es:'Jardín Privado', it:'Giardino Privato', de:'Privatgarten' },
    amen_garden:     { en:'Enclosed backyard garden — a safe and peaceful outdoor space for relaxation.', ga:'Gairdín cúil iata — spás lasmuigh sábháilte agus síochánta le haghaidh scíthe.', fr:'Jardin arrière clos — un espace extérieur sûr et paisible pour la détente.', es:'Jardín trasero cerrado — un espacio exterior seguro y tranquilo para relajarse.', it:'Giardino recintato — uno spazio esterno sicuro e tranquillo per il relax.', de:'Eingezäunter Garten — ein sicherer und friedlicher Außenbereich zur Entspannung.' },
    amen_safety_t:   { en:'Safety Equipment', ga:'Trealamh Sábháilteachta', fr:'Équipement de Sécurité', es:'Equipos de Seguridad', it:'Attrezzature di Sicurezza', de:'Sicherheitsausstattung' },
    amen_safety:     { en:'Smoke alarm, carbon monoxide alarm, fire extinguisher and first aid kit — your safety is our priority.', ga:'Aláram deataigh, aláram aonocsaíd charbóin, múchtóir dóiteáin agus fearas garchabhrach — is í do shábháilteacht ár dtosaíocht.', fr:'Détecteur de fumée, détecteur de monoxyde de carbone, extincteur et trousse de premiers secours — votre sécurité est notre priorité.', es:'Alarma de humo, alarma de monóxido de carbono, extintor y botiquín de primeros auxilios — su seguridad es nuestra prioridad.', it:'Rilevatore di fumo, rilevatore di monossido di carbonio, estintore e kit di pronto soccorso — la vostra sicurezza è la nostra priorità.', de:'Rauchmelder, CO-Melder, Feuerlöscher und Erste-Hilfe-Set — Ihre Sicherheit hat Priorität.' },
    amen_checkin_t:  { en:'Self Check-in', ga:'Féin-Seiceáil Isteach', fr:'Arrivée Autonome', es:'Check-in Autónomo', it:'Self Check-in', de:'Selbst-Check-in' },
    amen_checkin:    { en:'Smart lock for flexible self check-in — arrive at your convenience, no waiting required.', ga:'Glas cliste le haghaidh féin-seiceáil isteach solúbtha — tar ag am a oireann duit, gan fanacht.', fr:'Serrure intelligente pour un check-in flexible — arrivez à votre convenance, sans attente.', es:'Cerradura inteligente para check-in flexible — llegue a su conveniencia, sin esperas.', it:'Serratura smart per check-in flessibile — arrivate quando volete, senza attese.', de:'Smartes Schloss für flexiblen Self-Check-in — kommen Sie wann Sie möchten, kein Warten nötig.' },
    amen_family_t:   { en:'Family Friendly', ga:'Oiriúnach do Theaghlaigh', fr:'Adapté aux Familles', es:'Apto para Familias', it:'Adatto alle Famiglie', de:'Familienfreundlich' },
    amen_family:     { en:'Travel crib and high chair available on request — families with small children are welcome.', ga:'Cliabhán taistil agus cathaoir ard ar fáil arna iarraidh — fáilte roimh theaghlaigh le leanaí beaga.', fr:'Lit bébé et chaise haute disponibles sur demande — les familles avec jeunes enfants sont les bienvenues.', es:'Cuna de viaje y trona disponibles bajo petición — familias con niños pequeños son bienvenidas.', it:'Lettino da viaggio e seggiolone disponibili su richiesta — le famiglie con bambini piccoli sono benvenute.', de:'Reisebett und Hochstuhl auf Anfrage verfügbar — Familien mit Kleinkindern sind willkommen.' },
    amen_longstay_t: { en:'Long-term Stays', ga:'Fanachtaí Fadtéarmacha', fr:'Séjours Longue Durée', es:'Estancias Largas', it:'Soggiorni Lunghi', de:'Langzeitaufenthalte' },
    amen_longstay:   { en:'Extended stays welcome — fully equipped for comfortable long-term living with all essential amenities.', ga:'Fáilte roimh fhanachtaí fada — lánfheistithe le haghaidh maireachtála fadtéarmaí compordaí le gach áis riachtanach.', fr:'Séjours prolongés bienvenus — entièrement équipé pour un séjour longue durée confortable.', es:'Estancias prolongadas bienvenidas — totalmente equipado para una vida a largo plazo cómoda.', it:'Soggiorni prolungati benvenuti — completamente attrezzato per una vita a lungo termine confortevole.', de:'Langzeitaufenthalte willkommen — voll ausgestattet für komfortables Langzeitwohnen.' },

    /* ── House Rules ── */
    rules_label:     { en:'— House Rules', ga:'— Rialacha an Tí', fr:'— Règlement Intérieur', es:'— Normas de la Casa', it:'— Regole della Casa', de:'— Hausregeln' },
    rules_title:     { en:'Know Before You Go', ga:'Bí ar an Eolas Roimh Dhul', fr:'À Savoir Avant de Partir', es:'Lo Que Debe Saber', it:'Da Sapere Prima di Partire', de:'Gut zu Wissen' },
    rule_checkin_t:  { en:'Check-in', ga:'Seiceáil Isteach', fr:'Arrivée', es:'Check-in', it:'Check-in', de:'Check-in' },
    rule_checkin:    { en:'After 3:00 PM', ga:'Tar éis 3:00 PM', fr:'Après 15h00', es:'Después de las 15:00', it:'Dopo le 15:00', de:'Nach 15:00 Uhr' },
    rule_checkout_t: { en:'Checkout', ga:'Seiceáil Amach', fr:'Départ', es:'Check-out', it:'Check-out', de:'Check-out' },
    rule_checkout:   { en:'Before 10:00 AM', ga:'Roimh 10:00 AM', fr:'Avant 10h00', es:'Antes de las 10:00', it:'Prima delle 10:00', de:'Vor 10:00 Uhr' },
    rule_guests_t:   { en:'Maximum Guests', ga:'Uasmhéid Aíonna', fr:'Nombre Max. de Voyageurs', es:'Máximo de Huéspedes', it:'Ospiti Massimi', de:'Max. Gäste' },
    rule_guests:     { en:'6 guests', ga:'6 aíonna', fr:'6 voyageurs', es:'6 huéspedes', it:'6 ospiti', de:'6 Gäste' },
    rule_smoking_t:  { en:'No Smoking', ga:'Cosc ar Chaitheamh Tobac', fr:'Non-Fumeur', es:'No Fumar', it:'Vietato Fumare', de:'Nichtraucher' },
    rule_smoking:    { en:'Smoking is not permitted', ga:'Ní cheadaítear caitheamh tobac', fr:'Il est interdit de fumer', es:'No se permite fumar', it:'Non è permesso fumare', de:'Rauchen ist nicht gestattet' },
    rule_pets_t:     { en:'No Pets', ga:'Gan Peataí', fr:'Pas d\'Animaux', es:'Sin Mascotas', it:'Niente Animali', de:'Keine Haustiere' },
    rule_pets:       { en:'Pets are not allowed', ga:'Ní cheadaítear peataí', fr:'Les animaux ne sont pas acceptés', es:'No se admiten mascotas', it:'Gli animali non sono ammessi', de:'Haustiere sind nicht erlaubt' },
    rule_parties_t:  { en:'No Parties', ga:'Gan Cóisirí', fr:'Pas de Fêtes', es:'Sin Fiestas', it:'Niente Feste', de:'Keine Partys' },
    rule_parties:    { en:'No parties or events', ga:'Gan cóisirí ná imeachtaí', fr:'Pas de fêtes ni d\'événements', es:'No se permiten fiestas ni eventos', it:'Nessuna festa o evento', de:'Keine Partys oder Veranstaltungen' },

    /* ── Reviews ── */
    reviews_label:   { en:'— Guest Reviews', ga:'— Léirmheasanna Aíonna', fr:'— Avis des Voyageurs', es:'— Opiniones de Huéspedes', it:'— Recensioni degli Ospiti', de:'— Gästebewertungen' },
    reviews_title:   { en:'What Our Guests Say', ga:'Cad a Deir Ár nAíonna', fr:'Ce Que Disent Nos Voyageurs', es:'Lo Que Dicen Nuestros Huéspedes', it:'Cosa Dicono i Nostri Ospiti', de:'Was Unsere Gäste Sagen' },
    review1_date:    { en:'April 2026', ga:'Aibreán 2026', fr:'Avril 2026', es:'Abril 2026', it:'Aprile 2026', de:'April 2026' },
    review1_text:    { en:'"This house was perfect for us. Denis communicated everything clearly and let us know that we could reach out at any time. Location was also perfect. 5 minute walk into town. Would recommend!"', ga:'"Bhí an teach seo foirfe dúinn. Chuir Denis gach rud in iúl go soiléir agus lig sé dúinn fios a chur air am ar bith. Bhí an suíomh foirfe freisin. Siúl 5 nóiméad go dtí an baile. Mholfainn é!"', fr:'"Cette maison était parfaite pour nous. Denis a communiqué clairement et nous a fait savoir que nous pouvions le contacter à tout moment. L\'emplacement était également parfait. 5 minutes à pied du centre-ville. Je recommande !"', es:'"Esta casa fue perfecta para nosotros. Denis se comunicó de manera clara y nos hizo saber que podíamos contactarlo en cualquier momento. La ubicación también fue perfecta. 5 minutos a pie del centro. ¡Lo recomiendo!"', it:'"Questa casa era perfetta per noi. Denis ha comunicato tutto chiaramente e ci ha fatto sapere che potevamo contattarlo in qualsiasi momento. Anche la posizione era perfetta. 5 minuti a piedi dal centro. Lo consiglio!"', de:'"Dieses Haus war perfekt für uns. Denis hat alles klar kommuniziert und uns wissen lassen, dass wir uns jederzeit melden können. Die Lage war auch perfekt. 5 Minuten zu Fuß in die Stadt. Sehr empfehlenswert!"' },
    reviews_see_all: { en:'See all reviews on Airbnb →', ga:'Féach ar gach léirmheas ar Airbnb →', fr:'Voir tous les avis sur Airbnb →', es:'Ver todas las opiniones en Airbnb →', it:'Vedi tutte le recensioni su Airbnb →', de:'Alle Bewertungen auf Airbnb ansehen →' },

    /* ── Map Section ── */
    map_label:       { en:'— Find Us', ga:'— Aimsigh Sinn', fr:'— Nous Trouver', es:'— Encuéntrenos', it:'— Dove Trovarci', de:'— So Finden Sie Uns' },
    map_title:       { en:'Where You\'ll Be', ga:'Cá mBeidh Tú', fr:'Où Vous Serez', es:'Dónde Estará', it:'Dove Sarete', de:'Wo Sie Sein Werden' },
    map_subtitle:    { en:'Killarney, County Kerry, Ireland — just a 5-minute walk from the town centre, next to Deerpark Retail Park.', ga:'Cill Airne, Contae Chiarraí, Éire — díreach 5 nóiméad ar shiúl ó lár an bhaile, in aice le Páirc Miondíola Deerpark.', fr:'Killarney, Comté de Kerry, Irlande — à 5 minutes à pied du centre-ville, à côté du centre commercial Deerpark.', es:'Killarney, Condado de Kerry, Irlanda — a solo 5 minutos a pie del centro, junto al centro comercial Deerpark.', it:'Killarney, Contea di Kerry, Irlanda — a soli 5 minuti a piedi dal centro, accanto al centro commerciale Deerpark.', de:'Killarney, County Kerry, Irland — nur 5 Gehminuten vom Zentrum, neben dem Deerpark Einkaufspark.' },
    map_open:        { en:'Open in Google Maps →', ga:'Oscail i Google Maps →', fr:'Ouvrir dans Google Maps →', es:'Abrir en Google Maps →', it:'Apri in Google Maps →', de:'In Google Maps öffnen →' },

    /* ── Booking Section ── */
    booking_label:       { en:'— Book Your Stay', ga:'— Cuir d\'Fhanacht in Áirithe', fr:'— Réservez Votre Séjour', es:'— Reserve Su Estancia', it:'— Prenota il Tuo Soggiorno', de:'— Buchen Sie Ihren Aufenthalt' },
    booking_title:       { en:'Check Availability', ga:'Seiceáil Infhaighteacht', fr:'Vérifier la Disponibilité', es:'Comprobar Disponibilidad', it:'Verifica Disponibilità', de:'Verfügbarkeit Prüfen' },
    booking_subtitle:    { en:'Select your dates to check availability, then book securely through Airbnb.', ga:'Roghnaigh do dhátaí chun infhaighteacht a sheiceáil, ansin cuir in áirithe go slán trí Airbnb.', fr:'Sélectionnez vos dates pour vérifier la disponibilité, puis réservez en toute sécurité via Airbnb.', es:'Seleccione sus fechas para comprobar disponibilidad, luego reserve de forma segura a través de Airbnb.', it:'Selezionate le vostre date per verificare la disponibilità, poi prenotate in sicurezza tramite Airbnb.', de:'Wählen Sie Ihre Daten, um die Verfügbarkeit zu prüfen, und buchen Sie dann sicher über Airbnb.' },
    booking_select_dates:{ en:'Select your dates', ga:'Roghnaigh do dhátaí', fr:'Sélectionnez vos dates', es:'Seleccione sus fechas', it:'Selezionate le date', de:'Wählen Sie Ihre Daten' },
    booking_min_nights:  { en:'Minimum stay: <strong id="booking-min-nights">5</strong> nights', ga:'Fanacht íosta: <strong id="booking-min-nights">5</strong> oíche', fr:'Séjour minimum : <strong id="booking-min-nights">5</strong> nuits', es:'Estancia mínima: <strong id="booking-min-nights">5</strong> noches', it:'Soggiorno minimo: <strong id="booking-min-nights">5</strong> notti', de:'Mindestaufenthalt: <strong id="booking-min-nights">5</strong> Nächte' },
    booking_available:   { en:'Available', ga:'Ar Fáil', fr:'Disponible', es:'Disponible', it:'Disponibile', de:'Verfügbar' },
    booking_booked:      { en:'Booked', ga:'Curtha in Áirithe', fr:'Réservé', es:'Reservado', it:'Prenotato', de:'Gebucht' },
    booking_btn:         { en:'Book on Airbnb', ga:'Cuir in Áirithe ar Airbnb', fr:'Réserver sur Airbnb', es:'Reservar en Airbnb', it:'Prenota su Airbnb', de:'Auf Airbnb Buchen' }
  };

  /* ══════════════════════════════════════════
     APPLY TRANSLATIONS
     ══════════════════════════════════════════ */
  function applyLang(lang) {
    if (!LANGUAGES[lang]) lang = DEFAULT;
    document.documentElement.setAttribute('lang', lang);

    /* Translate all data-i18n elements */
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (T[key] && T[key][lang]) {
        el.innerHTML = T[key][lang];
      }
    });

    /* Translate data-i18n-caption on carousel slides */
    document.querySelectorAll('[data-i18n-caption]').forEach(el => {
      const key = el.getAttribute('data-i18n-caption');
      if (T[key] && T[key][lang]) {
        el.setAttribute('data-caption', T[key][lang]);
      }
    });
    /* Update the visible caption immediately */
    const captionEl = document.getElementById('carousel-caption');
    const track = document.getElementById('carousel-track');
    if (captionEl && track) {
      const wrapper = document.querySelector('.carousel-track-wrapper');
      if (wrapper) {
        const slides = track.querySelectorAll('.carousel-slide');
        const slideW = slides[0] ? slides[0].getBoundingClientRect().width + 20 : 300;
        const idx = Math.round(wrapper.scrollLeft / slideW);
        if (slides[idx]) captionEl.textContent = slides[idx].getAttribute('data-caption') || '';
      }
    }

    /* Update the dropdown UI */
    const currentFlag = document.getElementById('lang-current-flag');
    const currentCode = document.getElementById('lang-current-code');
    if (currentFlag) currentFlag.textContent = LANGUAGES[lang].flag;
    if (currentCode) currentCode.textContent = LANGUAGES[lang].short;

    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang') === lang);
    });

    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  /* ══════════════════════════════════════════
     BUILD DROPDOWN
     ══════════════════════════════════════════ */
  function buildLangSwitcher() {
    const switcher = document.getElementById('lang-switcher');
    if (!switcher) return;

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'lang-toggle';
    toggle.id = 'lang-toggle';
    toggle.setAttribute('aria-label', 'Select language');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-haspopup', 'listbox');
    toggle.innerHTML = `
      <span class="lang-flag" id="lang-current-flag">🇬🇧</span>
      <span class="lang-code" id="lang-current-code">EN</span>
      <svg class="lang-chevron" viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true"><polyline points="4 6 8 10 12 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    `;

    const dropdown = document.createElement('div');
    dropdown.className = 'lang-dropdown';
    dropdown.id = 'lang-dropdown';
    dropdown.setAttribute('role', 'listbox');
    dropdown.setAttribute('aria-label', 'Language selection');

    Object.keys(LANGUAGES).forEach(code => {
      const lang = LANGUAGES[code];
      const opt = document.createElement('button');
      opt.type = 'button';
      opt.className = 'lang-option';
      opt.setAttribute('data-lang', code);
      opt.setAttribute('role', 'option');
      opt.innerHTML = `<span class="lang-opt-flag">${lang.flag}</span><span class="lang-opt-name">${lang.name}</span><span class="lang-opt-code">${lang.short}</span>`;
      opt.addEventListener('click', () => {
        applyLang(code);
        closeDropdown();
      });
      dropdown.appendChild(opt);
    });

    switcher.appendChild(toggle);
    switcher.appendChild(dropdown);

    /* Toggle open/close */
    let isOpen = false;
    function openDropdown() {
      isOpen = true;
      dropdown.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.classList.add('open');
    }
    function closeDropdown() {
      isOpen = false;
      dropdown.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.classList.remove('open');
    }
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      isOpen ? closeDropdown() : openDropdown();
    });
    document.addEventListener('click', (e) => {
      if (isOpen && !switcher.contains(e.target)) closeDropdown();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeDropdown();
    });
  }

  /* ══════════════════════════════════════════
     INIT
     ══════════════════════════════════════════ */
  buildLangSwitcher();
  let saved = DEFAULT;
  try { saved = localStorage.getItem(LANG_KEY) || DEFAULT; } catch (e) {}
  applyLang(LANGUAGES[saved] ? saved : DEFAULT);

  /* Expose for external use */
  window.FE_i18n = { applyLang, LANGUAGES };
})();
