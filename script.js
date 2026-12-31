// Cèltic Girona: comportament de la pàgina principal.
// 1. Textos i idiomes  2. Menú  3. Vídeos  4. Premsa  5. Trivial  6. Sorpresa

/* ---------- 1. Textos i idiomes ---------- */
// Cada clau correspon a un atribut data-i18n de l'HTML. El català també és escrit a index.html:
// si canvies un text, canvia'l als dos llocs.
const i18nData = {
    ca: {
        "nav.inici": "Inici",
        "nav.quiSom": "Qui Som",
        "nav.premsa": "Premsa & TV",
        "nav.botiga": "Botiga",
        "nav.patrocinadors": "Col·laboradors",
        "nav.sessions": "Prepara entrenaments",
        "nav.juguem": "Juguem",
        "nav.enllacos": "Enllaços",
        "nav.contacte": "Contacte",
        "lang.label": "Idioma:",
        "quiSom.title": "Hola! Som el Cèltic Girona",
        "quiSom.card1.title": "Cèltic Girona",
        "quiSom.card1.text": "Som el primer club de futbol gaèlic de la província de Girona i el tercer de Catalunya. Un club jove, nascut el 2025, amb moltes ganes de compartir un esport que aquí encara coneix poca gent.",
        "quiSom.card1.trainingTitle": "Entrenaments",
        "quiSom.card1.trainingText": "Els entrenaments es fan cada dilluns de 19:00 a 20:30, en sessions mixtes que es duen a terme alternativament a les instal·lacions del Servei d’Esports de la Universitat de Girona i del Club Esportiu Pontenc.",
        "quiSom.card1.callToAction": "Si vols venir a provar-ho, no dubtis a contactar amb nosaltres! ☘️♥️",
        "quiSom.card2.title": "Futbol Gaèlic",
        "quiSom.card2.text": "El futbol gaèlic és un esport d’equip originari d’Irlanda que combina elements del futbol i del rugbi. Es juga amb una pilota rodona que es pot xutar, portar amb les mans i passar als companys. Cada equip intenta marcar punts xutant la pilota entre els pals de la porteria de rugbi o per sobre del travesser. És l'esport nacional d’Irlanda i la seva versió moderna es va codificar arran de la fundació de la Gaelic Athletic Association (GAA) al 1884. Aquesta organització va establir regles clares i va promoure el joc com a símbol de la cultura irlandesa.",
        "quiSom.card2.stats": "50.000 persones a la final femenina All-Ireland del 2017 a Dublín.",
        "quiSom.card3.title": "Comunitat i Valors",
        "quiSom.card3.text": "Al Cèltic Girona creiem en l’esport com una manera de crear comunitat i connectar persones de diferents llocs i cultures. Promovem valors com el respecte, el treball en equip i el bon ambient dins i fora del camp. Volem ser un espai obert on tothom se senti benvingut, tingui o no experiència prèvia amb el futbol gaèlic. Junts fem créixer aquest esport a Girona i a tot Catalunya.",
        "quiSom.card3.valuesTitle": "Valors del Futbol Gaèlic",
        "premsa.title": "Premsa, Radio i Televisió",
        "premsa.readArticle": "Llegir article",
        "premsa.watchVideo": "Veure video",
        "botiga.title": "Botiga Online",
        "botiga.subtitle": "Accedeix a la botiga oficial del Cèltic Girona",
        "botiga.enter": "Entra a la botiga",
        "patrocinadors.title": "Col·laboradors i patrocinadors",
        "patrocinadors.groupCollabs": "Col·laboradors",
        "patrocinadors.groupSponsors": "Patrocinadors",
        "patrocinadors.groupNewPartners": "Nous Socis i Col·laboradors",
        "patrocinadors.udg.title": "Servei d'Esports de la Universitat de Girona",
        "patrocinadors.udg.text": "El Servei d’Esports de la Universitat de Girona promou la pràctica esportiva al campus i, des de 2023, ofereix sessions d’introducció al futbol gaèlic i entrenaments bisetmanals. En les sessions podràs conèixer les regles bàsiques i practicar-ne les tècniques fonamentals d’una manera activa, accessible i divertida. Per cada sessió que fas sumes 4 punts per convertir amb 1 ECTS (40 punts).",
        "patrocinadors.udg.link": "Inscriu-te a l'activitat",
        "patrocinadors.mckiernans.title": "McKiernans",
        "patrocinadors.mckiernans.text": "McKiernans és un pub irlandès a Girona on trobaràs ambient gaèlic, menjar tradicional i cervesa acompanyats de música en directe. És el punt de reunió ideal per a fans del futbol gaèlic que volen veure grans partits. A més, McKiernans és el nostre patrocinador oficial de les samarretes.",
        "patrocinadors.mckiernans.link": "Instagram McKiernans",
        "patrocinadors.mckeevers.title": "McKeevers",
        "patrocinadors.mckeevers.text": "McKeevers és la botiga d'esports que dissenya i comercialitza les equipacions del Cèltic Girona. Té els drets oficials per utilitzar el logo de la GAA, fabrica les equipacions a Irlanda i les samarretes estan fetes amb materials 100% reciclats, combinant qualitat i sostenibilitat.",
        "patrocinadors.mckeevers.link": "Web McKeevers",
        "patrocinadors.joinProject.title": "Uneix-te al projecte esportiu",
        "patrocinadors.joinProject.text1": "Fes-te soci del Cèltic Girona i forma part activa del creixement del club. Com a soci o sòcia, podràs participar a l’Assemblea General Anual i contribuir directament a ajudar l’equip a cobrir les despeses relacionades amb l’activitat.",
        "patrocinadors.joinProject.text2": "Si representes una empresa o un col·lectiu i vols formar part d’aquest projecte esportiu, contacta’ns per descobrir com podem col·laborar junts. Oferim diferents opcions de col·laboració i ens podem adaptar a totes les necessitats per crear aliances que s’ajustin perfectament a la teva realitat.",
        "patrocinadors.joinProject.link": "Envia'ns un correu",
        "trivial.title": "Aprèn jugant al nostre trivial!",
        "trivial.playerPlaceholder": "Nom",
        "trivial.startButton": "Començar el joc",
        "trivial.nextButton": "Següent",
        "trivial.restartButton": "Tornar a jugar",
        "trivial.table.player": "Jugador",
        "trivial.table.score": "Punts",
        "trivial.table.time": "Temps (s)",
        "trivial.finished": "Quiz acabat!",
        "trivial.scoreTemplate": "{player} ha fet {score}/10 punts",
        "enllacos.title": "Enllaços d'Interès",
        "quiSom.rules.title": "Normes Bàsiques",
        "quiSom.rules.line1": "Cada equip juga amb 9, 11, 13 o 15 jugadors, depenent de la competició i les dimensions del camp. A Irlanda sempre son equips de 15.",
        "quiSom.rules.line2": "La pilota es pot jugar amb les mans i amb els peus, però no es pot llançar: s’ha de passar amb un cop de canell o xutar-la.",
        "quiSom.rules.line3": "No es poden fer més de 4 passes seguits amb la pilota a les mans; després cal botar-la o fer un “solo” (deixar-la caure al peu i tornar-la a agafar).",
        "quiSom.rules.line4": "No es pot agafar la pilota directament del terra amb les mans; s’ha de recollir amb el peu.",
        "quiSom.rules.line5": "S’aconsegueix 1 punt quan la pilota passa per sobre del travesser, 2 punts si hi passa des de més de 40 metres, i 3 punts si entra a la porteria per sota del travesser.",
        "quiSom.rules.line6": "El contacte físic és limitat: es pot disputar la pilota cos a cos, però no es permeten entrades dures, empentes perilloses o placatges.",
        "quiSom.rules.line7": "No hi ha fora de joc, així que els jugadors es poden moure lliurement per tot el camp.",
        "quiSom.rules.fullRules": "Regles Completes",
        "quiSom.rules.downloadText": "Pots descarregar el document oficial amb totes les regles del futbol gaèlic femení (2022) en català aquí:",
        "quiSom.values.point1": "És un esport amateur basat en la passió i el compromís. Els jugadors/es no cobren.",
        "quiSom.values.point2": "Es fomenta el joc net i el respecte entre equips i aficions.",
        "quiSom.values.point3": "Les aficions es barregen als estadis, sense rivalitats violentes.",
        "quiSom.values.point4": "Els jugadors/es no porten el nom a la samarreta, prioritzant l’equip per sobre de l’individu.",
        "quiSom.values.point5": "És un esport col·lectiu on el treball en equip és essencial.",
        "quiSom.values.point6": "Promou la inclusió i la participació de tothom.",
        "quiSom.values.point7": "Forta vinculació amb la comunitat local i les arrels culturals.",
        "botiga.productGreen": "Samarreta Verda",
        "botiga.productRed": "Samarreta Vermella",
        "botiga.productHoodie": "Dessuadora",
        "contact.title": "Contacte",
        "contact.infoTitle": "Informació de Contacte",
        "contact.locationLabel": "Ubicació",
        "contact.locationValue": "Girona, Catalunya",
        "contact.emailLabel": "Email",
        "contact.emailValue": "communications.celticgirona.europe@gaa.ie",
        "footer.copyright": "© 2027 Cèltic Girona | Gaèlic Futbol Club",
        "footer.rights": "Tots els drets reservats",
        "footer.tagline": "🍀 Passió pel futbol gaèlic a Girona ❤️",
        "a11y.skip": "Ves al contingut",
        "hero.lead": "De Girona fins a Irlanda. El primer club de futbol gaèlic de la província de Girona i el tercer de Catalunya.",
        "hero.contact": "Contacta amb nosaltres",
        "nav.soci": "Fes-te soci",
        "quiSom.card1.people": "Tenim equip femení i equip masculí, i venim de diverses comarques. Som principalment estudiants i adults amb perfils ben diferents, i entre nosaltres hi ha algun irlandès. Tant si estudies com si treballes, si fa anys que fas esport com si t’hi vols posar ara, aquí tens lloc. No cal que hagis jugat mai a futbol gaèlic: si tens curiositat per provar un esport diferent, n’aprendràs jugant.",
        "patrocinadors.geieg.title": "Grup Excursionista i Esportiu Gironí",
        "patrocinadors.geieg.text": "El GEiEG ens cedeix el seu camp de rugbi una vegada al mes perquè hi puguem entrenar. Moltes gràcies per obrir-nos les portes de casa vostra!",
        "patrocinadors.geieg.link": "Web del GEiEG",
        "patrocinadors.olot.title": "Ajuntament d’Olot",
        "patrocinadors.olot.text": "Volem agrair a l’Ajuntament d’Olot les facilitats que ens dona per utilitzar el camp de rugbi municipal. Tenir un camp on jugar ens ajuda a fer créixer el futbol gaèlic a les comarques gironines.",
        "patrocinadors.olot.link": "Web de l’Ajuntament d’Olot",
        "patrocinadors.fund.title": "Amb el suport del 2027 Global Games Development Fund",
        "patrocinadors.fund.text": "Aquest fons ajuda clubs de fora d’Irlanda a crear més oportunitats per jugar als esports gaèlics. El financen conjuntament la GAA i el Departament d’Afers Exteriors d’Irlanda. Moltes gràcies per confiar en nosaltres!",
        "patrocinadors.gaa.title": "Gaelic Athletic Association (GAA)",
        "patrocinadors.gaa.text": "És la gran organització esportiva i cultural d’Irlanda. Des del 1884 promou els esports gaèlics, com el futbol gaèlic i el hurling, a Irlanda i arreu del món.",
        "patrocinadors.gaa.link": "Web de la GAA",
        "patrocinadors.iau.title": "Irish Abroad Unit, Department of Foreign Affairs (DFA)",
        "patrocinadors.iau.text": "És la unitat del Departament d’Afers Exteriors d’Irlanda que dona suport a les comunitats irlandeses de l’estranger. Gestiona l’Emigrant Support Programme, el programa amb què el Departament contribueix a aquest fons.",
        "patrocinadors.iau.link": "Coneix l’Emigrant Support Programme",
        "quiSom.card1.goal": "Volem créixer i competir en els tornejos nacionals i internacionals de Gaelic Games Europe. Però som més que un equip: som un lloc on trobar-se, fer amistats i passar-ho bé, dins i fora del camp.",
        "quiSom.card1.visit": "Vine a conèixer-nos",
        "quiSom.ladies": "Equip femení (LGFA)",
        "quiSom.men": "Equip masculí (GAA)",
        "quiSom.cert": "Certificat de Gaelic Games Europe",
        "quiSom.cert.what": "Aquest certificat acredita que, des del 29 d’octubre de 2025, som un club afiliat a Gaelic Games Europe i a les associacions internacionals d’esports gaèlics.",
        "quiSom.cert.gge": "Gaelic Games Europe és l’organisme que governa els esports gaèlics a Europa, sense comptar el Regne Unit ni Irlanda. Aplega més de 100 clubs de més de 20 països, repartits en cinc regions. Nosaltres formem part de la regió d’Ibèria.",
        "quiSom.cert.link": "Coneix Gaelic Games Europe",
        "goal.title": "Com es puntua en el futbol gaèlic",
        "goal.one": "1 punt",
        "goal.two": "2 punts",
        "goal.three": "3 punts",
        "goal.oneNote": "per sobre del travesser",
        "goal.twoNote": "a més de 40 m",
        "video.gaelic": "Vídeo: el futbol gaèlic",
        "video.final": "Vídeo: la final femenina",
        "quiSom.rules.button": "Descarregar regles completes (PDF)",
        "premsa.all": "Tot",
        "premsa.press": "Premsa",
        "premsa.tv": "Ràdio i televisió",
        "soci.quota": "Quota especial per a socis no jugadors i simpatitzants: només 5€ per a tota la temporada.",
        "soci.form": "Per fer-te soci, fes clic a continuació i completa el formulari oficial.",
        "soci.button": "Fes-te soci aquí",
        "soci.selection": "A més, el projecte esportiu també ajuda a que els jugadors del Cèltic Girona puguin ser seleccionats per la Selecció Catalana de Futbol Gaèlic i competir cada tres anys als GAA Euro Games i als GAA World Games.",
        "training.text": "Munta una sessió de futbol gaèlic a mida: tria l’edat, la durada, el nombre de jugadors i jugadores, el nivell i el material, i el planificador et dona els exercicis amb horari i esquemes. També hi pots consultar tota la biblioteca, amb 187 exercicis.",
        "skills.title": "Aprèn les habilitats, pas a pas",
        "skills.text": "Com es fa un xut amb l’empenya? I una captura alta? Aquí tens 16 habilitats del futbol gaèlic explicades en català, amb els errors habituals i exercicis per practicar-les.",
        "skills.technique": "Tècnica amb pilota",
        "skills.base": "Habilitats de base",
        "training.button": "Obre el planificador",
        "trivial.intro": "10 preguntes a l’atzar i 20 segons per a cadascuna.",
        "trivial.ranking": "Classificació top 3",
        "contact.follow": "Segueix-nos"
    },
    en: {
        "nav.inici": "Home",
        "nav.quiSom": "About",
        "nav.premsa": "Press & TV",
        "nav.botiga": "Shop",
        "nav.patrocinadors": "Partners",
        "nav.sessions": "Prepare training",
        "nav.juguem": "Quiz",
        "nav.enllacos": "Links",
        "nav.contacte": "Contact",
        "lang.label": "Language:",
        "quiSom.title": "Hi! We are Cèltic Girona",
        "premsa.readArticle": "Read article",
        "premsa.watchVideo": "Watch video",
        "botiga.title": "Online Shop",
        "botiga.subtitle": "Access the official Celtic Girona store",
        "botiga.enter": "Enter shop",
        "patrocinadors.title": "Supporters and sponsors",
        "patrocinadors.groupCollabs": "Collaborators",
        "patrocinadors.groupSponsors": "Sponsors",
        "patrocinadors.groupNewPartners": "New Members and Collaborators",
        "patrocinadors.udg.title": "University of Girona Sports Service",
        "patrocinadors.udg.text": "The University of Girona Sports Service promotes sports practice on campus and, since 2023, offers introductory Gaelic football sessions and twice-weekly training sessions. In the sessions you can learn the basic rules and practice the fundamental techniques in an active, accessible and fun way. For each session you do you add 4 points to convert into 1 ECTS (40 points).",
        "patrocinadors.udg.link": "Sign up for the activity",
        "patrocinadors.mckiernans.title": "McKiernans",
        "patrocinadors.mckiernans.text": "McKiernans is an Irish pub in Girona where you will find a Gaelic atmosphere, traditional food and beer accompanied by live music. It is the ideal meeting point for Gaelic football fans who want to watch big matches. Also, McKiernans is our official shirt sponsor.",
        "patrocinadors.mckiernans.link": "Instagram McKiernans",
        "patrocinadors.mckeevers.title": "McKeevers",
        "patrocinadors.mckeevers.text": "McKeevers is the sports store that designs and markets the Celtic Girona kits. It has the official rights to use the GAA logo, manufactures the kits in Ireland and the shirts are made with 100% recycled materials, combining quality and sustainability.",
        "patrocinadors.mckeevers.link": "McKeevers Website",
        "patrocinadors.joinProject.title": "Join the sports project",
        "patrocinadors.joinProject.text1": "Become a member of Celtic Girona and be an active part of the club's growth. As a member, you can participate in the Annual General Assembly and contribute directly to helping the team cover activity-related expenses.",
        "patrocinadors.joinProject.text2": "If you represent a company or group and want to be part of this sports project, contact us to find out how we can collaborate together. We offer different collaboration options and can adapt to all needs to create alliances that perfectly suit your reality.",
        "patrocinadors.joinProject.link": "Send us an email",
        "trivial.title": "Learn playing our quiz",
        "trivial.playerPlaceholder": "Name",
        "trivial.startButton": "Start game",
        "trivial.nextButton": "Next",
        "trivial.restartButton": "Play again",
        "trivial.table.player": "Player",
        "trivial.table.score": "Score",
        "trivial.table.time": "Time (s)",
        "trivial.finished": "Quiz finished!",
        "trivial.scoreTemplate": "{player} scored {score}/10 points",
        "enllacos.title": "Links of Interest",
        "premsa.title": "Press, Radio and Television",
        "quiSom.rules.title": "Basic Rules",
        "quiSom.rules.line1": "Each team plays with 9, 11, 13 or 15 players, depending on the competition and field size. In Ireland teams always have 15.",
        "quiSom.rules.line2": "The ball can be played with hands and feet, but it cannot be thrown: it must be passed with a wrist strike or kicked.",
        "quiSom.rules.line3": "You cannot take more than 4 consecutive steps with the ball in your hands; then you must bounce it or do a \"solo\" (drop it at your foot and pick it up again).",
        "quiSom.rules.line4": "You cannot pick the ball up directly from the ground with your hands; you must pick it up with your foot.",
        "quiSom.rules.line5": "You score 1 point when the ball goes over the crossbar, 2 points if it goes over from more than 40 meters, and 3 points if it enters the goal under the crossbar.",
        "quiSom.rules.line6": "Physical contact is limited: the ball can be contested body-to-body, but hard tackles, dangerous pushes or blocks are not allowed.",
        "quiSom.rules.line7": "There is no offside, so players can move freely across the field.",
        "quiSom.rules.fullRules": "Full Rules",
        "quiSom.rules.downloadText": "You can download the official document with all the rules of women's Gaelic football (2022) in Catalan here:",
        "quiSom.values.point1": "It is an amateur sport based on passion and commitment. Players do not get paid.",
        "quiSom.values.point2": "Fair play and respect between teams and supporters are encouraged.",
        "quiSom.values.point3": "Fans mix in stands, without violent rivalries.",
        "quiSom.values.point4": "Players do not wear names on shirts, prioritizing the team over the individual.",
        "quiSom.values.point5": "It is a team sport where teamwork is essential.",
        "quiSom.values.point6": "It promotes inclusion and participation for everyone.",
        "quiSom.values.point7": "Strong connection with the local community and cultural roots.",
        "botiga.productGreen": "Green Jersey",
        "botiga.productRed": "Red Jersey",
        "botiga.productHoodie": "Hoodie",
        "contact.title": "Contact",
        "contact.infoTitle": "Contact Information",
        "contact.locationLabel": "Location",
        "contact.locationValue": "Girona, Catalonia",
        "contact.emailLabel": "Email",
        "contact.emailValue": "communications.celticgirona.europe@gaa.ie",
        "footer.copyright": "© 2027 Celtic Girona | Gaelic Football Club",
        "footer.rights": "All rights reserved",
        "footer.tagline": "🍀 Passion for Gaelic football in Girona ❤️",
        "quiSom.card1.title": "Celtic Girona",
        "quiSom.card1.text": "We are the first Gaelic football club in the province of Girona and the third in Catalonia. We are a young club, born in 2025, and we are keen to share a sport that few people here know yet.",
        "quiSom.card1.trainingTitle": "Trainings",
        "quiSom.card1.trainingText": "Training sessions are held every Monday from 19:00 to 20:30, in mixed sessions alternately at the University of Girona Sports Service and the Club Esportiu Pontenc facilities.",
        "quiSom.card1.callToAction": "If you want to try it, do not hesitate to contact us! ☘️♥️",
        "quiSom.card2.title": "Gaelic Football",
        "quiSom.card2.text": "Gaelic football is a team sport originating in Ireland that combines elements of soccer and rugby. It is played with a round ball that can be kicked, carried by hand and passed to teammates. Each team tries to score by kicking the ball between the rugby goalposts or over the crossbar. It is Ireland's national sport and its modern version was codified following the founding of the Gaelic Athletic Association (GAA) in 1884. This organization established clear rules and promoted the game as a symbol of Irish culture.",
        "quiSom.card2.stats": "50,000 people at the 2017 All-Ireland women's final in Dublin.",
        "quiSom.card3.title": "Community and Values",
        "quiSom.card3.text": "At Celtic Girona we believe in sport as a way to create community and connect people from different places and cultures. We promote values such as respect, teamwork and good atmosphere on and off the field. We want to be an open space where everyone feels welcome, with or without previous Gaelic football experience. Together we grow this sport in Girona and throughout Catalonia.",
        "quiSom.card3.valuesTitle": "Gaelic Football Values",
        "a11y.skip": "Skip to content",
        "hero.lead": "From Girona to Ireland. The first Gaelic football club in the province of Girona and the third in Catalonia.",
        "hero.contact": "Get in touch",
        "nav.soci": "Become a member",
        "quiSom.card1.people": "We have a women’s team and a men’s team, and we come from different parts of the province. We are mainly students and adults from all sorts of backgrounds, with the odd Irish player among us. Whether you study or work, and whether you have played sport for years or want to start now, there is a place for you here. You don’t need to have played Gaelic football before: if you are curious to try a different sport, you will learn by playing.",
        "patrocinadors.geieg.title": "Grup Excursionista i Esportiu Gironí",
        "patrocinadors.geieg.text": "GEiEG lets us use its rugby pitch once a month for our training sessions. Many thanks for opening your doors to us!",
        "patrocinadors.geieg.link": "GEiEG website",
        "patrocinadors.olot.title": "Olot City Council",
        "patrocinadors.olot.text": "We would like to thank Olot City Council for making it easy for us to use the municipal rugby pitch. Having a pitch to play on helps us grow Gaelic football across the Girona area.",
        "patrocinadors.olot.link": "Olot City Council website",
        "patrocinadors.fund.title": "Supported by the 2027 Global Games Development Fund",
        "patrocinadors.fund.text": "This fund helps clubs outside Ireland create more opportunities to play Gaelic games. It is jointly funded by the GAA and Ireland’s Department of Foreign Affairs. Many thanks for your trust in us!",
        "patrocinadors.gaa.title": "Gaelic Athletic Association (GAA)",
        "patrocinadors.gaa.text": "Ireland’s great sporting and cultural organisation. Since 1884 it has promoted Gaelic games, such as Gaelic football and hurling, in Ireland and around the world.",
        "patrocinadors.gaa.link": "GAA website",
        "patrocinadors.iau.title": "Irish Abroad Unit, Department of Foreign Affairs (DFA)",
        "patrocinadors.iau.text": "The unit of Ireland’s Department of Foreign Affairs that supports Irish communities abroad. It runs the Emigrant Support Programme, through which the Department contributes to this fund.",
        "patrocinadors.iau.link": "About the Emigrant Support Programme",
        "quiSom.card1.goal": "We want to grow and to compete in the national and international tournaments run by Gaelic Games Europe. But we are more than a team: we are a place to meet up, make friends and have a good time, on and off the pitch.",
        "quiSom.card1.visit": "Come and meet us",
        "quiSom.ladies": "Women's team (LGFA)",
        "quiSom.men": "Men's team (GAA)",
        "quiSom.cert": "Gaelic Games Europe certificate",
        "quiSom.cert.what": "This certificate confirms that, since 29 October 2025, we have been affiliated with Gaelic Games Europe and the international Gaelic games associations.",
        "quiSom.cert.gge": "Gaelic Games Europe is the governing body for Gaelic games in Europe, excluding the UK and Ireland. It brings together more than 100 clubs from over 20 countries, organised in five regions. We belong to the Iberia region.",
        "quiSom.cert.link": "About Gaelic Games Europe",
        "goal.title": "How scoring works in Gaelic football",
        "goal.one": "1 point",
        "goal.two": "2 points",
        "goal.three": "3 points",
        "goal.oneNote": "over the crossbar",
        "goal.twoNote": "from over 40 m",
        "video.gaelic": "Video: Gaelic football",
        "video.final": "Video: the women's final",
        "quiSom.rules.button": "Download the full rules (PDF)",
        "premsa.all": "All",
        "premsa.press": "Press",
        "premsa.tv": "Radio and TV",
        "soci.quota": "Special fee for non-playing members and supporters: only €5 for the whole season.",
        "soci.form": "To become a member, click below and fill in the official form.",
        "soci.button": "Become a member here",
        "soci.selection": "The project also helps Cèltic Girona players to be selected for the Catalan Gaelic football team and compete every three years in the GAA Euro Games and the GAA World Games.",
        "training.text": "Build a tailored Gaelic football session: choose the age, length, number of players, level and equipment, and the planner gives you the drills with a timetable and diagrams. You can also browse the full library of 187 drills. The planner is in Catalan.",
        "skills.title": "Learn the skills, step by step",
        "skills.text": "How do you do a punt kick? And a high catch? Here are 16 Gaelic football skills explained, with common errors and drills to practise them. The explanations are in Catalan.",
        "skills.technique": "Ball skills",
        "skills.base": "Fundamentals",
        "training.button": "Open the planner",
        "trivial.intro": "10 random questions, 20 seconds each.",
        "trivial.ranking": "Top 3 ranking",
        "contact.follow": "Follow us"
    }
};

const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ca');
const t = key => i18nData[lang()][key] || i18nData.ca[key] || '';

// El navegador pot tenir l'emmagatzematge bloquejat: la web ha de funcionar igualment.
const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* sense emmagatzematge */ } }
};

function setLanguage(newLang) {
    document.documentElement.lang = newLang === 'en' ? 'en' : 'ca';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });
    // Notícies: el text en anglès és a l'atribut data-en del mateix element
    document.querySelectorAll('[data-en]').forEach(el => {
        el.dataset.ca = el.dataset.ca || el.textContent;
        el.textContent = lang() === 'en' ? el.dataset.en : el.dataset.ca;
    });
    document.querySelectorAll('.lang-toggle').forEach(btn => {
        const active = btn.dataset.lang === lang();
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active);
    });
    store.set('celticgirona-lang', lang());
    quiz.refresh();
}

document.querySelectorAll('.lang-toggle').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

/* ---------- 2. Menú ---------- */
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('navList');

function toggleMenu(open) {
    navList.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
}
hamburger.addEventListener('click', () => toggleMenu(!navList.classList.contains('active')));
document.addEventListener('click', e => {
    if (e.target.closest('.nav-list a') || !e.target.closest('.header')) toggleMenu(false);
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navList.classList.contains('active')) {
        toggleMenu(false);
        hamburger.focus();
    }
});

// Marca al menú la secció que s'està veient
const navLinks = [...navList.querySelectorAll('a')];
const navTargets = navLinks.map(a => document.getElementById(a.dataset.section || a.hash.slice(1)));
let ticking = false;
function markSection() {
    ticking = false;
    let current = 0;
    navTargets.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= innerHeight * 0.35) current = i;
    });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = navLinks.length - 1;
    navLinks.forEach((a, i) => {
        if (i === current) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
    });
}
addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(markSection); }
}, { passive: true });
markSection();

/* ---------- 3. Vídeos de YouTube: es carreguen quan es premen ---------- */
document.querySelectorAll('.yt').forEach(btn => {
    btn.querySelector('img').addEventListener('error', e => e.target.remove());
    btn.addEventListener('click', () => {
        const frame = document.createElement('iframe');
        frame.className = 'yt';
        frame.src = `https://www.youtube.com/embed/${btn.dataset.yt}?autoplay=1`;
        frame.title = btn.querySelector('.yt-label').textContent;
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.allowFullscreen = true;
        btn.replaceWith(frame);
    });
});

/* ---------- 4. Premsa ---------- */
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => {
            b.classList.toggle('active', b === btn);
            b.setAttribute('aria-pressed', b === btn);
        });
        document.querySelectorAll('.article-card').forEach(card => {
            card.hidden = btn.dataset.filter !== 'all' && card.dataset.category !== btn.dataset.filter;
        });
    });
});

/* ---------- 5. Trivial ---------- */
const quiz = (() => {
    const $ = id => document.getElementById(id);
    const TOTAL = 10;
    const SECONDS = 20;
    let questions = [], current = 0, score = 0, player = '', startTime = 0;
    let timer = null, time = 0, chosen = null, state = 'idle', commentIndex = 0;

    const comments = {
        ca: {
            10: ['🍀 BRUTAL! Has demostrat ser un expert del futbol gaèlic!', '🏆 Perfecte! Et necessitem al Cèltic Girona!'],
            9: ['😎 Gairebé perfecte! Una mica més i ho petes!', '🎯 Excel·lent! Només has fallat una pregunta'],
            8: ['👏 Molt bé! Tens bons coneixements', '✨ Fantàstic! Podríem fitxar-te!'],
            7: ['💪 Bona puntuació! Vas per bon camí', '🌱 Vas millorant! Vols provar-ho un altre cop?'],
            6: ['🤔 No està malament, però pots fer més', '📚 Potser encara necessites aprendre algunes coses'],
            5: ['😅 La meitat no està malament!', '💭 Bé, almenys la meitat correctes!'],
            4: ['🤨 Potser el futbol gaèlic no és per a tu?', '📖 Ups! Et recomanem tornar-ho a provar'],
            3: ['😬 Hm... necessites ajuda', '🙈 Millor seria jugar que respondre preguntes'],
            2: ['😅 Dos punts? Vaja, vaja...', '😳 Crec que has de practicar més!'],
            1: ['🤔 Només un punt? No és fàcil, veritat?', '😅 Potser va millor la pràctica que la teoria!'],
            0: ['😬 Zero punts! Totalment a cegues, eh?', '🤷 Bé, almenys ho has intentat!']
        },
        en: {
            10: ['🍀 AMAZING! You are a Gaelic football expert!', '🏆 Perfect! We need you at Cèltic Girona!'],
            9: ['😎 Almost perfect! One more and you ace it!', '🎯 Excellent! You missed only one question'],
            8: ['👏 Very good! You have strong knowledge', '✨ Fantastic! We could sign you!'],
            7: ['💪 Nice score! You are on the right track', '🌱 You are improving! Want to play again?'],
            6: ['🤔 Not bad, but you can do more', '📚 Maybe you need to learn a bit more'],
            5: ['😅 Halfway there!', '💭 Good, at least half are correct!'],
            4: ['🤨 Maybe Gaelic football is not your thing?', '📖 Oops! We recommend trying again'],
            3: ['😬 Hmm... you need help', '🙈 Better to play than to answer questions'],
            2: ['😅 Two points? Well, well...', '😳 I think you should practise more!'],
            1: ['🤔 Only one point? It is not easy, right?', '😅 Practice beats theory!'],
            0: ['😬 Zero points! Totally clueless, huh?', '🤷 Well, at least you tried!']
        }
    };

    function shuffle(list) {
        for (let i = list.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [list[i], list[j]] = [list[j], list[i]];
        }
        return list;
    }

    function start() {
        player = $('player').value.trim() || (lang() === 'en' ? 'Player' : 'Jugador');
        questions = shuffle([...TRIVIAL_PREGUNTES]).slice(0, TOTAL);
        current = 0;
        score = 0;
        startTime = Date.now();
        $('start').hidden = true;
        $('game').hidden = false;
        $('restart').hidden = true;
        ask();
    }

    function ask() {
        state = 'asking';
        chosen = null;
        time = SECONDS;
        $('next').hidden = true;
        draw();
        $('question').focus({ preventScroll: true });
        clearInterval(timer);
        timer = setInterval(() => {
            time--;
            $('timer').textContent = `${time} s`;
            if (time <= 0) answer(-1);
        }, 1000);
    }

    function answer(i) {
        if (state !== 'asking') return;
        clearInterval(timer);
        state = 'answered';
        chosen = i;
        if (i === questions[current].c) score++;
        draw();
        $('next').hidden = false;
        $('next').focus({ preventScroll: true });
    }

    function finish() {
        state = 'finished';
        commentIndex = Math.floor(Math.random() * 2);
        saveScore();
        $('next').hidden = true;
        $('restart').hidden = false;
        draw();
        drawRanking();
        if (score >= 7) celebrateSuccess();
    }

    // Pinta l'estat actual. També es crida en canviar d'idioma, sense reiniciar la partida.
    function draw() {
        if (state === 'idle') return;
        const finished = state === 'finished';
        $('answers').replaceChildren();
        $('result').replaceChildren();
        $('count').textContent = finished ? '' : `${current + 1} / ${TOTAL}`;
        $('timer').textContent = finished ? '' : `${time} s`;
        $('progress').style.width = `${(finished ? 1 : (current + 1) / TOTAL) * 100}%`;

        if (finished) {
            $('question').textContent = t('trivial.finished');
            const comment = document.createElement('p');
            comment.textContent = comments[lang()][score][commentIndex];
            const points = document.createElement('p');
            points.className = 'score';
            points.textContent = t('trivial.scoreTemplate').replace('{score}', score).replace('{player}', () => player);
            $('result').append(comment, points);
            return;
        }
        const q = questions[current];
        const [title, ...options] = q[lang()];
        $('question').textContent = title;
        options.forEach((text, i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'answer';
            b.textContent = text;
            if (state === 'answered') {
                b.disabled = true;
                if (i === q.c) b.classList.add('ok');
                else if (i === chosen) b.classList.add('ko');
            }
            b.addEventListener('click', () => answer(i));
            $('answers').append(b);
        });
    }

    function readRanking() {
        try {
            const saved = JSON.parse(store.get('ranking'));
            return Array.isArray(saved) ? saved : [];
        } catch { return []; }
    }

    function saveScore() {
        const list = readRanking();
        list.push({ n: player, s: score, t: Math.round((Date.now() - startTime) / 1000) });
        list.sort((a, b) => b.s - a.s || a.t - b.t);
        store.set('ranking', JSON.stringify(list.slice(0, 10)));
    }

    function drawRanking() {
        const list = readRanking().slice(0, 3);
        $('ranking-section').hidden = list.length === 0;
        $('ranking').replaceChildren(...list.map(p => {
            const row = document.createElement('tr');
            [p.n, p.s, p.t ?? '-'].forEach(value => {
                const cell = document.createElement('td');
                cell.textContent = value;
                row.append(cell);
            });
            return row;
        }));
    }

    $('start').addEventListener('submit', e => { e.preventDefault(); start(); });
    $('next').addEventListener('click', () => {
        current++;
        if (current < questions.length) ask(); else finish();
    });
    $('restart').addEventListener('click', start);
    drawRanking();

    return { refresh: draw };
})();

/* ---------- 6. Sorpresa: escriu "celtic" ---------- */
let typed = '';
document.addEventListener('keydown', e => {
    if (e.key.length !== 1 || e.target.closest('input, textarea')) return;
    typed = (typed + e.key.toLowerCase()).slice(-6);
    if (typed === 'celtic') celebrateSuccess();
});

function celebrateSuccess() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#4a9a3a', '#d6141c', '#f6b52c', '#ffffff'];
    for (let i = 0; i < 60; i++) {
        const piece = document.createElement('i');
        piece.className = 'confetti';
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.background = colors[i % colors.length];
        piece.style.animationDuration = `${2 + Math.random()}s`;
        document.body.append(piece);
        setTimeout(() => piece.remove(), 3200);
    }
}

setLanguage(store.get('celticgirona-lang') || 'ca');
