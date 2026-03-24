export interface CountryFact {
  funFact: string;
}

export const COUNTRY_FACTS: Record<string, CountryFact> = {
  // Europe
  FR: { funFact: "La France est le pays le plus visité au monde avec plus de 90 millions de touristes par an — soit plus que sa propre population. Le mot « restaurant » vient du français « restaurer » et le premier restaurant moderne a ouvert à Paris en 1765." },
  DE: { funFact: "L'Allemagne compte plus de 1 500 types de bières différentes brassées dans plus de 1 300 brasseries. La loi de pureté de la bière allemande (Reinheitsgebot), adoptée en 1516, est l'une des plus anciennes réglementations alimentaires encore en vigueur au monde." },
  IT: { funFact: "L'Italie possède le plus grand nombre de sites classés au patrimoine mondial de l'UNESCO avec 58 sites. Fait moins connu : les Romains anciens utilisaient de l'urine comme dentifrice et pour blanchir les vêtements — l'ammoniaque faisait des merveilles." },
  ES: { funFact: "L'Espagne est le deuxième plus grand producteur mondial d'huile d'olive (44% de la production mondiale). La bataille de la Tomatina à Buñol voit 20 000 participants se lancer 150 tonnes de tomates chaque année — et dure exactement une heure chrono." },
  PT: { funFact: "Le Portugal est le plus grand producteur mondial de liège, assurant 50% de la production planétaire. C'est aussi le pays d'Europe le plus à l'ouest, et les Portugais ont été les premiers Européens à atteindre le Japon, en 1543 — apportant avec eux la tempura." },
  GB: { funFact: "La reine d'Angleterre est techniquement propriétaire de tous les cygnes sans marque en eau libre en Grande-Bretagne. Le Royaume-Uni n'a pas de constitution écrite — c'est l'un des trois pays au monde dans ce cas, avec Israël et la Nouvelle-Zélande." },
  SE: { funFact: "La Suède a inventé le carnet d'allumettes de sécurité, le roulement à billes et la clé à molette. C'est aussi le pays qui a popularisé le concept de « lagom » — ni trop, ni trop peu — une philosophie nationale qui explique leur fameux équilibre de vie." },
  NO: { funFact: "La Norvège a introduit le saumon dans les sushis japonais dans les années 1980 — les Japonais ne mangeaient pas de saumon cru avant cela. De plus, les Norvégiens sont les plus grands consommateurs de tablettes de chocolat par habitant en Europe." },
  FI: { funFact: "La Finlande compte plus de 3 millions de saunas pour une population de 5,5 millions d'habitants — il y a plus de saunas que de voitures. C'est le seul pays au monde où le sauna est une institution sociale autant que personnelle, avec des saunas dans les parlements et les ambassades." },
  GR: { funFact: "La Grèce compte plus de 6 000 îles, mais seulement 227 sont habitées. Le mot « Europe » lui-même vient du grec ancien, et c'est en Grèce qu'ont été inventés le marathon, le théâtre, la démocratie et les Jeux Olympiques — pas mal pour un seul pays." },
  PL: { funFact: "La Pologne est le premier producteur de pommes en Europe et troisième mondial. Fait surprenant : c'est un Polonais, Jan Szczepanik, qui inventa en 1901 un gilet pare-balles en acier qui sauva la vie de l'Alphonse XIII d'Espagne lors d'un attentat." },
  NL: { funFact: "Les Pays-Bas exportent plus de fleurs que tous les autres pays du monde réunis — 52% des exportations mondiales de fleurs. Amsterdam compte plus de vélos (880 000) que d'habitants (821 000) et possède plus de canaux que Venise." },
  CH: { funFact: "La Suisse compte 208 sommets de plus de 3 000 mètres et les Suisses consomment en moyenne 10,3 kg de chocolat par personne par an — le record mondial. Étonnamment, la Suisse a accordé le droit de vote aux femmes à l'échelle fédérale seulement en 1971." },
  IS: { funFact: "L'Islande est le pays avec le plus haut taux d'écrivains au monde — 1 Islandais sur 10 publiera un livre dans sa vie. C'est aussi le pays le plus pacifique au monde selon l'indice mondial de paix, et il n'y a aucun moustique sur l'île entière." },

  // Afrique
  MA: { funFact: "Le Maroc abrite la plus ancienne université encore en activité au monde : l'Université Al Quaraouiyine de Fès, fondée en 859 par une femme, Fatima al-Fihri. Le pays possède aussi les plus grandes dunes de sable d'Afrique du Nord dans le Sahara marocain." },
  EG: { funFact: "Les pyramides de Gizeh étaient à l'origine recouvertes de calcaire blanc poli qui les faisait briller comme des miroirs visibles à des kilomètres. Cléopâtre a vécu plus près dans le temps de l'atterrissage sur la Lune que de la construction des pyramides." },
  NG: { funFact: "Le Nigéria est la capitale mondiale des jumeaux : la ville d'Igbo-Ora détient le record mondial du taux de naissances gémellaires avec 45 jumeaux pour 1 000 naissances. Le pays est aussi le plus peuplé d'Afrique et abrite plus de 250 groupes ethniques." },
  ZA: { funFact: "L'Afrique du Sud est le seul pays au monde à avoir volontairement démantelé son arsenal nucléaire. C'est aussi le pays qui a réalisé la première transplantation cardiaque au monde en 1967, par le Dr Christiaan Barnard au Cap." },
  ET: { funFact: "L'Éthiopie possède son propre calendrier avec 13 mois, et se trouve actuellement environ 7 ans en retard sur le calendrier grégorien. C'est aussi le berceau du café : la légende dit qu'un berger éthiopien nommé Kaldi remarqua l'énergie de ses chèvres après avoir mangé des baies de caféier." },
  KE: { funFact: "Le Kenya est le berceau du marathon de haut niveau — les coureurs kényans ont remporté plus de 25% de tous les titres olympiques de marathon depuis 1968. La Vallée du Rift au Kenya est si profonde qu'elle sera séparée de l'Afrique dans environ 50 millions d'années." },
  GH: { funFact: "Le Ghana fut le premier pays d'Afrique subsaharienne à obtenir son indépendance, en 1957. Son nom signifie « guerrier roi » en soninké, et le pays est l'un des rares au monde à avoir changé pacifiquement de cap politique après des élections." },
  TN: { funFact: "La Tunisie possède la plus grande collection de mosaïques romaines au monde au Musée du Bardo de Tunis. C'est aussi le lieu où ont été tournés plusieurs scènes de la saga Star Wars — Tatooine est en réalité une ville tunisienne nommée Tataouine." },
  MG: { funFact: "Madagascar est séparée du continent africain depuis 88 millions d'années, ce qui a permis l'évolution de 90% d'espèces animales et végétales uniques au monde. L'île abrite 5% de la biodiversité mondiale sur seulement 0,4% des terres émergées." },

  // Amériques
  US: { funFact: "La Bibliothèque du Congrès américain est la plus grande bibliothèque du monde avec plus de 170 millions d'objets. Fait méconnu : le QWERTY du clavier a été conçu intentionnellement pour ralentir la frappe et éviter que les touches des premières machines à écrire ne se coincent." },
  CA: { funFact: "Le Canada possède la plus longue frontière non défendue au monde avec les États-Unis (8 891 km) et détient 20% des réserves mondiales d'eau douce. Fait amusant : l'inventeur du basketball, James Naismith, était canadien — il avait accroché ses paniers à Montréal avant d'aller aux États-Unis." },
  BR: { funFact: "Le Brésil est le seul pays d'Amérique du Sud où le portugais est la langue officielle, héritage de l'explorateur Pedro Álvares Cabral. La forêt amazonienne brésilienne produit 20% de l'oxygène mondial et abrite 10% de toutes les espèces vivantes connues." },
  MX: { funFact: "Mexico City compte plus de musées que Londres ou Paris — elle en possède plus de 150 ! C'est aussi la ville la plus peuplée d'Amérique du Nord, construite sur les ruines de l'ancienne capitale aztèque Tenochtitlan, qui s'élevait sur un lac." },
  AR: { funFact: "L'Argentine a eu 5 présidents différents en seulement 12 jours en décembre 2001. Le pays est aussi le berceau du tango, danse née dans les quartiers populaires de Buenos Aires à la fin du XIXe siècle, et possède les chutes d'Iguazu — l'une des sept merveilles naturelles du monde." },
  CL: { funFact: "Le Chili est le pays le plus long du monde, s'étirant sur 4 300 km du nord au sud — soit la distance Paris-New Delhi. Il possède à la fois le désert le plus aride du monde (Atacama) et l'une des zones les plus pluvieuses de la planète (Patagonie chilienne)." },
  CO: { funFact: "La Colombie est le seul pays d'Amérique du Sud avec un accès simultané aux océans Atlantique et Pacifique. C'est aussi le deuxième pays le plus biodivers au monde et le premier pour la diversité des espèces d'oiseaux — plus de 1 900 espèces recensées." },
  PE: { funFact: "Le Pérou possède plus de 90 microclimats différents, soit 84 des 114 zones de vie répertoriées sur Terre. La pomme de terre est originaire du Pérou — les Incas cultivaient plus de 3 000 variétés différentes il y a 8 000 ans avant que les conquistadors espagnols ne l'introduisent en Europe." },
  CU: { funFact: "Cuba possède l'un des taux d'alphabétisation les plus élevés au monde à 99,8%, et plus de médecins per capita que la plupart des pays développés. La Havane est la seule capitale au monde où circuler en vieille American car des années 50 est un moyen de transport officiel." },

  // Asie
  JP: { funFact: "Le Japon possède environ 5,5 millions de distributeurs automatiques, soit un pour 23 personnes — on y trouve de la soupe chaude, des cravates et même des homards vivants. C'est aussi le pays avec le plus grand nombre de personnes centenaires au monde, et les retards de train y dépassent rarement 18 secondes." },
  CN: { funFact: "La Chine partage ses frontières terrestres avec 14 pays, plus que tout autre nation. Fait stupéfiant : la Chine n'a qu'un seul fuseau horaire officiel malgré son immense territoire (qui devrait logiquement en couvrir 5), ce qui fait que le soleil se lève parfois à 10h du matin dans l'ouest du pays." },
  IN: { funFact: "L'Inde compte environ 38% de tous les végétariens dans le monde. C'est aussi le pays qui a inventé le zéro, le système décimal et les échecs. L'élection générale indienne est le plus grand exercice démocratique au monde, mobilisant plus de 900 millions d'électeurs." },
  KR: { funFact: "La Corée du Sud est le pays avec la connexion internet la plus rapide au monde et la plus haute densité de smartphones. Le pays pratique aussi le « nunchi » — l'art de lire l'atmosphère d'une pièce et de s'y adapter — considéré comme une compétence sociale fondamentale." },
  TH: { funFact: "La Thaïlande est le seul pays d'Asie du Sud-Est à ne jamais avoir été colonisé par une puissance européenne — son nom signifie d'ailleurs « pays des hommes libres ». Bangkok possède le nom officiel le plus long d'une ville au monde : 168 caractères en thaï." },
  VN: { funFact: "Le Viêt Nam est le deuxième exportateur mondial de café après le Brésil, et le premier pour le robusta. Le pays possède aussi la plus grande grotte du monde : la grotte de Son Doong, si vaste qu'elle possède son propre système météorologique et une jungle intérieure." },
  ID: { funFact: "L'Indonésie est le plus grand archipel du monde avec plus de 17 000 îles, dont seulement 6 000 sont habitées. C'est aussi le quatrième pays le plus peuplé au monde et celui qui possède la plus grande diversité de volcans actifs — 127 volcans actifs recensés." },
  SA: { funFact: "L'Arabie Saoudite est l'un des rares pays au monde sans un seul fleuve permanent — toute l'eau douce provient de nappes phréatiques fossiles ou de dessalement. Le pays possède aussi le plus grand bâtiment au monde par surface au sol : le complexe de la Mecque." },
  TR: { funFact: "Istanbul est la seule ville au monde située simultanément sur deux continents : l'Europe et l'Asie. La Turquie a été le berceau de nombreuses civilisations — Troie, les Hittites, les Byzantins — et le café a été introduit en Europe par les Ottomans lors du siège de Vienne en 1683." },
  IR: { funFact: "L'Iran est le plus grand producteur mondial de safran, assurant 90% de la production mondiale. C'est aussi l'un des plus anciens pays du monde avec une civilisation continue de 7 000 ans, et les Perses anciens ont inventé le courrier postal, les réfrigérateurs souterrains (yakhchal) et le jeu de polo." },
  PH: { funFact: "Les Philippines comptent plus de 7 000 îles et 175 langues parlées. C'est le troisième plus grand pays anglophone au monde, et les Philippins envoient plus de SMS par habitant que n'importe quelle autre nation — ils ont été surnommés « texting capital of the world »." },
  MN: { funFact: "La Mongolie est le pays le moins densément peuplé du monde avec seulement 2 personnes par km². L'Empire mongol du XIIIe siècle était le plus grand empire contigu de l'histoire, couvrant 24 millions de km² — soit 16% des terres émergées. Aujourd'hui, les chevaux y sont encore plus nombreux que les habitants." },

  // Océanie
  AU: { funFact: "L'Australie est le seul continent également pays, et abrite 10 des 15 espèces de serpents les plus venimeux du monde. Paradoxalement, c'est un pays très sûr pour les voyageurs — les kangourous y sont plus nombreux que les habitants (environ 50 millions de kangourous pour 26 millions d'Australiens)." },
  NZ: { funFact: "La Nouvelle-Zélande a été le premier pays au monde à accorder le droit de vote aux femmes en 1893. Le pays compte 9 moutons pour chaque habitant, et les Maoris, peuple indigène de Nouvelle-Zélande, ont navigué jusqu'à ces îles depuis la Polynésie il y a seulement 700 ans." },
  FJ: { funFact: "Les Fidji comptent 333 îles dont seulement 110 sont habitées, et possèdent l'une des plus grandes barrières de corail au monde. La tradition fidjienne du « kava » — une boisson cérémonielle à base de poivre kava — est si importante que même les visites officielles d'État commencent par cette cérémonie." },
  PG: { funFact: "La Papouasie-Nouvelle-Guinée est le pays avec la plus grande diversité linguistique au monde : plus de 820 langues y sont parlées, soit 12% de toutes les langues du monde sur seulement 0,5% des terres émergées. Plus de 800 groupes culturels distincts cohabitent sur ce territoire." },
};

const SLACK_TEMPLATES = [
  (country: string, temp: number, weather: string) =>
    `Bonjour @manager 👋\n\nSuite à une analyse approfondie de mes KPIs personnels, il apparaît que mon taux de burnout est en hausse de 300% 📈. La seule solution viable identifiée par mon médecin (et par moi-même lors d'une profonde séance de réflexion stratégique) est un séjour urgent en ${country}.\n\nAvec ${temp}°C et ${weather} là-bas, je considère ce déplacement comme un investissement RH critique pour la rétention de talent que je suis. Je reste bien sûr joignable par signaux de fumée 🔥\n\nMerci pour votre compréhension habituelle 🙏`,

  (country: string, temp: number, weather: string) =>
    `Salut @manager 🌍\n\nJ'ai reçu ce matin un appel de l'UNESCO m'informant que ma présence en ${country} est requise de toute urgence pour sauvegarder un patrimoine culturel immatériel. Je ne peux évidemment pas refuser une telle responsabilité mondiale 🏛️\n\nLa météo là-bas annonce ${temp}°C et ${weather} — conditions idéales pour ce type de mission diplomatique et culturelle.\n\nJe prendrai des notes détaillées pour un rapport complet à mon retour. Ou pas. 📝`,

  (country: string, temp: number, weather: string) =>
    `Bonjour @manager 🎯\n\nDans le cadre de mon développement professionnel continu, j'ai identifié que ${country} est le leader mondial dans mon domaine d'expertise. Une immersion terrain s'impose.\n\nMétéo sur place : ${temp}°C, ${weather} ☀️ — conditions optimales pour la réflexion stratégique.\n\nJe facturerai ces jours en "veille concurrentielle internationale" pour les frais de déplacement. Win-win pour tout le monde 💼\n\nBises managériales 🤝`,

  (country: string, temp: number, weather: string) =>
    `Hey @manager 🚀\n\nAlerte : mes capteurs internes détectent un niveau critique de grisaille parisienne. Selon mon algorithme personnel de bien-être, la destination ${country} (${temp}°C, ${weather}) constitue l'antidote exact 💊\n\nJ'ai calculé que 5 jours là-bas augmenteraient ma productivité de 847% à mon retour — les chiffres ne mentent jamais. J'ai un spreadsheet si tu veux 📊\n\nJ'attends ton GO avec l'impatience d'un professionnel épanoui 🌴`,
];

export function generateSlackMessage(
  countryName: string,
  temperature: number,
  weatherDescription: string
): string {
  const template = SLACK_TEMPLATES[Math.floor(Math.random() * SLACK_TEMPLATES.length)];
  return template(countryName, temperature, weatherDescription);
}
