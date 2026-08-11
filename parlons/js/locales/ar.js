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
  'exercise.kidDone': 'أنهيت كل شيء. نعيد من جديد؟',  'sort.kicker': 'إلى أي فئة تنتمي؟',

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

  'notFound.title': 'الصفحة غير موجودة',
  'notFound.lede': 'هذا الرابط لا يؤدي إلى شيء.',
  'notFound.action': 'العودة إلى الرئيسية',

  'unknown': 'غير معروفة',
};
