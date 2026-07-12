export const PRAYER_STEPS = [
  {
    id: "takbir",
    title: "Le Takbir",
    subtitle: "Entrer en prière",
    arabic: "اللَّهُ أَكْبَرُ",
    phonetic: "Allāhu akbar",
    meaning: "Allah (عز وجل) est le plus grand",
    description: "C'est la phrase qui marque l'entrée dans la prière (Takbirat al-Ihram). On lève les mains à hauteur des épaules ou des oreilles."
  },
  {
    id: "sanaa",
    title: "L'invocation d'ouverture (Sana')",
    subtitle: "Optionnel mais recommandé",
    arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَٰهَ غَيْرُكَ",
    phonetic: "Subḥānaka Llāhumma wa bi-ḥamdika, wa tabāraka ismuka, wa ta'ālā jadduka, wa lā ilāha ghayruk",
    meaning: "Gloire et pureté à Toi, ô Allah (عز وجل), et à Toi la louange. Béni soit Ton nom. Exaltée soit Ta majesté. Et il n'y a pas de divinité en dehors de Toi.",
    description: "Se récite silencieusement juste après le premier Takbir, avant la Fatiha."
  },
  {
    id: "fatiha",
    title: "Al-Fatiha",
    subtitle: "La sourate d'ouverture",
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ. الرَّحْمَٰنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ. اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ. صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    phonetic: "Bismillāhi r-raḥmāni r-raḥīm. Al-ḥamdu lillāhi rabbi l-'ālamīn. Ar-raḥmāni r-raḥīm. Māliki yawmi d-dīn. Iyyāka na'budu wa iyyāka nasta'īn. Ihdinā ṣ-ṣirāṭa l-mustaqīm. Ṣirāṭa lladhīna an'amta 'alayhim ghayri l-maghḍūbi 'alayhim wa lā ḍ-ḍāllīn.",
    meaning: "Au nom d'Allah (عز وجل), le Tout Miséricordieux, le Très Miséricordieux. Louange à Allah (عز وجل), Seigneur de l'univers. Le Tout Miséricordieux, le Très Miséricordieux, Maître du Jour de la rétribution. C'est Toi [Seul] que nous adorons, et c'est Toi [Seul] dont nous implorons secours. Guide-nous dans le droit chemin, le chemin de ceux que Tu as comblés de faveurs, non pas de ceux qui ont encouru Ta colère, ni des égarés.",
    description: "La lecture de la Fatiha est un pilier de la prière. Une prière sans Fatiha n'est pas valide."
  },
  {
    id: "ruku",
    title: "L'inclinaison (Ruku')",
    subtitle: "Pendant l'inclinaison",
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
    phonetic: "Subḥāna rabbiya l-'aẓīm",
    meaning: "Gloire à mon Seigneur l'Immense",
    description: "Se dit 3 fois (ou plus, tant que c'est impair) pendant que l'on est incliné, le dos droit."
  },
  {
    id: "qiyam-ruku",
    title: "Se redresser de l'inclinaison",
    subtitle: "En se levant",
    arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ / رَبَّنَا وَلَكَ الْحَمْدُ",
    phonetic: "Sami'a Llāhu liman ḥamidah / Rabbanā wa laka l-ḥamd",
    meaning: "Allah (عز وجل) entend celui qui Le loue / Ô notre Seigneur, à Toi la louange",
    description: "Le premier est dit en se redressant, le second quand on est totalement debout."
  },
  {
    id: "sujud",
    title: "La prosternation (Sujud)",
    subtitle: "Le front au sol",
    arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    phonetic: "Subḥāna rabbiya l-a'lā",
    meaning: "Gloire à mon Seigneur le Très-Haut",
    description: "Se dit 3 fois (ou plus) en prosternation. C'est le moment où le serviteur est le plus proche de son Seigneur, il est recommandé d'y multiplier les invocations."
  },
  {
    id: "julus",
    title: "Entre les deux prosternations",
    subtitle: "En position assise",
    arabic: "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي",
    phonetic: "Rabbi ghfir lī, Rabbi ghfir lī",
    meaning: "Seigneur pardonne-moi, Seigneur pardonne-moi",
    description: "Se dit assis, entre la première et la seconde prosternation."
  },
  {
    id: "tashahhud",
    title: "Le Tachahhoud",
    subtitle: "L'attestation",
    arabic: "التَّحِيَّاتُ لِلَّهِ، وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    phonetic: "At-taḥiyyātu lillāhi, waṣ-ṣalawātu waṭ-ṭayyibātu, as-salāmu 'alayka ayyuhā n-nabiyyu wa raḥmatu Llāhi wa barakātuhu, as-salāmu 'alaynā wa 'alā 'ibādi Llāhi ṣ-ṣāliḥīn. Ash-hadu an lā ilāha illā Llāhu, wa ash-hadu anna Muḥammadan 'abduhu wa rasūluh.",
    meaning: "Toutes les salutations, les prières et les bonnes œuvres sont à Allah (عز وجل). Que le salut soit sur toi, ô Prophète, ainsi que la miséricorde d'Allah (عز وجل) et Ses bénédictions. Que le salut soit sur nous et sur les pieux serviteurs d'Allah (عز وجل). J'atteste qu'il n'y a de divinité digne d'adoration qu'Allah (عز وجل), et j'atteste que Muhammad (ﷺ) est Son serviteur et Son Messager.",
    description: "À réciter lors de la position assise (après 2 unités de prière et à la fin de la prière)."
  },
  {
    id: "salawat",
    title: "Prières sur le Prophète (Salawat)",
    subtitle: "Avant le salut final",
    arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
    phonetic: "Allāhumma ṣalli 'alā Muḥammadin wa 'alā āli Muḥammadin kamā ṣallayta 'alā Ibrāhīma wa 'alā āli Ibrāhīma, innaka Ḥamīdun Majīd. Allāhumma bārik 'alā Muḥammadin wa 'alā āli Muḥammadin kamā bārakta 'alā Ibrāhīma wa 'alā āli Ibrāhīma, innaka Ḥamīdun Majīd.",
    meaning: "Ô Allah (عز وجل), prie sur Muhammad (ﷺ) et sur la famille de Muhammad (ﷺ) comme Tu as prié sur Ibrahim et sur la famille d'Ibrahim, Tu es certes Digne de louange et de gloire. Ô Allah (عز وجل), bénis Muhammad (ﷺ) et la famille de Muhammad (ﷺ) comme Tu as béni Ibrahim et la famille d'Ibrahim, Tu es certes Digne de louange et de gloire.",
    description: "À réciter à la fin de la prière, après le Tachahhoud, avant de saluer."
  },
  {
    id: "taslim",
    title: "Le Salut final (Taslim)",
    subtitle: "Pour sortir de la prière",
    arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
    phonetic: "As-salāmu 'alaykum wa raḥmatu Llāh",
    meaning: "Que la paix et la miséricorde d'Allah (عز وجل) soient sur vous",
    description: "On tourne la tête à droite puis à gauche en prononçant cette phrase pour clôturer la prière."
  }
];

export const COMMON_DUAS = [
  {
    id: "dua-morning",
    title: "Au réveil",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    phonetic: "Al-ḥamdu lillāhi lladhī aḥyānā ba'damā amātanā wa ilayhi n-nushūr",
    meaning: "Louange à Allah (عز وجل) qui nous a rendu la vie après nous avoir fait mourir, et c'est vers Lui que se fera la résurrection.",
    tag: "Quotidien"
  },
  {
    id: "dua-knowledge",
    title: "Pour demander la science",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    phonetic: "Rabbi zidnī 'ilmā",
    meaning: "Ô mon Seigneur, accrois ma science.",
    tag: "Coranique"
  },
  {
    id: "dua-parents",
    title: "Pour ses parents",
    arabic: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    phonetic: "Rabbi rḥamhumā kamā rabbayānī ṣaghīrā",
    meaning: "Ô mon Seigneur, fais-leur miséricorde comme ils m'ont élevé tout petit.",
    tag: "Coranique"
  },
  {
    id: "dua-forgiveness",
    title: "L'invocation de Jonas (Détresse)",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    phonetic: "Lā ilāha illā anta subḥānaka innī kuntu mina ẓ-ẓālimīn",
    meaning: "Pas de divinité à part Toi ! Pureté à Toi ! J'ai été vraiment du nombre des injustes.",
    tag: "Coranique"
  },
  {
    id: "dua-easy-task",
    title: "Pour faciliter une tâche",
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
    phonetic: "Rabbi shraḥ lī ṣadrī wa yassir lī amrī",
    meaning: "Seigneur, ouvre-moi ma poitrine, et facilite ma mission.",
    tag: "Coranique"
  },
  {
    id: "dua-entering-mosque",
    title: "En entrant à la Mosquée",
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    phonetic: "Allāhumma ftaḥ lī abwāba raḥmatik",
    meaning: "Ô Allah (عز وجل), ouvre-moi les portes de Ta miséricorde.",
    tag: "Quotidien"
  },
  {
    id: "dua-leaving-mosque",
    title: "En sortant de la Mosquée",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    phonetic: "Allāhumma innī as'aluka min faḍlik",
    meaning: "Ô Allah (عز وجل), je Te demande de Ta faveur.",
    tag: "Quotidien"
  },
  {
    id: "dua-before-eating",
    title: "Avant de manger",
    arabic: "بِسْمِ اللَّهِ",
    phonetic: "Bismillāh",
    meaning: "Au nom d'Allah (عز وجل).",
    tag: "Quotidien"
  },
  {
    id: "dua-after-eating",
    title: "Après avoir mangé",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    phonetic: "Al-ḥamdu lillāhi lladhī aṭ'amanī hādhā wa razaqanīhi min ghayri ḥawlin minnī wa lā quwwah",
    meaning: "Louange à Allah (عز وجل) qui m'a nourri de ceci et me l'a accordé sans force ni pouvoir de ma part.",
    tag: "Quotidien"
  },
  {
    id: "dua-leaving-home",
    title: "En sortant de la maison",
    arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    phonetic: "Bismillāhi tawakkaltu 'alā Llāhi wa lā ḥawla wa lā quwwata illā billāh",
    meaning: "Au nom d'Allah (عز وجل), je m'en remets à Allah (عز وجل), il n'y a de force ni de puissance qu'en Allah (عز وجل).",
    tag: "Quotidien"
  },
  {
    id: "dua-before-sleep",
    title: "Avant de dormir",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    phonetic: "Bismika Llāhumma amūtu wa aḥyā",
    meaning: "En Ton nom, ô Allah (عز وجل), je meurs et je vis.",
    tag: "Quotidien"
  },
  {
    id: "dua-travel",
    title: "En voyage",
    arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ",
    phonetic: "Subḥāna lladhī sakhkhara lanā hādhā wa mā kunnā lahu muqrinīn",
    meaning: "Gloire à Celui qui a mis ceci à notre service, alors que nous n'aurions pu le maîtriser par nous-mêmes.",
    tag: "Coranique"
  },
  {
    id: "dua-anxiety",
    title: "Face à l'angoisse",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    phonetic: "Ḥasbunā Llāhu wa ni'ma l-wakīl",
    meaning: "Allah (عز وجل) nous suffit, Il est le meilleur garant.",
    tag: "Coranique"
  },
  {
    id: "dua-good-in-both-worlds",
    title: "Le bien ici-bas et dans l'au-delà",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    phonetic: "Rabbanā ātinā fī d-dunyā ḥasanatan wa fī l-ākhirati ḥasanatan wa qinā 'adhāba n-nār",
    meaning: "Ô notre Seigneur, accorde-nous belle part ici-bas et belle part dans l'au-delà, et préserve-nous du châtiment du Feu.",
    tag: "Coranique"
  },
  {
    id: "dua-patience",
    title: "Pour la patience",
    arabic: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا",
    phonetic: "Rabbanā afrigh 'alaynā ṣabran wa thabbit aqdāmanā",
    meaning: "Ô notre Seigneur, déverse sur nous la patience et affermis nos pas.",
    tag: "Coranique"
  },
  {
    id: "dua-thankfulness",
    title: "Pour être reconnaissant",
    arabic: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ",
    phonetic: "Rabbi awzi'nī an ashkura ni'mataka llatī an'amta 'alayya",
    meaning: "Ô mon Seigneur, inspire-moi de Te être reconnaissant pour Ton bienfait dont Tu m'as comblé.",
    tag: "Coranique"
  },
  {
    id: "dua-guidance-truth",
    title: "Pour reconnaître le vrai du faux",
    arabic: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا",
    phonetic: "Rabbanā lā tuzigh qulūbanā ba'da idh hadaytanā",
    meaning: "Ô notre Seigneur, ne laisse pas dévier nos cœurs après nous avoir guidés.",
    tag: "Coranique"
  }
];

export const QURAN_VERSES = [
  {
    id: "fatiha-full",
    title: "Sourate Al-Fatiha (Complète)",
    subtitle: "La Mère du Livre (Oumm Al-Kitab)",
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ\nالرَّحْمَٰنِ الرَّحِيمِ\nمَالِكِ يَوْمِ الدِّينِ\nإِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ\nاهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ\nصِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    phonetic: "Bismillāhi r-raḥmāni r-raḥīm.\nAl-ḥamdu lillāhi rabbi l-'ālamīn.\nAr-raḥmāni r-raḥīm.\nMāliki yawmi d-dīn.\nIyyāka na'budu wa iyyāka nasta'īn.\nIhdinā ṣ-ṣirāṭa l-mustaqīm.\nṢirāṭa lladhīna an'amta 'alayhim ghayri l-maghḍūbi 'alayhim wa lā ḍ-ḍāllīn.",
    meaning: "Au nom d'Allah (عز وجل), le Tout Miséricordieux, le Très Miséricordieux.\nLouange à Allah (عز وجل), Seigneur de l'univers.\nLe Tout Miséricordieux, le Très Miséricordieux,\nMaître du Jour de la rétribution.\nC'est Toi [Seul] que nous adorons, et c'est Toi [Seul] dont nous implorons secours.\nGuide-nous dans le droit chemin,\nle chemin de ceux que Tu as comblés de faveurs, non pas de ceux qui ont encouru Ta colère, ni des égarés.",
    tag: "Coran - Sourate 1",
    audioFile: "audio/Al-Fatiha.mp3"
  },
  {
    id: "baqarah-1-5",
    title: "Sourate Al-Baqarah (Versets 1-5)",
    subtitle: "Le début de la sourate La Vache",
    arabic: "الم\nذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ\nالَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ\nوَالَّذِينَ يُؤْمِنُونَ بِمَا أُنْزِلَ إِلَيْكَ وَمَا أُنْزِلَ مِنْ قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ\nأُولَٰئِكَ عَلَىٰ هُدًى مِنْ رَبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
    phonetic: "Alif Lām Mīm.\nDhālika l-kitābu lā rayba fīh, hudan lil-muttaqīn.\nAlladhīna yu'minūna bil-ghaybi wa yuqīmūna ṣ-ṣalāta wa mimmā razaqnāhum yunfiqūn.\nWa lladhīna yu'minūna bimā unzila ilayka wa mā unzila min qablika wa bil-ākhirati hum yūqinūn.\nUlā'ika 'alā hudan min rabbihim wa ulā'ika humu l-mufliḥūn.",
    meaning: "Alif, Lam, Mim.\nC'est le Livre au sujet duquel il n'y a aucun doute, c'est un guide pour les pieux,\nqui croient à l'invisible et accomplissent la prière et dépensent (dans l'obéissance à Allah (عز وجل)), de ce que Nous leur avons attribué,\nceux qui croient à ce qui t'a été descendu (révélé) et à ce qui a été descendu avant toi et qui croient fermement à la vie future.\nCeux-là sont sur le bon chemin de leur Seigneur, et ce sont eux qui réussissent.",
    tag: "Coran - Sourate 2",
    audioFiles: [
      { name: "Récitateur 1", file: "audio/Bakara Ayat 1-5.mp3" },
      { name: "Récitateur 2", file: "audio/Surat Baqarah 1-5 .mp3" }
    ]
  },
  {
    id: "ikhlas-full",
    title: "Sourate Al-Ikhlas (Complète)",
    subtitle: "Le monothéisme pur",
    arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ\nاللَّهُ الصَّمَدُ\nلَمْ يَلِدْ وَلَمْ يُولَدْ\nوَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
    phonetic: "Qul huwa Llāhu aḥad.\nAllāhu ṣ-ṣamad.\nLam yalid wa lam yūlad.\nWa lam yakun lahu kufuwan aḥad.",
    meaning: "Dis : « Il est Allah (عز وجل), Unique.\nAllah (عز وجل), Le Seul à être imploré pour ce que nous désirons.\nIl n'a jamais engendré, n'a pas été engendré non plus.\nEt nul n'est égal à Lui. »",
    tag: "Coran - Sourate 112"
  },
  {
    id: "falaq-full",
    title: "Sourate Al-Falaq (Complète)",
    subtitle: "La protection contre le mal",
    arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ\nمِنْ شَرِّ مَا خَلَقَ\nوَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ\nوَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ\nوَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    phonetic: "Qul a'ūdhu bi-rabbi l-falaq.\nMin sharri mā khalaq.\nWa min sharri ghāsiqin idhā waqab.\nWa min sharri n-naffāthāti fī l-'uqad.\nWa min sharri ḥāsidin idhā ḥasad.",
    meaning: "Dis : « Je cherche protection auprès du Seigneur de l'aube naissante,\ncontre le mal des êtres qu'Il a créés,\ncontre le mal de l'obscurité quand elle s'étend,\ncontre le mal de celles qui soufflent sur les nœuds,\net contre le mal de l'envieux quand il envie. »",
    tag: "Coran - Sourate 113"
  },
  {
    id: "nas-full",
    title: "Sourate An-Nas (Complète)",
    subtitle: "La protection auprès du Seigneur des hommes",
    arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ\nمَلِكِ النَّاسِ\nإِلَٰهِ النَّاسِ\nمِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ\nالَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ\nمِنَ الْجِنَّةِ وَالنَّاسِ",
    phonetic: "Qul a'ūdhu bi-rabbi n-nās.\nMaliki n-nās.\nIlāhi n-nās.\nMin sharri l-waswāsi l-khannās.\nAlladhī yuwaswisu fī ṣudūri n-nās.\nMina l-jinnati wa n-nās.",
    meaning: "Dis : « Je cherche protection auprès du Seigneur des hommes,\nle Souverain des hommes,\nle Dieu des hommes,\ncontre le mal du mauvais conseiller, furtif,\nqui souffle le mal dans les poitrines des hommes,\nqu'il soit des djinns ou des hommes. »",
    tag: "Coran - Sourate 114"
  }
];