(function(){
  var GLOSS = {
  'Hadith': "Un rapport sur ce que le Prophète a dit, fait ou tacitement approuvé. Chaque hadith se compose de deux parties : la chaîne de ceux qui l'ont transmis (isnād) et le texte lui-même (matn). Le mot ne désigne pas un livre mais une unité : un recueil en contient des milliers.",
  'Sunna': "L'ensemble de ce que le Prophète a dit, fait et approuvé, tel que le hadith le rapporte. Deuxième source du droit islamique après le Coran. À distinguer du hadith, qui en est le véhicule : la sunna est le contenu, le hadith le rapport qui le transmet.",
  'Isnād': "La chaîne des transmetteurs placée en tête de chaque hadith : untel m'a rapporté, d'après untel, d'après untel, que le Prophète a dit. Selon Ibn Sīrīn, on ne l'exigeait pas avant la première guerre civile ; après elle, on demanda : nommez-nous vos hommes.",
  'Fitna': "Épreuve, sédition, guerre civile. La première fitna (656-661) oppose les partisans de ʿAlī à ceux de Muʿāwiya après l'assassinat du calife ʿUthmān. Elle met fin au califat des Rāshidūn, ouvre la dynastie omeyyade, et laisse une communauté où chaque camp invoque le même Prophète.",
  'Tadwīn': "La mise par écrit : le moment où le hadith, transmis de bouche à oreille pendant plusieurs générations, passe au registre. La tradition en attribue l'ordre tantôt au calife ʿUmar II, tantôt au calife Hishām, et le savant al-Zuhrī dit y avoir été contraint.",
  'Samāʿ': "L'audition : mode de transmission le plus estimé du savoir. Le maître récite, l'élève écoute puis restitue, le maître corrige, et délivre au bout l'autorisation de transmettre à son tour. Ce qu'il garantit n'est pas l'exactitude de la lettre mais la responsabilité d'une chaîne d'hommes vivants.",
  'Wijāda': "Littéralement une trouvaille : un texte qu'on a trouvé écrit, sans l'avoir reçu d'une bouche. Le mode de transmission le plus faible, parce qu'un manuscrit ne répond pas quand on l'interroge. Le mot dit le soupçon que l'écrit inspirait aux savants du hadith.",
  "Principe anthropique":"Constat que l’univers paraît ajusté pour permettre la vie. Version faible : nous ne pouvons observer qu’un monde compatible avec notre existence.",
  "Rhétorique sémitique":"L’art de composer par symétries, propre à la Bible et au Coran ; et l’analyse de cette composition (Meynet, Cuypers).",
  "Désenchantement":"Le retrait du sacré et du mystère du monde sous l’effet de la rationalisation moderne (Max Weber).",
  "Individuation":"Chez Jung, le travail d’une vie : devenir soi en intégrant l’inconscient, l’ombre d’abord, pour passer du petit moi (l’ego) au Soi, centre plus vaste de la psyché.",
  "Voie négative":"Parler de Dieu en disant non ce qu’il est, mais ce qu’il n’est pas, pour ne pas le réduire à nos idées. Proche du tanzīh, l’absolue transcendance ; Maïmonide en fit une méthode.",
  "Umm al-Kitāb":"La « Mère du Livre » : pour Shahrour, la part législative et morale, le message adressé à la conduite.",
  "qalb salīm":"Le cœur : dans le Coran, non le siège de la seule émotion, mais l’organe de la compréhension, de la foi et de la décision. Il peut être sain (salīm), malade, durci ou scellé. C’est là que le savoir devient conviction.",
  "Théodicée":"La « justice de Dieu » : tout effort pour concilier l’existence du mal avec un Créateur bon et tout-puissant.",
  "al-Kitāb":"Le Livre : pour Shahrour, la totalité du révélé, dont le Coran n'est qu'une part.",
  "Ibtilāʾ":"L’épreuve : la vie comprise comme test, motif central de la lecture coranique du mal et de la souffrance.",
  "Anattā":"Le « non-soi » du bouddhisme : aucun moi permanent ne se cache derrière l’expérience ; le « je » est un flux, et s’y agripper fait souffrir. Non pas « tu n’existes pas », mais « rien de fixe ne te sous-tend ».",
  "Burhān":"La démonstration : la preuve rationnelle rigoureuse, celle du philosophe et du savant.",
  "Furqān":"Le Critère : le noyau moral commun à tous les messagers, ce qui distingue le bien du mal.",
  "Iṣṭafā":"Élire, choisir le meilleur parmi plusieurs. Que Dieu ait « élu » Adam (3:33) suppose un ensemble : on ne choisit pas l’unique, ce qui nourrit la lecture d’un humain distingué d’entre d’autres vivants.",
  "Karāma":"La dignité conférée à l'humain : « Nous avons honoré les fils d'Adam » (17, 70). Intrinsèque, non méritée, non conditionnelle.",
  "Taʾwīl":"L'interprétation : le retour au sens profond quand la lettre heurte ce que la raison démontre.",
  "Taklīf":"L’obligation, donc la responsabilité morale. Elle suppose la raison (ʿaql) et la capacité (qudra) : nul n’est tenu au-delà de ce qu’il peut (Coran 2, 286).",
  "Tawḥīd":"L'unicité : l'idée que tout le réel tient sous un seul principe, une seule source.",
  "Dhikr":"Le Rappel : pour Shahrour, la mise en forme arabe et récitable du Coran, sa face audible.",
  "Fiṭra":"La disposition originelle : la nature première inscrite en l'humain avant toute culture, racine du sens moral.",
  "Ashʿarisme":"École de théologie sunnite fondée au Xe siècle par al-Ashʿarī, qui place la raison au service d'une lecture juste du texte révélé. Théologie dominante du monde sunnite pendant environ neuf siècles.",
  "Athari":"Approche théologique qui part directement du texte révélé et de la fiṭra, affirmant le sens apparent des versets sur les attributs divins sans l'interpréter (bilā kayf). Référence d'Ibn Taymiyya puis du wahhabisme.",
  "Tanzīh":"L'absolue transcendance de Dieu : le principe selon lequel rien dans le créé ne Lui ressemble (Coran 42:11). Fondement déclaré de la méthode ashʿarite comme de la méthode athari.",

  "Kalam":"La théologie spéculative islamique, qui argumente rationnellement sur les questions de foi. L'ashʿarisme et le māturīdisme forment le « kalam sunnite classique ».",
  "Māturīdisme":"École de théologie sunnite très proche de l'ashʿarisme, fondée au Xe siècle par al-Māturīdī à Samarcande. Domine le monde turcophone et l'Asie centrale.",
  "Mawlid":"Célébration de la naissance du Prophète, pratique répandue dans les traditions ashʿarite et soufie mais contestée comme innovation par les courants athari et salafi.",
  "Salafisme":"Mouvement qui prône un retour à la pratique des « pieux ancêtres » (al-salaf al-ṣāliḥ), les premières générations musulmanes, perçue comme la forme la plus pure de l'islam. Très lié à l'atharisme sur le plan théologique, il s'en distingue par son ambition de réforme sociale et religieuse plus large.",
  "Soufi":"Relatif au soufisme, courant mystique de l'islam centré sur la purification intérieure et la proximité avec Dieu. Historiquement très lié à l'ashʿarisme et au māturīdisme dans le monde sunnite, il est l'une des cibles principales de la critique athari et salafi.",
  "Hanbalites":"Partisans du hanbalisme, l'une des quatre grandes écoles juridiques (madhhab) du sunnisme, fondée sur l'enseignement d'Ahmad ibn Hanbal (m. 855). La plus attachée historiquement à une lecture directement textuelle ; c'est d'elle qu'est issu le courant athari, puis Ibn Taymiyya et le wahhabisme.",
  "Wahhabite":"Relatif au wahhabisme, courant religieux né du pacte de 1744 entre Muḥammad ibn ʿAbd al-Wahhāb et Muḥammad ibn Saʿūd dans le Najd. Doctrine officielle de l'État saoudien, ses partisans préfèrent généralement les termes « salafi » ou « athari ».",
  "Mālikite":"Relatif au mālikisme, l'une des quatre grandes écoles juridiques (madhhab) du sunnisme, fondée sur l'enseignement de Mālik ibn Anas (m. 795). Dominante en Afrique du Nord et de l'Ouest, historiquement associée à la théologie ashʿarite.",
  "Muʿtazilites":"Partisans du muʿtazilisme, courant rationaliste de la théologie islamique classique (VIIIe-Xe siècle), qui fait de la raison le juge ultime, y compris sur la nature de Dieu. Al-Ashʿarī en fut d'abord un disciple avant de fonder, en réaction, l'ashʿarisme.",

  "Ḥudūd":"Les limites. Chez Shahrour, les bornes (un plancher, un plafond) entre lesquelles la raison humaine reste libre de légiférer.",
  "Iʿjāz":"L’« inimitabilité » du Coran. Au sens moderne et contesté, l’apologétique des « miracles scientifiques » qui prétend y trouver la science d’aujourd’hui.",
  "Iblīs":"Celui qui refuse de se prosterner par orgueil (« je suis meilleur », 7:12) et « dévie de l’ordre » (amr) de son Seigneur (18:50). Lu symboliquement : le principe du refus de l’ordre, non une puissance rivale de Dieu.",
  "Iqraʾ":"« Lis » : le premier mot révélé (96:1). Il place la connaissance à la source même de la révélation, avant tout article de foi.",
  "Qalam":"La plume. De la racine q-l-m, couper, tailler (cf. taqlīm). Dans la lecture de Shahrour, le calame renvoie à la faculté de distinguer, de séparer entre les choses, mécanisme de tout savoir.",
  "Qadar":"La mesure : la racine évoque ce qui est proportionné. Lu comme l’ordre et les lois donnés à la création, non comme un scénario écrit d’avance.",
  "Qaḍāʾ":"L’accomplissement : l’acte d’agir à l’intérieur de l’ordre (qadar). De la même racine, le qāḍī, le juge, qui yaqḍī : il tranche selon des lois établies, sans les inventer.",
  "Bāṭin":"Le caché et l’apparent : les deux régimes d’un texte, sa lettre immédiate et son sens profond.",
  "Ẓāhir":"Le caché et l’apparent : les deux régimes d’un texte, sa lettre immédiate et son sens profond.",
  "Hawā":"Le penchant, le caprice, le désir qui tire vers le bas. Le Coran avertit contre celui qui « prend son hawā pour dieu » (45:23) : c’est lui qui aveugle et finit par sceller le cœur.",
  "Ummī":"Traditionnellement « illettré », d’où l’idée d’un miracle. Mais dans le Coran les ummiyyūn s’opposent aux gens du Livre, juifs et chrétiens (3:20 ; 62:2) ; Shahrour y lit « qui n’appartient pas à la communauté du Livre », un gentil, proche de l’hébreu goy.",
  "Kasb":"L’« acquisition » : le compromis d’al-Ashʿarī où Dieu crée l’acte et l’homme se l’approprie.",
  "Nafs":"Le souffle, l'âme-soi. Le Coran en décrit trois stations : instigatrice (ammāra), qui se blâme (lawwāma), apaisée (muṭmaʾinna).",
  "Kufr":"Couvrir, recouvrir, d’où l’ingratitude. Pour Izutsu, l’incroyance est d’abord une ingratitude du cœur, le contraire de la gratitude (shukr), non une erreur de raisonnement.",
  "Qalb":"Le cœur : dans le Coran, non le siège de la seule émotion, mais l’organe de la compréhension, de la foi et de la décision. Il peut être sain (salīm), malade, durci ou scellé. C’est là que le savoir devient conviction.",
  "Āya":"Le signe. Le même mot désigne un verset du Coran et toute chose du monde : la nature se lit comme un texte.",
  "Rūḥ":"L’esprit. Dans la lecture symbolique (Shahrour), non une substance mais l’ordre divin (al-amr) et le saut vers la pensée abstraite : « l’esprit relève de l’amr de mon Seigneur » (17:85).",
  "Apatheia":"Chez les stoïciens, l'absence de passions-troubles : non l'insensibilité, mais la liberté à l'égard de ce qui nous agite sans raison.",
  "Sublimation":"Chez Freud, le déplacement de l'énergie pulsionnelle vers un but non sexuel et socialement valorisé : art, pensée, action.",
  "Archétype":"Chez Jung, un motif universel qui structure l'inconscient collectif : le héros, l'ombre, le vieux sage, la mère, et d'autres figures que l'on retrouve dans tous les mythes et tous les rêves.",
  "Inconscient collectif":"Chez Jung, la couche de l'inconscient commune à toute l'humanité, faite d'archétypes : des dispositions héritées, non du contenu, qui structurent les images et récits de toutes les cultures.",
  "Taṇhā":"Dans le bouddhisme, la soif, l'attachement qui s'accroche à ce qui change : la racine de la souffrance (dukkha) selon le deuxième des Quatre Nobles Vérités.",
  "Nirvāṇa":"Dans le bouddhisme, l'extinction de la soif (taṇhā) et donc de la souffrance qu'elle engendre : non un lieu, mais la fin d'un mécanisme.",
  "Verdrängung":"Le refoulement chez Freud : le mécanisme par lequel un contenu psychique inacceptable est repoussé hors de la conscience, sans disparaître.",
  "Contenu manifeste":"Chez Freud, le rêve tel qu'on le vit et le raconte, par opposition au contenu latent, son sens caché que le travail d'interprétation cherche à dégager.",
  "Contenu latent":"Chez Freud, le sens caché d'un rêve, derrière son contenu manifeste : ce que le travail d'interprétation cherche à dégager.",
  "Yetser ha-ra":"Dans la pensée juive, le penchant mauvais : une inclination intérieure à dominer plutôt qu'une force extérieure, proche en cela du hawā coranique.",
  "ʿIlm ladunî":"Le savoir « venu d'auprès de Dieu » : reçu directement, non par apprentissage ni raisonnement, comme celui de Khidr dans le récit coranique.",
  "Walāya":"La proximité sanctifiante avec Dieu, la sainteté dans la tradition soufie. Le walī (saint, « ami de Dieu ») en est le porteur ; Khidr en est une figure majeure.",
  "Fanāʾ":"Dans le soufisme, l'extinction du moi (nafs) dans l'union avec le divin : la dissolution de l'ego comme aboutissement du chemin spirituel.",
  "Psychē":"En grec, l'âme : principe vital et pensant, racine de « psychologie » et de « psychanalyse ».",
  "Persona":"Chez Jung, le masque social que chacun présente aux autres : non un mensonge, mais une façade nécessaire, derrière laquelle se trouvent l'ombre et le reste de la psyché.",
  "Sentiment d’infériorité":"Chez Alfred Adler, le sentiment, commun à tout enfant face aux adultes, d'être petit et dépendant ; un point de départ, pas un défaut, autour duquel s'organise une grande partie de la vie psychique.",  "Tazkiyat al-nafs":"La purification de l'âme dans la tradition islamique : un travail intérieur de discipline et d'affinement qui vise à conduire le nafs ammāra vers la paix du nafs muṭmaʾinna. Proche de l'individuation jungienne dans son mouvement, différent dans son opération : l'islam purifie là où Jung intègre.",
  "Al-dunyā":"En arabe, 'ce qui est proche' : désigne cette vie terrestre, par opposition à al-ākhira. Non pas une condamnation du monde, mais un rappel de sa place relative.",
  "Al-ākhira":"En arabe, 'ce qui vient après' : la vie future dans la cosmologie islamique. Terme souvent traduit par 'au-delà' ou 'vie éternelle'.",
  "Ijtihād":"En droit islamique, l'effort de raisonnement personnel pour déduire une règle d'une situation nouvelle à partir des sources. Opposé au taqlīd, l'imitation sans examen.",
  "Taqlīd":"Dans la tradition islamique, le fait de suivre l'opinion d'un savant ou d'une école sans en examiner les fondements. Contraire de l'ijtihād.",
  "Taqwā":"Souvent traduit par 'crainte de Dieu' ou 'piété', mais mieux rendu par 'conscience de Dieu' : un état d'attention intérieure qui guide les actes, moins une peur qu'une présence.",
  "Āyāt":"Pluriel de āya : à la fois 'verset coranique' et 'signe'. Le Coran utilise le même mot pour désigner les versets du texte et les signes dans la création.",
  "Taqdīr":"Le décret divin dans la pensée islamique : l'idée que Dieu connaît et a 'mesuré' toute chose. Au cœur du débat sur le libre arbitre.",
  "ʿAql":"La raison, l'intellect, en arabe. Dans le Coran, le verbe ʿaqala (d'où vient ʿaql) signifie 'attacher, retenir' : la raison comme ce qui retient et maîtrise.",
  "Nahḍa":"La renaissance culturelle et intellectuelle du monde arabe au XIXe et début XXe siècle : mouvement de réforme qui cherchait à concilier modernité et tradition islamique.",
  "Ruʾyā":"Le rêve prophétique ou véridique dans la tradition islamique : une des 46 parties de la prophétie selon un hadith. Distingué du ḥulm.",
  "Ḥulm":"Le rêve ordinaire dans la tradition islamique, par opposition à la ruʾyā. Peut venir du soi ou, selon la tradition, d'influences perturbatrices.",
  "Ghaḍḍ al-baṣar":"Littéralement 'baisser le regard' (Coran 24:30-31). Non pas fermer les yeux, mais abaisser une partie du regard : une posture générale de mesure et de maîtrise de ce qui entre en soi.",
  "Mīzān":"La balance, la mesure, l'équilibre : l'un des concepts centraux du Coran, qui l'associe à la justice cosmique et à la juste mesure dans les actes humains.",
  "Sharīʿa":"Littéralement 'le chemin vers la source d'eau' : la loi islamique dans son ensemble, couvrant le rituel, l'éthique, le droit. Souvent réduit à la dimension pénale dans le discours public, alors qu'elle est beaucoup plus large.",
  "Bilā kayf":"'Sans demander comment' : position théologique de certains savants musulmans face aux attributs divins anthropomorphes (Dieu 's'installe sur le Trône') : on accepte le texte sans chercher à savoir comment cela se passe.",
  "Burhān":"La preuve démonstrative, le raisonnement rigoureux. Chez Averroès, le plus haut degré de certitude, réservé aux philosophes. Opposé au khaṭāb (le discours persuasif) et au jadal (le débat dialectique).",

  "Compensation":"Chez Alfred Adler, la façon dont chacun répond à son sentiment d'infériorité : apprendre, contribuer, se rendre utile, trouver sa place dans un groupe.",
  "Énantiodromie":"Chez Jung, la loi selon laquelle ce qu'on refoule ou ignore ne disparaît pas, mais s'accumule et revient par-derrière en sens contraire, souvent avec d'autant plus de force qu'on l'a longtemps ignoré.",
    "Mundus Imaginalis":"Terme latin créé par Henry Corbin pour désigner le monde imaginal, 'Alam al-Mithāl en arabe : un espace intermédiaire entre le monde sensible et le monde purement divin, où les symboles, les archétypes et les figures des visions ont une réalité propre. Distinct de l’imaginaire : non pas ce qui n’existe pas, mais ce qui existe selon un autre mode d’être.",
  "Barzakh":"En arabe, l’isthme, la zone entre deux mers. Dans le Coran (55:19-20), il sépare deux mers sans les laisser se mélanger. Dans la cosmologie islamique et soufie, il désigne le monde intermédiaire entre le visible (shahāda) et l’invisible (ghayb), l’espace où le Monde Imaginal prend forme.",
  "Ketmān":"Concept islamique traduit par Henry Corbin par ‘discipline de l’arcane’ : la discrétion sur ce qui ne peut se transmettre que par l’expérience directe, non par le discours. Jung et Corbin l’ont pratiquée sur leur convergence.",
  "ʿAlam al-Mithāl":"Le monde des images archétypales dans la cosmologie islamique classique, traduit par Henry Corbin comme Mundus Imaginalis. L’espace intermédiaire où les esprits se corporalisent et les corps se spiritualisent.",
  "Shahāda":"Le visible, le monde sensible dans la cosmologie islamique. Aussi : l’attestation de foi (il n’y a de dieu que Dieu). Le contexte distingue les deux sens.",
  "Ghayb":"L’invisible, ce qui est caché au sens percevant dans la cosmologie islamique. S’oppose à shahāda. Le Coran s’ouvre sur les croyants qui ‘croient au ghayb’.",
  "Murāqaba":"Dans la tradition islamique, la vigilance intérieure : conscience d'être sous le regard de Dieu, et par extension, qualité de présence attentive au moment et à l'autre.",
  "Ḥuqūq al-ʿibād":"Les droits que les personnes ont sur nous dans la tradition islamique : une catégorie de devoirs envers autrui aussi importante que les devoirs envers Dieu.",
  "Je-Tu":"Chez Martin Buber, le mode de relation où l'autre est rencontré comme un sujet entier, une présence irréductible à son rôle ou à son utilité. Son contraire, le Je-Cela, est la relation où l'autre devient objet ou moyen.",
  "Je-Cela":"Chez Martin Buber, le mode de relation où l'autre est traité comme un objet, un rôle ou un moyen, par opposition au Je-Tu, la rencontre vraie. Le monde Je-Cela est nécessaire, mais problématique quand il envahit ce qui devrait être rencontre.",
  "Dhikr al-mawt":"Le rappel de la mort dans la tradition islamique : non un exercice morbide, mais une pratique de lucidité pour remettre les priorités à leur juste place.",
  "Maraṇasati":"En pali, la pleine conscience de la mort : l'une des méditations bouddhistes les plus directes, qui consiste à visualiser sans détournement du regard le fait que ce corps mourra. Non pour se déprimer, mais pour couper l'illusion d'un temps illimité.",
  "Meditatio mortis":"Dans la philosophie stoïcienne, la méditation sur la mort comme exercice de retour à l'essentiel. Sénèque y voit non un sujet d'angoisse, mais un test de ce qui vaut vraiment la peine.",
  "Iḥsān":"En arabe, la beauté, l'excellence et la bonté réunies en un seul mot. Dans un récit classique de la tradition islamique, l'ange Gabriel demande au Prophète ﷺ de définir l'excellence spirituelle. Réponse : 'Adore Dieu comme si tu Le voyais ; et si tu ne Le vois pas, sache qu'Il te voit.' Une définition non pas de la beauté, mais d'une qualité de présence : agir sous un regard complet, même quand on ne le perçoit pas.",
  "Être-pour-la-mort":"Chez Heidegger, la reconnaissance que la mort est l'horizon certain et personnel de toute existence. Non un pessimisme, mais une invitation à vivre de façon authentique, comme si la vie t'appartenait vraiment.",
  "Désir mimétique":"Chez René Girard, le mécanisme par lequel on désire non pas spontanément un objet, mais ce qu'un autre désire : le désir naît de l'imitation d'un modèle, pas d'un besoin propre.",
  "Logothérapie":"Thérapie fondée par Viktor Frankl : soin par le sens. Sa thèse : la première motivation de l'être humain est la quête de sens, non le plaisir (Freud) ni la puissance (Adler).",
  "Tafwīd":"La 'remise' ou 'délégation' : posture théologique classique qui affirme le sens des attributs divins sans en préciser la modalité. On dit que Dieu 'a une Main' sans demander 'comment'. Ce n'est pas de l'ignorance : c'est la reconnaissance que le sens ne dépend pas de la modalité pour être réel. Formulé classiquement : bilā kayf, sans demander comment.",
  "Phénoménologie":"Méthode philosophique fondée par Edmund Husserl (1859-1938), qui consiste à décrire rigoureusement les phénomènes tels qu'ils se donnent à la conscience, avant toute théorie causale. Le principe : retourner aux choses elles-mêmes.",
  "Ijmāʿ":"Le consensus des savants musulmans. Troisième source du droit islamique après le Coran et la Sunnah. Quand les juristes s'accordent sur une règle, ce consensus a valeur juridique et comble les cas que les textes n'ont pas explicitement prévus.",
  "Rijāl":"Littéralement 'les hommes' : science islamique classique d'étude des transmetteurs de hadith. Chaque narrateur est évalué sur sa fiabilité, sa mémoire, ses maîtres et ses élèves.",
  "Muḥkamāt":"Les versets 'univoques' du Coran, clairs dans leur sens, qui forment l'Umm al-Kitāb, la mère du Livre (3:7). Opposés aux mutashābihāt.",
  "Mutashābihāt":"Les versets 'équivoques' du Coran dont le sens résiste à une lecture définitive (3:7). Seul Dieu en connaît la vraie interprétation. La bonne posture face à eux est l'humilité : nous y croyons, tout vient de notre Seigneur.",
  "Tafsīr":"L'exégèse coranique : le commentaire et l'interprétation du texte coranique. Discipline immense de la pensée islamique sur quatorze siècles. Diffère du taʾwīl, qui désigne une interprétation plus profonde.",
  "Nāsikh":"L'abrogeant : verset ou hadith qui annule une règle antérieure. Avec le mansūkh (l'abrogé), il permet de réconcilier des textes apparemment contradictoires en les situant chronologiquement.",
  "Mansūkh":"L'abrogé : règle annulée par un texte postérieur (nāsikh). L'étendue de l'abrogation et ses critères sont parmi les questions les plus débattues de la méthodologie islamique.",
  "Al-ʿAwl":"Littéralement 'l'augmentation' : mécanisme juridique qui réduit proportionnellement les parts d'héritage quand leur somme dépasse l'unité. Les Compagnons ont divergé : Omar l'acceptait, Ibn Abbas proposait une autre répartition.",
  "Raziyyat al-Khamīs":"La 'Calamité du Jeudi' : épisode rapporté dans Sahih Bukhari (4168-4169) et Sahih Muslim (1637). Le Prophète agonisant demanda de quoi écrire un testament. Omar dit : 'le Livre de Dieu nous suffit.' Ibn Abbas dira : 'La plus grande calamité fut que cette dispute empêcha le Prophète d'écrire.'",
  "Possession":"Chez Jung, l'état dans lequel une énergie psychique a pris le pouvoir sur le moi sans que celui-ci s'en aperçoive : il croit librement vouloir ce à quoi il est en réalité assujetti. Ce que les Anciens nommaient être possédé par un dieu.",
  "Naẓar":"L'examen raisonné : le fait de tourner et retourner une question par la raison plutôt que de recevoir une réponse toute faite. Sur ce geste, les théologiens musulmans ont bâti des siècles de débats sur Dieu, la justice et la liberté humaine.",
  "Kalām":"Littéralement 'la parole' ou 'la discussion' : la théologie rationnelle de l'islam, l'art de défendre et d'examiner la foi par l'argument, née des tout premiers débats sur le statut du croyant fautif et sur le destin.",
  "Miḥna":"'L'épreuve' : l'inquisition lancée en 833 par le calife al-Maʾmūn pour imposer la doctrine du Coran créé, qui coûta l'emprisonnement et la flagellation au théologien Ibn Ḥanbal. Renversée vers 848.",
  "Dukkha":"Dans le bouddhisme, la souffrance inhérente à l'existence, constatée dans la première des quatre nobles vérités. La question qu'elle appelle n'est pas 'pourquoi la souffrance existe-t-elle', mais 'comment s'en libérer'.",
  "Tawakkul":"L'abandon confiant en Dieu, une fois qu'on a fait sa part. Non une passivité : la tradition précise qu'on attache d'abord son chameau, puis on s'en remet à Dieu pour le reste. Un des piliers de la vie spirituelle en islam.",
  "Isrāf":"De la racine s-r-f, dépasser une limite qu'on connaissait, gaspiller ce qui avait sa juste mesure. Pas l'excès comme démesure spectaculaire, mais le franchissement conscient d'un seuil. Le Coran en fait une catégorie de personnes, les musrifūn, non un simple défaut de manières (« Il n'aime pas les musrifūn », 7:31).",
  "Taqwā":"De la racine w-q-y, se protéger, se prémunir : l'image d'une marche prudente, attentive à ne heurter ni offenser. Plus qu'une émotion pieuse, une vigilance du cœur qui veille sur l'intention. « Ni leur chair ni leur sang ne parviennent à Dieu, mais votre taqwā », dit le Coran du sacrifice (22:37).",
  "Mubāhāt":"De la racine b-h-w, l'éclat, la splendeur qu'on donne à voir : non toute rivalité, mais celle qui se joue devant le regard des autres, la course à l'apparence dont on se vante.",
  "Nusub":"De la racine n-ṣ-b, dresser, planter debout, ériger : les pierres que les Arabes préislamiques dressaient eux-mêmes pour les vénérer. Le Coran vise cet acte précis, non une idée générale d'idole, en interdisant de manger ce qui y est immolé (5:3).",
  "Qāṣir":"De la racine q-ṣ-r, rester en deçà, ne pas atteindre. Le jāhil qāṣir est l'ignorant qui n'a pas pu savoir : l'accès lui manquait. Son ignorance ne lui appartient pas, et elle l'excuse.",
  "Muqaṣṣir":"De la même racine q-ṣ-r que qāṣir, mais par la forme du taqṣīr, la négligence, le manquement. Le jāhil muqaṣṣir est l'ignorant qui avait tout pour apprendre et n'a pas cherché. Il reste en deçà non parce qu'il ne pouvait pas, mais parce qu'il n'a pas voulu. Son ignorance ne le couvre pas, parce qu'elle est son œuvre. Le couple de termes est surtout formalisé dans la tradition imamite ; le principe est commun aux écoles.",
  "utilitarisme":"Doctrine morale selon laquelle un acte se juge uniquement à ses conséquences, et plus précisément à la quantité de souffrance qu'il produit ou évite. Ni l'intention de celui qui agit, ni sa présence, ni la nature du geste n'entrent en ligne de compte : seul importe ce que la victime éprouve. Peter Singer en est le représentant contemporain le plus connu en matière animale.",
  "aveuglement volontaire":"Doctrine du droit pénal américain (willful blindness) : celui qui tient un fait pour hautement probable et prend des mesures délibérées pour éviter de le vérifier est traité comme s'il savait. L'instruction donnée aux jurés porte le nom d'instruction de l'autruche.",
  "banalité du mal":"Expression forgée par Hannah Arendt au procès d'Eichmann en 1961. Le mal à grande échelle n'exige pas des monstres : il lui suffit d'hommes ordinaires qui accomplissent leur tâche sans regarder ce que leur tâche produit.",
  "Ḥadd":"La limite, la borne : au pluriel ḥudūd. Chez Shahrour, la frontière (plancher ou plafond) que la Loi trace, laissant à la raison humaine l'espace entre les deux.",
  "Qaṭaʿa":"Couper, trancher. Verbe du verset sur le vol (5:38). Shahrour s'appuie sur ses emplois non physiques en arabe (couper la route, couper les moyens) pour lire l'amputation comme un plafond, non un point fixe.",
  "Ḥasan":"Dans la science du hadith, le degré d'authentification juste en dessous de ṣaḥīḥ (authentique) : une chaîne de transmission solide mais avec un maillon légèrement moins rigoureux.",
  "ʿAfw":"Ce qui est laissé, ni prescrit ni interdit par le texte : catégorie classique du droit islamique, l'espace du silence volontaire de la Loi.",
  "Muʿāmalāt":"Les affaires du monde : transactions, contrats, relations sociales. Catégorie du droit islamique où le principe premier est la permission (ibāḥa), par opposition au culte (ʿibādāt).",
  "Maqāṣid":"Les finalités de la Loi islamique (préserver la religion, la vie, la raison, la descendance, les biens) : la règle particulière s'y comprend à la lumière de sa visée, non isolément. Théorisées par al-Shāṭibī.",
  "Farāʾiḍ":"Les parts, les portions obligatoires : au singulier farīḍa. Désigne en particulier les parts d'héritage fixées par le Coran (4:11-12).",
  "Muḥkam":"Le verset 'univoque', clair et net dans son sens, par opposition au mutashābih, le verset équivoque dont le sens résiste à une lecture définitive (3:7).",
  "Masākīn":"Les nécessiteux : au singulier miskīn. Catégorie distincte des fuqarāʾ (les pauvres), les deux étant nommés côte à côte parmi les ayants droit de l'aumône (9:60) ; les écoles divergent sur lequel des deux est le plus démuni.",
  "Fuqarāʾ":"Les pauvres : au singulier faqīr. Catégorie distincte des masākīn (les nécessiteux), nommée à côté d'elle parmi les ayants droit de l'aumône (9:60).",
  "Al-Rasūl":"Le Messager : titre employé par le Coran chaque fois qu'il commande l'obéissance, désignant le porteur du Message plutôt que l'homme. Distingué d'al-nabī, le Prophète.",
  "Al-Nabī":"Le Prophète : titre employé par le Coran quand il s'adresse à l'homme Muhammad dans sa vie et ses choix, jusqu'à le corriger (66:1). Distingué d'al-rasūl, le Messager.",
  "Shūrā":"La consultation : principe coranique (42:38, 3:159) qui oblige à consulter sans fixer aucune forme, ni le nombre des consultés, ni le mode de désignation, ni la procédure de décision.",
};

  // Termes tries du plus long au plus court, pour qu'un terme court (ex. Ḥadd)
  // ne soit jamais essaye avant un terme plus long qui le contient (ex. Ḥudūd,
  // ḥudūd Allāh). Le tri est fait ici, activement : ne pas compter sur l'ordre
  // d'insertion dans GLOSS, qui n'est pas garanti a chaque edition du fichier.
  var terms = Object.keys(GLOSS).sort(function(a,b){ return b.length - a.length; });

  // Echappe les caracteres speciaux regex
  function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}

  // Construit une regex par terme : limites de "mot" tolerantes aux diacritiques arabes
  // (on utilise des frontieres non-lettres/chiffres plutot que \b, qui ne gere pas bien les diacritiques)
  var BOUND = "(^|[^\\p{L}\\p{N}\\u02bf\\u02bb\\u0304\\u0331])";
  var BOUND_END = "(?=[^\\p{L}\\p{N}\\u02bf\\u02bb\\u0304\\u0331]|$)";

  // Termes dont la casse est significative : "Soi" (Jung) ne doit pas matcher
  // "soi" en minuscule (sens ordinaire, tres frequent en francais).
  var CASE_SENSITIVE = {};

  // Dictionnaire local optionnel : certaines pages definissent
  // window.MAJMA_GLOSS_LOCAL = {...} avant de charger gloss.js, pour des mots
  // ordinaires qui n'ont un sens technique que sur CETTE page (ex. "Ombre",
  // "Soi" au sens jungien). Ne pollue jamais les autres pages du site.
  if(window.MAJMA_GLOSS_LOCAL){
    for(var lk in window.MAJMA_GLOSS_LOCAL){ GLOSS[lk] = window.MAJMA_GLOSS_LOCAL[lk]; }
  }
  if(window.MAJMA_GLOSS_LOCAL_CASE_SENSITIVE){
    for(var lc in window.MAJMA_GLOSS_LOCAL_CASE_SENSITIVE){ CASE_SENSITIVE[lc] = true; }
  }
  // Reconstruire terms maintenant que GLOSS peut avoir ete etendu localement,
  // en conservant le meme tri par longueur decroissante.
  terms = Object.keys(GLOSS).sort(function(a,b){ return b.length - a.length; });

  function processTextNode(node, used){
    var text = node.nodeValue;
    if(!text || !text.trim()) return;
    for(var i=0;i<terms.length;i++){
      var term=terms[i];
      if(used[term]) continue;
      var re;
      try{
        var flags = CASE_SENSITIVE[term] ? "u" : "ui";
        re=new RegExp(BOUND+"("+esc(term)+")"+BOUND_END,flags);
      }catch(e){ continue; }
      var m=re.exec(text);
      if(!m) continue;
      var idx=m.index+m[1].length;
      var before=text.slice(0,idx);
      var match=m[2];
      var after=text.slice(idx+match.length);

      var span=document.createElement("span");
      span.className="gt";
      span.tabIndex=0;
      span.setAttribute("data-def",GLOSS[term]);
      span.setAttribute("data-term",term);
      span.textContent=match;

      var frag=document.createDocumentFragment();
      if(before) frag.appendChild(document.createTextNode(before));
      frag.appendChild(span);
      if(after) frag.appendChild(document.createTextNode(after));

      node.parentNode.replaceChild(frag,node);
      used[term]=true;
      // continuer le scan sur le texte "after" pour d'autres termes
      // (on relance via le frag deja insere : le noeud texte "after" est dans le DOM)
      var afterNode=frag.lastChild===span?null:frag.lastChild;
      if(afterNode && afterNode.nodeType===3) processTextNode(afterNode, used);
      return;
    }
  }

  function walk(root, used){
    var nodes=[];
    (function collect(n){
      for(var c=n.firstChild;c;c=c.nextSibling){
        if(c.nodeType===3) nodes.push(c);
        else if(c.nodeType===1 && c.tagName!=="A" && c.tagName!=="SPAN" && c.tagName!=="SCRIPT" && c.tagName!=="STYLE") collect(c);
      }
    })(root);
    for(var i=0;i<nodes.length;i++) processTextNode(nodes[i], used);
  }

  // Glossaire anglais (utilisé par les pages /en/)
  var GLOSS_EN = {
    "Athari":"A theological approach that starts directly from the revealed text and from the fi\u1e6dra, affirming the apparent meaning of the verses on the divine attributes without interpreting them (bil\u0101 kayf). The reference of Ibn Taymiyya and then of Wahhabism.",
    "Bil\u0101 kayf":"'Without asking how': a theological position of certain Muslim scholars faced with anthropomorphic divine attributes (God 'settles on the Throne'): one accepts the text without seeking to know how it happens.",
    "Compensation":"In Alfred Adler, the way each person responds to their feeling of inferiority: learning, contributing, making oneself useful, finding one's place in a group.",
    "Fitna":"Trial, sedition, civil war. The first fitna (656-661) sets the partisans of \u02bfAl\u012b against those of Mu\u02bf\u0101wiya after the assassination of the caliph \u02bfUthm\u0101n. It ends the caliphate of the R\u0101shid\u016bn, opens the Umayyad dynasty, and leaves a community where each camp invokes the same Prophet.",
    "Hadith":"A report of what the Prophet said, did, or tacitly approved. Each hadith has two parts: the chain of those who transmitted it (isn\u0101d) and the text itself (matn). The word names not a book but a unit: a collection holds thousands.",
    "Isn\u0101d":"The chain of transmitters placed at the head of each hadith: so-and-so reported to me, from so-and-so, from so-and-so, that the Prophet said. According to Ibn S\u012br\u012bn, it was not required before the first civil war; after it, people asked: name us your men.",
    "Isr\u0101f":"From the root s-r-f, to cross a limit one knew, to waste what had its just measure. Not excess as spectacular extravagance, but the conscious crossing of a threshold. The Quran makes of it a category of persons, the musrif\u016bn, not a mere lapse of manners ('He does not love the musrif\u016bn', 7:31).",
    "I\u02bfj\u0101z":"The 'inimitability' of the Quran. In the modern and contested sense, the apologetics of 'scientific miracles' that claims to find today's science in it.",
    "Kalam":"Islamic speculative theology, which argues rationally about questions of faith. Ash\u02bfarism and M\u0101tur\u012bdism form 'classical Sunni kalam'.",
    "Kasb":"'Acquisition': al-Ash\u02bfar\u012b's compromise in which God creates the act and man appropriates it.",
    "Mawlid":"The celebration of the Prophet's birth, a practice widespread in the Ash\u02bfar\u012b and Sufi traditions but contested as an innovation by the Athari and Salafi currents.",
    "Mub\u0101h\u0101t":"From the root b-h-w, the glow, the splendor one puts on display: not every rivalry, but the one played out before the gaze of others, the race for appearance that one boasts of.",
    "Mu\u02bftazilites":"Partisans of Mu\u02bftazilism, the rationalist current of classical Islamic theology (8th to 10th century), which makes reason the ultimate judge, even on the nature of God. Al-Ash\u02bfar\u012b was first a disciple of it before founding, in reaction, Ash\u02bfarism.",
    "Persona":"In Jung, the social mask each person presents to others: not a lie, but a necessary facade, behind which lie the shadow and the rest of the psyche.",
    "Possession":"In Jung, the state in which a psychic energy has taken power over the ego without the ego noticing: it believes it freely wills what it is in reality subjected to. What the ancients called being possessed by a god.",
    "Qa\u1e0d\u0101\u02be":"The accomplishment: the act of acting within the order (qadar). From the same root, the q\u0101\u1e0d\u012b, the judge, who yaq\u1e0d\u012b: he rules according to established laws, without inventing them.",
    "Rij\u0101l":"Literally 'the men': the classical Islamic science of studying the transmitters of hadith. Each narrator is assessed on his reliability, his memory, his masters and his students.",
    "Ru\u02bey\u0101":"The prophetic or truthful dream in the Islamic tradition: one of the 46 parts of prophecy according to a hadith. Distinguished from the \u1e25ulm.",
    "Sam\u0101\u02bf":"Hearing: the most esteemed mode of transmitting knowledge. The master recites, the student listens then renders back, the master corrects, and in the end grants the authorization to transmit in turn. What it guarantees is not the exactness of the letter but the responsibility of a chain of living men.",
    "Sublimation":"In Freud, the displacement of drive energy toward a non-sexual, socially valued aim: art, thought, action.",
    "Sunna":"The whole of what the Prophet said, did, and approved, as the hadith reports it. The second source of Islamic law after the Quran. To be distinguished from the hadith, which is its vehicle: the sunna is the content, the hadith the report that transmits it.",
    "Tadw\u012bn":"The setting down in writing: the moment when the hadith, transmitted by word of mouth for several generations, passes into the register. Tradition attributes the order sometimes to the caliph \u02bfUmar II, sometimes to the caliph Hish\u0101m, and the scholar al-Zuhr\u012b says he was compelled to it.",
    "Takl\u012bf":"Obligation, hence moral responsibility. It presupposes reason (\u02bfaql) and capacity (qudra): no one is bound beyond what they can do (Quran 2:286).",
    "Tanz\u012bh":"The absolute transcendence of God: the principle that nothing in the created resembles Him (Quran 42:11). The declared foundation of the Ash\u02bfar\u012b method as of the Athari method.",
    "Taqd\u012br":"The divine decree in Islamic thought: the idea that God knows and has 'measured' all things. At the heart of the debate on free will.",
    "Tawakkul":"Trusting reliance on God, once one has done one's part. Not a passivity: the tradition specifies that one first ties one's camel, then leaves the rest to God. One of the pillars of the spiritual life in Islam.",
    "Ta\u02bew\u012bl":"Interpretation: the return to the deep meaning when the letter collides with what reason demonstrates.",
    "Wij\u0101da":"Literally a find: a text one has found written, without having received it from a mouth. The weakest mode of transmission, because a manuscript does not answer when questioned. The word says the suspicion that the written inspired in the scholars of hadith.",
    "\u0100ya":"The sign. The same word names a verse of the Quran and any thing in the world: nature is read like a text.",
    "\u0100y\u0101t":"Plural of \u0101ya: both 'Quranic verse' and 'sign'. The Quran uses the same word for the verses of the text and the signs in creation.",
    "\u02bfAql":"Reason, the intellect, in Arabic. In the Quran, the verb \u02bfaqala (from which \u02bfaql comes) means 'to tie, to hold back': reason as what holds back and masters.",
    "\u1e24add":"The limit, the boundary: in the plural \u1e25ud\u016bd. In Shahrour, the border (floor or ceiling) that the Law traces, leaving to human reason the space between the two.",
    "\u1e24asan":"In the science of hadith, the degree of authentication just below \u1e63a\u1e25\u012b\u1e25 (sound): a solid chain of transmission but with one link slightly less rigorous.",
    "\u1e24ud\u016bd":"The limits. In Shahrour, the bounds (a floor, a ceiling) between which human reason remains free to legislate.",
    "\u1e24ulm":"The ordinary dream in the Islamic tradition, as opposed to the ru\u02bey\u0101. It can come from the self or, according to tradition, from disturbing influences.",
    "Inconscient":"The part of the psyche beyond conscious awareness — not absence of thought, but a vast submerged layer of drives, memories, and autonomous figures.",
    "Moi":"The ego: the everyday conscious \"I\" that decides and plans. Useful, but prone to mistaking itself for the whole person.",
    "Individuation":"Jung's term for the lifelong process by which the ego gradually reconciles with the Self — becoming more whole rather than more perfect.",
    "Arch\u00e9type":"Universal patterns or figures that recur across cultures — the wise man, the hero, the shadow, the guide. Molds each culture fills differently.",
    "Nafs":"In the Quran, the nafs is the self or soul — not a fixed entity but a site of struggle, from the \"commanding nafs\" (toward wrong) to the \"reassured nafs.\"",
    "\u1e92\u0101hir":"The apparent, literal surface of a text. Opposed to b\u0101\u1e6din.",
    "B\u0101\u1e6din":"The hidden inner meaning of a text. The dimension the ta\u02bfw\u012bl seeks to uncover.",
    "Ta\u02bfw\u012bl":"Spiritual or symbolic interpretation that leads a text back to its inner meaning. Not arbitrary — it follows rules.",
    "Fi\u1e6dra":"The primordial nature inscribed in every human at creation — an original orientation toward the good, prior to any religion.",
    "Haw\u0101":"In the Quran, the inner pull or caprice that acts before thought. The desire that, unchecked, takes the place of god.",
    "Qadar":"Divine decree or predestination in Islamic theology. Does not negate human freedom — the debate over how the two relate is central to Islamic thought.",
    "Barzakh":"The isthmus — an intermediate state neither one thing nor another. In the Quran, the barrier between two seas; by extension, the imaginal world.",
    "\u02bfIlm ladun\u00ee":"The knowledge received directly from God — not learned or reasoned. The knowledge Khidr holds in the Quranic narrative.",
    "Wal\u0101ya":"Sanctifying proximity to God in Sufi tradition — the sainthood of the wal\u012b (friend of God), whose knowledge comes directly from the divine.",
    "Monde imaginal":"Henry Corbin's term for the intermediate world between the physical and the intelligible — where archetypes are real, where visions occur.",
    "Synchronicit\u00e9":"Jung's concept of meaningful coincidence: two events linked not by cause but by shared meaning.",
    "Qalb":"The heart in the Quran — not the seat of emotion but the organ of understanding, faith, and decision.",
    "R\u016b\u1e25":"The spirit or breath — in the Quran, what God breathed into Adam. The divine spark in the human.",
    "D\u00e9senchantement":"Max Weber's term for the withdrawal of the sacred from the modern world through rationalization.",
    "Principe anthropique":"The observation that the universe appears fine-tuned to permit life.",
    "Rh\u00e9torique s\u00e9mitique":"The art of composition by symmetries and concentric structures, characteristic of the Bible and the Quran.",
    "Al-Nabī":"The Prophet: the title the Quran uses when it addresses the man Muhammad in his life and his choices, even to correct him (66:1). Distinguished from al-rasūl, the Messenger.",
    "Al-Rasūl":"The Messenger: the title the Quran uses whenever it commands obedience, naming the bearer of the Message rather than the man. Distinguished from al-nabī, the Prophet.",
    "Al-dunyā":"In Arabic, 'what is near': this earthly life, as opposed to al-ākhira. Not a condemnation of the world, but a reminder of its relative place.",
    "Al-ākhira":"In Arabic, 'what comes after': the life to come in Islamic cosmology. Often translated as 'the hereafter' or 'eternal life'.",
    "Al-ʿAwl":"Literally 'the increase': a legal mechanism that proportionally reduces the shares of an inheritance when their sum exceeds unity. The Companions diverged: Omar accepted it, Ibn Abbas proposed another distribution.",
    "Anattā":"The 'non-self' of Buddhism: no permanent self hides behind experience; the 'I' is a flux, and clinging to it causes suffering. Not 'you do not exist', but 'nothing fixed underlies you'.",
    "Apatheia":"In the Stoics, the absence of troubling passions: not insensitivity, but freedom from what stirs us without reason.",
    "Burhān":"Demonstrative proof, rigorous reasoning. In Averroes, the highest degree of certainty, reserved for the philosophers. Opposed to khaṭāb (persuasive discourse) and jadal (dialectical debate).",
    "Dhikr":"The Reminder: for Shahrour, the Arabic, recitable shaping of the Quran, its audible face.",
    "Dhikr al-mawt":"The remembrance of death in the Islamic tradition: not a morbid exercise, but a practice of lucidity that puts priorities back in their right place.",
    "Dukkha":"In Buddhism, the suffering inherent in existence, stated in the first of the Four Noble Truths. The question it raises is not 'why does suffering exist', but 'how to be freed from it'.",
    "Fanāʾ":"In Sufism, the extinction of the self (nafs) in union with the divine: the dissolution of the ego as the culmination of the spiritual path.",
    "Furqān":"The Criterion: the moral core common to all the messengers, what distinguishes good from evil.",
    "Ghayb":"The unseen, what is hidden from the perceiving senses in Islamic cosmology. Opposed to shahāda. The Quran opens with the believers who 'believe in the ghayb'.",
    "Ghaḍḍ al-baṣar":"Literally 'lowering the gaze' (Quran 24:30-31). Not closing the eyes, but lowering a part of the gaze: a general posture of measure and of mastery over what enters the self.",
    "Iblīs":"The one who refuses to prostrate out of pride ('I am better', 7:12) and 'deviates from the order' (amr) of his Lord (18:50). Read symbolically: the principle of the refusal of order, not a power rivaling God.",
    "Ibtilāʾ":"The trial: life understood as a test, a central motif of the Quranic reading of evil and suffering.",
    "Ijtihād":"In Islamic law, the effort of personal reasoning to derive a rule for a new situation from the sources. Opposed to taqlīd, imitation without examination.",
    "Iqraʾ":"'Read': the first word revealed (96:1). It places knowledge at the very source of revelation, before any article of faith.",
    "Iḥsān":"In Arabic, beauty, excellence and goodness joined in a single word. In a classic account of the Islamic tradition, the angel Gabriel asks the Prophet ﷺ to define spiritual excellence. The answer: 'Worship God as if you saw Him; and if you do not see Him, know that He sees you.' A definition not of beauty, but of a quality of presence: to act under a complete gaze, even when one does not perceive it.",
    "Iṣṭafā":"To elect, to choose the best among several. That God 'elected' Adam (3:33) implies a set: one does not choose the only one, which feeds the reading of a human singled out from among other living beings.",
    "Kalām":"Literally 'the word' or 'the discussion': the rational theology of Islam, the art of defending and examining the faith by argument, born of the very first debates on the status of the sinning believer and on destiny.",
    "Karāma":"The dignity conferred on the human: 'We have honored the children of Adam' (17:70). Intrinsic, unmerited, unconditional.",
    "Ketmān":"An Islamic concept rendered by Henry Corbin as 'the discipline of the arcane': discretion about what can be transmitted only through direct experience, not through discourse. Jung and Corbin practiced it regarding their convergence.",
    "Kufr":"To cover, to conceal, hence ingratitude. For Izutsu, unbelief is first an ingratitude of the heart, the opposite of gratitude (shukr), not an error of reasoning.",
    "Maqāṣid":"The aims of Islamic Law (to preserve religion, life, reason, lineage, property): the particular rule is understood in the light of its purpose, not in isolation. Theorized by al-Shāṭibī.",
    "Maraṇasati":"In Pali, the full awareness of death: one of the most direct Buddhist meditations, which consists in visualizing, without looking away, the fact that this body will die. Not to grow depressed, but to cut the illusion of unlimited time.",
    "Masākīn":"The needy: in the singular miskīn. A category distinct from the fuqarāʾ (the poor), the two named side by side among those entitled to alms (9:60); the schools differ on which of the two is the more destitute.",
    "Meditatio mortis":"In Stoic philosophy, meditation on death as an exercise of return to the essential. Seneca sees in it not a subject of anguish, but a test of what is truly worth the trouble.",
    "Miḥna":"'The trial': the inquisition launched in 833 by the caliph al-Maʾmūn to impose the doctrine of the created Quran, which cost the theologian Ibn Ḥanbal imprisonment and flogging. Overturned around 848.",
    "Mundus Imaginalis":"A Latin term coined by Henry Corbin to name the imaginal world, ʿĀlam al-Mithāl in Arabic: an intermediate space between the sensory world and the purely divine world, where symbols, archetypes and the figures of visions have a reality of their own. Distinct from the imaginary: not what does not exist, but what exists according to another mode of being.",
    "Muqaṣṣir":"From the same root q-ṣ-r as qāṣir, but through the form of taqṣīr, negligence, failing. The jāhil muqaṣṣir is the ignorant who had everything needed to learn and did not seek. He falls short not because he could not, but because he would not. His ignorance does not cover him, because it is his own doing. The pair of terms is chiefly formalized in the Imami tradition; the principle is common to the schools.",
    "Murāqaba":"In the Islamic tradition, inner vigilance: the awareness of being under God's gaze, and by extension, a quality of attentive presence to the moment and to the other.",
    "Mutashābihāt":"The 'ambiguous' verses of the Quran whose meaning resists any definitive reading (3:7). God alone knows their true interpretation. The right posture before them is humility: we believe in them, all comes from our Lord.",
    "Muʿāmalāt":"The affairs of the world: transactions, contracts, social relations. A category of Islamic law where the first principle is permission (ibāḥa), as opposed to worship (ʿibādāt).",
    "Muḥkam":"The 'univocal' verse, clear and plain in its meaning, as opposed to the mutashābih, the ambiguous verse whose meaning resists a definitive reading (3:7).",
    "Muḥkamāt":"The 'univocal' verses of the Quran, clear in their meaning, which form the Umm al-Kitāb, the mother of the Book (3:7). Opposed to the mutashābihāt.",
    "Mīzān":"The balance, the measure, the equilibrium: one of the central concepts of the Quran, which links it to cosmic justice and to right measure in human acts.",
    "Nahḍa":"The cultural and intellectual renaissance of the Arab world in the 19th and early 20th century: a reform movement that sought to reconcile modernity with the Islamic tradition.",
    "Naẓar":"Reasoned examination: the act of turning a question over by reason rather than receiving a ready-made answer. On this gesture Muslim theologians built centuries of debate on God, justice and human freedom.",
    "Nirvāṇa":"In Buddhism, the extinction of thirst (taṇhā) and therefore of the suffering it engenders: not a place, but the end of a mechanism.",
    "Psychē":"In Greek, the soul: the living and thinking principle, root of 'psychology' and 'psychoanalysis'.",
    "Qalam":"The pen. From the root q-l-m, to cut, to trim (cf. taqlīm). In Shahrour's reading, the pen points to the faculty of distinguishing, of separating between things, the mechanism of all knowledge.",
    "Qaṭaʿa":"To cut, to sever. The verb of the verse on theft (5:38). Shahrour leans on its non-physical uses in Arabic (to cut off a road, to cut off the means) to read the amputation as a ceiling, not a fixed point.",
    "Qāṣir":"From the root q-ṣ-r, to fall short, not to reach. The jāhil qāṣir is the ignorant who could not know: access was lacking. His ignorance is not his own, and it excuses him.",
    "Raziyyat al-Khamīs":"The 'Calamity of Thursday': an episode reported in Sahih Bukhari (4168-4169) and Sahih Muslim (1637). The dying Prophet asked for something on which to write a testament. Omar said: 'the Book of God suffices us.' Ibn Abbas would say: 'The greatest calamity was that this dispute kept the Prophet from writing.'",
    "Shahāda":"The visible, the sensory world in Islamic cosmology. Also: the attestation of faith (there is no god but God). Context distinguishes the two senses.",
    "Sharīʿa":"Literally 'the path to the water source': Islamic law as a whole, covering ritual, ethics, and jurisprudence. Often reduced to its penal dimension in public discourse, when it is far broader.",
    "Shūrā":"Consultation: a Quranic principle (42:38, 3:159) that requires consulting without fixing any form, neither the number of those consulted, nor the mode of their designation, nor the procedure of decision.",
    "Taqwā":"From the root w-q-y, to protect oneself, to guard against: the image of a careful walk, attentive not to strike or offend. More than a pious emotion, a vigilance of the heart that watches over intention. 'Neither their flesh nor their blood reaches God, but your taqwā', the Quran says of sacrifice (22:37).",
    "Tawḥīd":"Oneness: the idea that all of reality holds under a single principle, a single source.",
    "Tazkiyat al-nafs":"The purification of the soul in the Islamic tradition: an inner work of discipline and refinement that aims to lead the nafs ammāra toward the peace of the nafs muṭmaʾinna. Close to Jungian individuation in its movement, different in its operation: Islam purifies where Jung integrates.",
    "Taṇhā":"In Buddhism, thirst, the attachment that clings to what changes: the root of suffering (dukkha) according to the second of the Four Noble Truths.",
    "Umm al-Kitāb":"The 'Mother of the Book': for Shahrour, the legislative and moral part, the message addressed to conduct.",
    "Ummī":"Traditionally 'illiterate', hence the idea of a miracle. But in the Quran the ummiyyūn stand opposed to the people of the Book, Jews and Christians (3:20; 62:2); Shahrour reads it as 'one who does not belong to the community of the Book', a gentile, close to the Hebrew goy.",
    "Yetser ha-ra":"In Jewish thought, the evil inclination: an inner leaning to dominate rather than an outer force, close in this to the Quranic hawā.",
    "al-Kitāb":"The Book: for Shahrour, the totality of the revealed, of which the Quran is only a part.",
    "qalb salīm":"The heart: in the Quran, not the seat of emotion alone, but the organ of understanding, faith and decision. It can be sound (salīm), sick, hardened or sealed. It is there that knowledge becomes conviction.",
    "ʿAfw":"What is left, neither prescribed nor forbidden by the text: a classical category of Islamic law, the space of the Law's deliberate silence."
  };

  function init(){
    var prose=document.querySelector(".prose");
    if(!prose) return;
    var used={};
    var blocks=prose.querySelectorAll("p, li");
    for(var i=0;i<blocks.length;i++){
      // limiter aux blocs sans arabe dominant (eviter de toucher aux versets/inline arabes)
      walk(blocks[i], used);
    }


    // tooltip
    var tip=document.createElement("div");
    tip.className="gt-tip";
    document.body.appendChild(tip);
    var current=null;

    function show(el){
      current=el;
      var lang=document.documentElement.lang||"fr";
      var defEn=GLOSS_EN[el.getAttribute("data-term")];
      var defFr=el.getAttribute("data-def");
      tip.textContent=(lang==="en"&&defEn)?defEn:defFr;
      tip.classList.add("show");
      // forcer un reflow pour obtenir les dimensions a jour avant de positionner
      var r=el.getBoundingClientRect();
      var tw=tip.offsetWidth, th=tip.offsetHeight, vw=window.innerWidth;
      var left=r.left+r.width/2-tw/2;
      if(left<12) left=12;
      if(left+tw>vw-12) left=Math.max(12,vw-12-tw);
      tip.style.left=left+"px";
      var top=r.bottom+8+window.scrollY;
      if(r.bottom+th+16>window.innerHeight){
        top=r.top-th-8+window.scrollY;
        if(top<window.scrollY+8) top=window.scrollY+8;
      }
      tip.style.top=top+"px";
    }
    function hide(){tip.classList.remove("show");current=null;}

    document.querySelectorAll(".gt").forEach(function(el){
      el.addEventListener("mouseenter",function(){show(el);});
      el.addEventListener("mouseleave",hide);
      el.addEventListener("focus",function(){show(el);});
      el.addEventListener("blur",hide);
      el.addEventListener("click",function(e){
        e.stopPropagation();
        if(current===el){hide();}else{show(el);}
      });
    });
    document.addEventListener("click",function(){if(current)hide();});
    document.addEventListener("scroll",function(){if(current)hide();},{passive:true});
  }

  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init);
  else init();
})();
