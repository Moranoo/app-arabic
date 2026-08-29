/**
 * Arabic interface strings — Modern Standard Arabic (فصحى).
 *
 * MSA rather than written Darija: it is the language of schooling, every
 * Moroccan reader handles it, and it has a settled orthography — written
 * Darija does not, so two writers spell the same word two ways. Darija belongs
 * in the *content* (spoken equivalents, conversation glosses), not in the
 * interface chrome.
 *
 * Numerals are left Western (0-9): that is what Morocco writes, unlike the
 * Mashriq. `{n}` placeholders therefore need no digit conversion.
 */

export const strings = {
  'app.name': 'نتكلّم',
  'app.tagline': 'الإنجليزية والإسبانية',

  'nav.skip': 'تخطَّ إلى المحتوى',
  'nav.home': 'الرئيسية',
  'nav.settings': 'الإعدادات',
  'nav.news': 'الجديد',
  'nav.back': 'رجوع',
  'nav.allLevels': 'كل المستويات',
  'nav.arabic': 'تعلّم العربية',
  'nav.arabicAria': 'تعلّم العربية — العودة إلى التطبيق الآخر',
  'nav.loading': 'جارٍ التحميل…',

  'welcome.title': 'أهلاً بك',
  'welcome.lede':
    'ثلاثة اختيارات، يمكنك تغييرها في أي وقت من الإعدادات. وكل ما تبقّى يعمل ' +
    'بعد ذلك بدون إنترنت.',
  'welcome.askTarget': 'ما اللغة التي تريد تعلّمها؟',
  'welcome.askLocale': 'بأي لغة نشرح لك؟',
  'welcome.askProfile': 'من سيتعلّم؟',
  'welcome.start': 'ابدأ',

  'lang.es': 'الإسبانية',
  'lang.en': 'الإنجليزية',

  'profile.adult': 'بالغ',
  'profile.adultHint': 'شروح وقواعد ونتيجة',
  'profile.kid': 'طفل',
  'profile.kidHint': 'صور وأصوات وألعاب — بدون تنقيط',

  'home.title': '{lang} — مسارك',
  'home.kidTitle': 'هيّا نلعب؟',
  'home.progress': 'التقدّم الإجمالي',
  'home.level': 'المستوى {n}',
  'home.soon': 'قريباً',
  'home.lessonDone': 'تمّت قراءة الدرس',
  'home.best': 'أفضل نتيجة: {percent} %',
  'home.runs.one': 'محاولة واحدة',
  'home.runs.other': '{n} محاولات',
  'home.start': 'ابدأ بالمستوى 1: النطق، ثم المفردات.',
  'home.keepGoing': '{percent} % من المسار. أنت تحافظ على الوتيرة.',
  'home.almost': '{percent} % من المسار. لم يبقَ إلا القليل.',
  'home.began': '{percent} % من المسار. أصعب خطوة هي البداية، وقد قطعتها.',
  'home.kidEmpty':
    'ألعاب {lang} ستصل قريباً. في انتظار ذلك، جرّب اللغة الأخرى من الإعدادات.',

  'level.lesson': 'الدرس',
  'level.exercise': 'تمرين',
  'level.mode': 'الوضع',
  'level.yourTurn': 'دورك',
  'level.seriesIntro':
    'سلسلة من {n} أسئلة مأخوذة من هذا الدرس. عند الخطأ يمكنك إعادة المحاولة ' +
    'قبل الانتقال إلى ما بعده.',
  'level.startExercise': 'ابدأ التمرين',
  'level.play': 'هيّا نلعب! 🎈',
  'level.missing': 'النشاط غير موجود.',
  'level.loadFailed': 'تعذّر تحميل هذا المستوى',
  'level.loadFailedHint': 'تحقّق من اتصالك ثم أعد المحاولة.',

  'exercise.label': 'تمرين',
  'exercise.quit': 'الخروج من التمرين',
  'exercise.progress': 'تقدّم التمرين',
  'exercise.count': '{current} / {total}',
  'exercise.retry': 'أعد المحاولة',
  'exercise.next': 'التالي',
  'exercise.continue': 'متابعة',
  'exercise.check': 'تحقّق',
  'exercise.listen': 'استمع',
  'exercise.listenSlow': 'استمع ببطء',
  'exercise.flip': 'اقلب البطاقة',
  'exercise.knew': 'كنت أعرفها',
  'exercise.review': 'للمراجعة',
  'exercise.correct': 'أحسنت!',
  'exercise.wrong': 'ليس تماماً.',
  'exercise.kidBravo': 'أحسنت!',
  'exercise.summaryTitle': 'الحصيلة',
  'exercise.summaryReview': 'للمراجعة',
  'exercise.again': 'أعد من البداية',
  /* Listes séparées par « | », comme en français. */
  'exercise.praise': 'بالضبط.|أحسنت.|هذا هو.|ممتاز.|نعم، هذا صحيح.',
  'exercise.kidPraise': 'أحسنت! 🎉|رائع! ⭐|ممتاز! 🌟|جميل جداً! 🎈',
  'exercise.kidTryAgain': 'حاول مرة أخرى!',
  'exercise.reveal': 'أظهر الجواب',
  'exercise.replayRetry': 'أعد الاستماع وحاول مجدداً',
  'exercise.flipHint': 'ترجم، ثم تحقّق',
  'exercise.kidFlipHint': 'انظر، ثم اقلب البطاقة',
  'exercise.answersLabel': 'الأجوبة الممكنة',
  'exercise.optionsLabel': 'الكلمات المقترحة',
  'exercise.chooseLabel': 'اختر الجواب الصحيح',
  'exercise.categoriesLabel': 'الفئات',
  'exercise.listenSentence': 'استمع إلى الجملة',
  'exercise.answerIs': 'الجواب: ',
  'exercise.reviewFallback': 'راجع هذا السؤال في الدرس.',
  'exercise.excellent': 'ممتاز، هذه النقطة أصبحت مكتسبة.',
  'exercise.score': 'النتيجة',
  'exercise.goodBase': 'أساس جيّد. محاولة ثانية وسيصبح راسخاً.',
  'exercise.comingAlong': 'أنت تتقدّم. أعد قراءة الدرس ثم كرّر التمرين.',

  /* --- قوالب الشرح -------------------------------------------------------- */
  'explain.equals': '« {a} » = {b}.',
  'explain.isSaid': '« {a} » تُقال « {b} ».',
  'explain.meansNot': '« {a} » تعني « {b} »، لا « {c} ».',
  'explain.meansForSay': '« {a} » تعني « {b} ». وللتعبير عن « {c} » نقول « {d} ».',
  'explain.saidThenMeans': '« {a} » تُقال « {b} ». أما « {c} » فتعني « {d} ».',
  'explain.notPronounced': '« {a} » تعني « {b} ». وليست هي ما نُطق.',
  'explain.trueFriend': '« {a} » تعني فعلاً « {b} »: هذه لا تخدع.',
  'explain.formOf': '« {a} » هي صيغة « {b} ».',
  'explain.situation': '« {a} » — تُقال في موقف « {b} ».',
  'explain.keyPhrases': 'العبارات الأساسية لموقف « {a} ».',
  'explain.reply': '« {a} » ← « {b} »',
  'explain.thatIs': '« {a} » تعني {b}.',
  'explain.kidWrong': 'هذا هو {a} — « {b} ». أعد الاستماع!',
  'explain.theme': 'الموضوع: {a}.',
  'explain.lookAlike': 'انتبه: هذه الكلمة تشبه « {a} ».',
  'explain.dash': '« {a} » — {b}',
  'explain.gap': '{sentence} — {why}',
  'explain.serEstar': 'ser {adj} = {ser} · estar {adj} = {estar}.',
  'explain.tenseShift': '{verb}: imperfecto = {imp} · indefinido = {ind}.',
  'explain.genderIs': '{article} {word} — {meaning}.',
  'explain.frenchGender': 'هنا يتكلّم الجنس الفرنسي. {note}',
  'explain.withNote': '{a} {b}. {note}',
  'explain.pluralInEs': 'بعد ساكن، يكون الجمع بـ es-: {plural}.',
  'explain.articleStays': 'يجب أن تبقى الأداة {gender} في الجمع.',
  'explain.becomes': '{a} ← {b}.',
  'explain.masc': 'مذكّرة',
  'explain.fem': 'مؤنّثة',
  'explain.reasonSay': '{reason} نقول: « {phrase} »',
  'explain.hereItIs': 'هنا هو {verb}. {reason}',
  'explain.notSameThing': '« {a} {adj} » تعني « {meaning} ». وليس هذا الأمر نفسه.',
  'explain.conjugated': '{pronoun} {form}.',
  'explain.sameStem': '{pronoun} {form}. الجذر نفسه كالمستقبل.',
  'explain.thatPronoun': 'que {pronoun} {form}.',
  'explain.existsButNot': '« {form} » موجودة، لكنها ليست {label}.',
  'explain.preteriteOf': '« {form} » هي الماضي البسيط لـ {verb} ({meaning}).',
  'explain.imperfectOf': '« {form} » هي الـ imperfecto لـ {verb}.',
  'explain.onlyThree': 'وحدها ser وir وver شاذّة في الـ imperfecto. {verb} ← {form}.',
  'explain.atIndefinido': 'في الـ indefinido، {verb} تعني « {meaning} ».',
  'explain.atImperfecto': 'في الـ imperfecto، {verb} تعني « {meaning} ».',
  'explain.shortStem': '{verb} لها جذر مختصر في المستقبل: {stem}-.',
  'explain.preteritOf': '« {form} » هي الـ preterit لـ {verb}.',
  'explain.threeForms': '{base} ← {past} (preterit) ← {participle} (اسم المفعول).',
  'explain.needParticiple': '« {past} » هي الـ preterit. وبعد have يلزم اسم المفعول: {participle}.',
  'explain.haveNot': 'have + {participle}، ولا يصحّ have + {past}.',
  'explain.exampleIs': '« {example} » — {meaning}. وهذا {use}.',
  'explain.phraseWhy': '« {phrase} » — {translation}. {why}',
  'explain.preferPolite': '« {phrase} » — {translation}. {why} فضّل « I would like » أو « Could I have ».',
  'explain.otherConditional': 'هذا البناء هو الشرط {type}: {when}.',
  'explain.conditionalIs': 'الشرط {type}: {form}. يعبّر عن {when}.',
  'explain.thatIsModal': 'هذا هو « {modal} ».',
  'explain.modalFull': '{modal} — {translation}. « {example} » = {meaning}',
  'explain.heardIs': '{heard} = {meaning}. {why}',
  'explain.otherMeansWhy': '« {other} » تعني « {meaning} ». {why}',
  'explain.pairIs': '{a} = {glossA} · {b} = {glossB}. {why}',
  'explain.edSound': '{why} ({verb} ← {past})',
  'explain.edIs': '{past}: {why}',
  'explain.stressSecond': 'بالنبر على المقطع الثاني، تصير « {word} » فعلاً: {meaning}.',
  'explain.stressFirst': 'بالنبر على المقطع الأول، تصير « {word} » اسماً: {meaning}.',
  'explain.nounFirstVerbSecond': 'الاسم ينبر المقطع الأول؛ والفعل ({meaning}) ينبر الثاني.',
  'explain.verbSecondNounFirst': 'الفعل ينبر المقطع الثاني؛ والاسم ({meaning}) ينبر الأول.',
  'explain.letterHeard': 'حرف « {letter} » يُسمع جيّداً. الصامت هو « {silent} ».',
  'explain.silentLetter': '{word}: حرف « {silent} » لا يُنطق.',
  'explain.rhymes': '« {word} » {rhyme}.',
  'explain.oughLearn': '{word} {rhyme}. الإملاء نفسه وأصوات مختلفة: تُحفظ واحدة واحدة.',
  'explain.noHear': 'لا: {why} هنا نسمع « {word} »، ومعناها « {meaning} ».',
  'explain.soundExample': '{answer}. مثال: « {word} » ({meaning}).',
  'explain.wordIs': '« {word} » = {meaning}. {why}',
  'explain.thVoiced': 'في « {word} » يهتزّ الحلق — كما في this و that و mother.',
  'explain.thVoiceless': 'في « {word} » مجرّد نفَس خفيف — كما في think و three و month.',
  'explain.stressVowel': 'تنتهي « {word} » بـ {ending}: من دون علامة نبر مكتوبة، يقع النبر على المقطع قبل الأخير — {syllables}.',
  'explain.stressConsonant': 'تنتهي « {word} » بـ « -{last} »، وهو حرف ساكن غير n و s: يقع النبر على المقطع الأخير — {syllables}.',
  'explain.stressWritten': 'تحمل « {word} » علامة نبر مكتوبة: هي التي تحدّد المقطع القوي وتتقدّم على كل قاعدة — {syllables}.',
  'explain.frenchReflex': 'هذا هو الميل الفرنسي الذي يشدّ على آخر الكلمة.',
  'explain.aVowel': 'حرف علّة',
  'explain.falseFriend': '{word} = {meaning}. « {looksLike} » تُقال « {actually} ».',
  'explain.falseFriendBack': '« {looksLike} » = {actually}. « {word} » تعني « {meaning} ».',
  'explain.particleChanges': '« {meaning} » هي {phrasal}. الحرف وحده يغيّر المعنى.',
  'explain.phrasalIs': '{phrasal} = {meaning}. « {example} »',
  'explain.fromArabic': '{word} ← {arabic} ({translit}) — {meaning}.',
  'explain.equalsFrom': '{word} = {meaning}، من {arabic} ({translit}).',
  'explain.gaveWord': '{arabic} أعطت « {word} » — {meaning}.',
  'explain.fieldConcentration': '{field}: مجال تتركّز فيه الكلمات المقتبسة.',
  'explain.comesFrom': '« {word} » تأتي من {arabic} ({translit}).',
  'explain.alTrap': 'انتبه: « {word} » تشبه كلمة تبدأ بـ al-، لكنّها تأتي {origin}.',
  'explain.belongsTo': '« {word} » ({meaning}) تندرج ضمن « {field} ».',
  'gap.kicker': 'أكمل الجملة',
  'gap.missingWord': 'كلمة ناقصة',
  'gap.rereadRetry': 'أعد قراءة الجملة وحاول مجدداً.',
  'gap.notExpected': 'ليست الكلمة المطلوبة. أعد قراءة الجملة كاملة.',
  'gap.accentOnly':
    'الحروف صحيحة، لكن علامة النبر ليست كذلك. في الإسبانية تُغيّر معنى الكلمة: ',

  'listen.kicker': 'استمع، ثم أجب',
  'listen.writeLabel': 'اكتب ما تسمعه',
  'listen.notHeard': 'ليس هذا ما نُطق. أعد الاستماع ببطء.',
  'listen.accentOnly':
    'الحروف صحيحة، لكن علامة النبر ليست كذلك. الجواب المنتظر: ',

  'match.hint': 'المس عنصراً من جهة، ثم ما يقابله من الجهة الأخرى.',
  'match.notTogether': 'هذان الاثنان لا يتوافقان. ',
  'match.translatesOtherwise': ' تُترجم بشكل آخر. حاول مجدداً.',

  'build.kicker': 'أعد ترتيب الجملة',
  'build.hint': 'المس الكلمات أدناه، أو اسحبها إلى هنا.',
  'build.firstWord': 'الكلمة الأولى ليست الصحيحة. بماذا تبدأ الجملة؟',
  'build.missingWords': 'تنقص {n} كلمة/كلمات.',
  'build.orderChanges': 'أول {n} كلمات صحيحة؛ الترتيب يتغيّر بعدها.',
  'sort.notIn': ' لا تنتمي إلى « {category} ».',
  'exercise.kidDone': 'أنهيت كل شيء. نعيد من جديد؟',

  'match.pairUp': 'صِل كل زوج',
  'build.yourSentence': 'جملتك',
  'build.wordBank': 'الكلمات المتاحة',
  'build.removeWord': '{word}. أزلها من الجملة.',
  'build.addWord': '{word}. أضفها إلى الجملة.',
  'build.sentenceIs': 'الجملة هي: ',
  'sort.kicker': 'إلى أي فئة تنتمي؟',

  'build.tooMany': 'هناك كلمة زائدة: ليست كل الكلمات المقترحة مستعملة.',

  'settings.title': 'الإعدادات',
  'settings.target': 'اللغة المدروسة',
  'settings.locale': 'لغة الشرح',
  'settings.profile': 'الملف',
  'settings.theme': 'المظهر',
  'settings.voice': 'الصوت',
  'settings.voiceFound': 'الصوت المكتشف: {name}',
  'settings.voiceMissing':
    'لا يوجد صوت مثبّت لهذه اللغة على هذا الجهاز. تبقى التمارين قابلة للعب: ' +
    'النص يحلّ محلّ الصوت.',
  'settings.rate': 'سرعة الصوت',
  'settings.testVoice': 'جرّب الصوت',
  'settings.app': 'التطبيق',
  'settings.version': 'النسخة المثبّتة: {version}.',
  'settings.checkUpdate': 'ابحث عن تحديث',
  'settings.upToDate': 'أنت على أحدث نسخة.',
  'settings.updateFound': 'يتوفّر تحديث.',
  'settings.progress': 'التقدّم',
  'settings.progressNote':
    'يُحفظ تقدّمك على هذا الجهاز فقط، ولا يُرسل إلى أي مكان.',
  'settings.reset': 'امسح تقدّمي في {lang}',
  'settings.resetAll': 'إعادة تعيين كل شيء',
  'settings.confirm': '{action} — تأكيد؟',
  'settings.resetDone': 'تمّ مسح التقدّم.',

  'theme.auto': 'تلقائي',
  'theme.light': 'فاتح',
  'theme.dark': 'داكن',
  'theme.changed': 'المظهر: {name}',
  'theme.change': 'المظهر: {name}. غيّر المظهر.',

  'update.available': 'تتوفّر نسخة جديدة.',
  'update.action': 'حدّث الآن',
  'update.later': 'لاحقاً',

  'news.title': 'الجديد',
  'news.installed': 'النسخة المثبّتة: {version}.',

  /* --- الجديد ------------------------------------------------------------- */
  'news.en.title': 'الإنجليزية كاملة',
  'news.en.items':
    'المستوى 1: النطق — \u200F/p/ و\u200F/v/، الصوتان الغائبان عن العربية، والحركات الطويلة والقصيرة.|' +
    'المستوى 1: المفردات الأساسية، نحو 160 كلمة.|' +
    'المستوى 2: أدوات التعريف a / an / the، وخاصة الحالات التي لا تضع فيها الإنجليزية شيئاً.|' +
    'المستوى 2: present perfect أم preterit.|' +
    'المستوى 3: الأفعال المركّبة، مجمّعة حسب الفعل الأساسي.|' +
    'المستوى 3: الأصدقاء الكاذبون بين الفرنسية والإنجليزية.|' +
    'المستوى 4: الأفعال الناقصة والتأدّب والشرط.|' +
    'المستوى 4: محادثة في ستة مواقف.|' +
    'قسم الأطفال بالإنجليزية: الأنشطة الستة نفسها بالصور.',
  'news.es.title': 'الإسبانية كاملة',
  'news.es.items':
    'المستوى 2: الجنس وأدوات التعريف والمطابقة.|' +
    'المستوى 2: ser أم estar — وقبلهما: لا تحذف الفعل.|' +
    'المستوى 3: الحاضر وindefinido وimperfecto.|' +
    'المستوى 3: الأصدقاء الكاذبون بين الفرنسية والإسبانية.|' +
    'المستوى 3: كلمات إسبانية من أصل عربي.|' +
    'المستوى 4: المستقبل والشرط والسوبخونتيفو.|' +
    'المستوى 4: محادثة في ستة مواقف.',
  'news.kids.title': 'المفردات وقسم الأطفال',
  'news.kids.items':
    'الإسبانية المستوى 1: المفردات الأساسية.|' +
    'قسم الأطفال: ستة أنشطة بالصور.|' +
    'أربعة أنواع تمارين جديدة: الأزواج، ملء الفراغ، التصنيف، بناء الجملة.',
  'news.first.title': 'الخطوات الأولى',
  'news.first.items':
    'اختيار اللغة المدروسة ولغة الشرح والملف.|' +
    'واجهة بالفرنسية أو بالعربية، من اليمين إلى اليسار.|' +
    'نطق مسموع لكل كلمة، مع قراءة بطيئة.|' +
    'مظهر فاتح وداكن، وتطبيق قابل للتثبيت والعمل بدون إنترنت.',
  'notFound.title': 'الصفحة غير موجودة',
  'notFound.lede': 'هذا الرابط لا يؤدي إلى شيء.',
  'notFound.action': 'العودة إلى الرئيسية',

  'unknown': 'غير معروفة',

  /* --- Titres et descriptions des niveaux ---------------------------------
   *
   * Surcharges, pas source de vérité : le texte français vit dans
   * data/curriculum.js. Une clé absente ici affiche le français, jamais la clé
   * brute — c'est ce que garantit `tOr()`. Un niveau ajouté sans traduction
   * reste donc utilisable. */

  'curriculum.es-1-pron.title': 'النطق والنبر',
  'curriculum.es-1-pron.desc': 'حرف واحد، صوت واحد. ثم الصعوبة الحقيقية: أين تضع النبر.',
  'curriculum.es-1-vocab.title': 'المفردات الأساسية',
  'curriculum.es-1-vocab.desc': 'الكلمات الأكثر تداولاً أولاً، ثم حسب الموضوع.',
  'curriculum.es-2-genre.title': 'الجنس وأدوات التعريف والمطابقة',
  'curriculum.es-2-genre.desc': 'el / la / los / las، والكلمات التي يختلف جنسها عن الفرنسية.',
  'curriculum.es-2-serestar.title': 'Ser أم Estar',
  'curriculum.es-2-serestar.desc': 'فعلان لـ «كان». العربية لا تستعمل أياً منهما في الحاضر.',
  'curriculum.es-3-pasados.title': 'الحاضر والماضيان',
  'curriculum.es-3-pasados.desc': 'Indefinido أم imperfecto: ماضٍ منتهٍ، أو ماضٍ يصف.',
  'curriculum.es-3-fauxamis.title': 'أصدقاء كاذبون: فرنسي / إسباني',
  'curriculum.es-3-fauxamis.desc': 'embarazada، salir، largo، ropa… كلمات تخون من يعرف الفرنسية.',
  'curriculum.es-3-arabismos.title': 'كلمات إسبانية من أصل عربي',
  'curriculum.es-3-arabismos.desc': 'azúcar، aceite، almacén… آلاف الكلمات تعرفها سلفاً.',
  'curriculum.es-4-subjonctif.title': 'المستقبل والشرط والسوبخونتيفو',
  'curriculum.es-4-subjonctif.desc': 'التعبير عن الشك والرغبة والافتراض.',
  'curriculum.es-4-conversation.title': 'محادثة في مواقف',
  'curriculum.es-4-conversation.desc': 'أن تطلب، أن تسأل عن الطريق، أن تعرّف بنفسك، أن تتصل.',

  'curriculum.en-1-pron.title': 'النطق',
  'curriculum.en-1-pron.desc': '‏/p/ و‏/v/ الغائبان عن العربية، والحروف الصامتة، والنبر.',
  'curriculum.en-1-vocab.title': 'المفردات الأساسية',
  'curriculum.en-1-vocab.desc': 'الكلمات الأكثر تداولاً أولاً، ثم حسب الموضوع.',
  'curriculum.en-2-articles.title': 'أدوات التعريف a / an / the',
  'curriculum.en-2-articles.desc': 'ومتى لا تضع شيئاً على الإطلاق — وهو الأكثر شيوعاً.',
  'curriculum.en-2-temps.title': 'أزمنة الحاضر والماضي',
  'curriculum.en-2-temps.desc': 'Present perfect أم preterit: هل المدّة الزمنية مغلقة؟',
  'curriculum.en-3-phrasal.title': 'الأفعال المركّبة',
  'curriculum.en-3-phrasal.desc': 'مجمّعة حسب الفعل الأساسي: get، take، put، go، look.',
  'curriculum.en-3-fauxamis.title': 'أصدقاء كاذبون: فرنسي / إنجليزي',
  'curriculum.en-3-fauxamis.desc': 'actually، eventually، library، sensible، attend…',
  'curriculum.en-4-modaux.title': 'الأفعال الناقصة والشرط',
  'curriculum.en-4-modaux.desc': 'can، must، should، would: وكيف تكون مهذّباً.',
  'curriculum.en-4-conversation.title': 'محادثة في مواقف',
  'curriculum.en-4-conversation.desc': 'أن تطلب، أن تسأل عن الطريق، أن تعرّف بنفسك، أن تتصل.',

  'curriculum.es-kid-animales.title': 'الحيوانات',
  'curriculum.es-kid-animales.desc': 'المس صورة لتسمع الكلمة.',
  'curriculum.es-kid-colores.title': 'الألوان',
  'curriculum.es-kid-colores.desc': 'المس لوناً لتسمع اسمه.',
  'curriculum.es-kid-numeros.title': 'الأرقام',
  'curriculum.es-kid-numeros.desc': 'عُدّ النقاط وقل الرقم.',
  'curriculum.es-kid-familia.title': 'العائلة',
  'curriculum.es-kid-familia.desc': 'بابا، ماما، جدّي، جدّتي…',
  'curriculum.es-kid-cuerpo.title': 'الجسم',
  'curriculum.es-kid-cuerpo.desc': 'العينان، الأنف، اليد…',
  'curriculum.es-kid-comida.title': 'للأكل',
  'curriculum.es-kid-comida.desc': 'الفواكه، الخبز، الجبن…',

  'curriculum.en-kid-animals.title': 'الحيوانات',
  'curriculum.en-kid-animals.desc': 'المس صورة لتسمع الكلمة.',
  'curriculum.en-kid-colours.title': 'الألوان',
  'curriculum.en-kid-colours.desc': 'المس لوناً لتسمع اسمه.',
  'curriculum.en-kid-numbers.title': 'الأرقام',
  'curriculum.en-kid-numbers.desc': 'عُدّ النقاط وقل الرقم.',
  'curriculum.en-kid-family.title': 'العائلة',
  'curriculum.en-kid-family.desc': 'بابا، ماما، جدّي، جدّتي…',
  'curriculum.en-kid-body.title': 'الجسم',
  'curriculum.en-kid-body.desc': 'العينان، الأنف، اليد…',
  'curriculum.en-kid-food.title': 'للأكل',
  'curriculum.en-kid-food.desc': 'الفواكه، الخبز، الجبن…',
};
