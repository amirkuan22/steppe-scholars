// Program details and translations. Replace the application URLs with published responder links when ready.
export const siteConfig = {
  name: 'Steppe Scholars',
  email: 'SteppeScholarskz@gmail.com',
  studentApplicationUrl: '',
  instructorApplicationUrl: '',
  instagramHandle: '',
  instagramUrl: '',
  signupPage: 'join',
};
export const navigation = ['home', 'program', 'curriculum', 'about', 'join'].map(id => ({ id }));
export const programDetails = [
  { key: 'format', icon: '↗' }, { key: 'cost', icon: '✦' }, { key: 'audience', icon: '◌' },
  { key: 'level', icon: 'Aa' }, { key: 'length', icon: '◷' }, { key: 'sessions', icon: '◉' },
  { key: 'project', icon: '⌁' }, { key: 'feedback', icon: '↺' },
];
export const curriculumModules = [
  { key: 'speaking', icon: '✦' }, { key: 'delivery', icon: '◒' },
  { key: 'negotiation', icon: '◌' }, { key: 'diplomacy', icon: '◎' },
  { key: 'finance', icon: '◇' }, { key: 'business', icon: '↗' },
  { key: 'leadership', icon: '⌁' }, { key: 'showcase', icon: '☆' },
];
export const founderQualifications = ['crossCultural', 'embassy', 'forte', 'mun', 'recognition', 'experience', 'academicAi'].map(key => ({ key }));
export const teamRoles = ['curriculum', 'operations', 'outreach', 'impact'].map(key => ({ key }));

const makeTranslation = (x) => {
  const entries = (keys, pairs, build) => Object.fromEntries(keys.map((key, i) => [key, build(pairs[i])]));
  return {
    nav: entries(navigation.map(n => n.id), x.nav, v => v),
    common: entries(['join','joinProgram','exploreCurriculum','signUp','takeStep','ready','pilotNote','readMore','showLess','showAll','showFewer'], x.common, v => v),
    home: { ...entries(['eyebrow','subtitle','description','whatWeDoLabel','whatWeDo','whatWeDoText','impactLabel','impactTitle','impactText'], x.home, v => v), features: x.features.map(([title,text]) => ({title,text})) },
    program: {
      ...entries(['eyebrow','title','intro','overviewLabel','overviewTitle','overviewText','formatLabel','formatTitle','doLabel','doTitle','doText','showcaseLabel','showcaseTitle','showcaseText','showcaseQuote','scheduleNote'], x.program, v => v),
      details: entries(programDetails.map(d => d.key), x.details, ([label,value]) => ({label,value})),
      activities: x.activities,
    },
    curriculum: {
      ...entries(['eyebrow','title','subtitle','moduleLabel','moduleTitle','moduleText','outcomeLabel','outcomeTitle','outcomeText'], x.curriculum, v => v),
      modules: entries(curriculumModules.map(m => m.key), x.modules, ([title,text]) => ({title,text})),
    },
    about: {
      ...entries(['eyebrow','title','intro','founderLabel','founderRole','founderBio','backgroundLabel','backgroundTitle','teamLabel','teamTitle','teamText','responsibilityLabel'], x.about, v => v),
      qualifications: entries(founderQualifications.map(q => q.key), x.qualifications, v => v),
      team: entries(teamRoles.map(r => r.key), x.team, ([role,responsibilities]) => ({role,responsibilities})),
    },
    join: {
      ...entries(['eyebrow','title','intro','contactLabel','contactTitle','contactText','emailLabel','instagramLabel','applicationNote','interestButton','applyButton','formNote','benefitsLabel','requirementsLabel'], x.join, v => v),
      student: { title:x.student[0], text:x.student[1], requirements:x.student[2], benefits:x.student[3], subject:x.student[4] },
      instructor: { title:x.instructor[0], text:x.instructor[1], requirements:x.instructor[2], benefits:x.instructor[3], subject:x.instructor[4] },
    },
    footer: entries(['description','navigate','contact','note'], x.footer, v => v),
  };
};

const copy = {
  "en": {
    "nav": [
      "Home",
      "Program",
      "Curriculum",
      "About",
      "Join / Contact"
    ],
    "common": [
      "Join",
      "Join the Program",
      "Explore the Curriculum",
      "Explore Both Applications",
      "Get involved",
      "Ready to join Steppe Scholars?",
      "Free · Online · Ages 13–17 · Four weeks",
      "Read more",
      "Show less",
      "See all activities",
      "Show fewer activities"
    ],
    "home": [
      "A youth-led initiative for students in Kazakhstan",
      "Build your voice. Lead with confidence.",
      "A free four-week online program in public speaking, diplomacy, financial literacy, entrepreneurship and leadership. Learn in a supportive environment and put your skills into practice.",
      "What we teach",
      "Practical skills for school and beyond",
      "Learn skills that matter in school presentations, competitions like Model UN, interviews and the world of business.",
      "Our first cohort",
      "We're building our first cohort",
      "Student projects, feedback and program outcomes will be shared once the first cohort is complete, with permission."
    ],
    "features": [
      [
        "Public speaking",
        "Build clear arguments, use evidence, speak with confidence and respond to questions."
      ],
      [
        "Diplomacy & leadership",
        "Negotiate, solve problems in teams and practice Model UN-style discussion, resolutions and voting."
      ],
      [
        "Finance & entrepreneurship",
        "Work through realistic budgeting scenarios, turn ideas into business pitches and design a community solution."
      ]
    ],
    "program": [
      "The program",
      "Learn by putting ideas into practice.",
      "Four weeks of live workshops, activities, feedback and a final project.",
      "Program overview",
      "One program. Four weeks of practical skills.",
      "Every participant studies the full curriculum: public speaking, diplomacy and problem solving, finance and entrepreneurship, and leadership. Lessons are primarily in Russian with English-language elements. Basic English comprehension is needed, but fluent English and previous competition experience are not required.",
      "At a glance",
      "Free, online and interactive.",
      "What students do",
      "Learn, prepare, practice.",
      "Each session combines short instruction with guided preparation and practical activities. Students receive feedback and a clear rubric for assignments.",
      "Final showcase",
      "Present a solution that matters.",
      "Work in pairs to identify a community problem, use evidence and propose a realistic solution. Both students contribute to the presentation and explain how the idea could be put into action.",
      "Define the problem and audience. Support your solution with evidence, three concrete actions, resources, risks and a measure of success.",
      "Tentative first cohort: January 30–February 21, 2027. Saturday and Sunday, 17:00–18:30 Kazakhstan time (UTC+5). Final dates and joining details will be confirmed before the program begins."
    ],
    "details": [
      [
        "Format",
        "Live online workshops"
      ],
      [
        "Cost",
        "Free"
      ],
      [
        "Who can join",
        "Students aged 13–17 in Kazakhstan"
      ],
      [
        "Language",
        "Mainly Russian; basic English required"
      ],
      [
        "Duration",
        "4 weeks"
      ],
      [
        "Schedule",
        "8 weekend sessions · 12 live hours"
      ],
      [
        "Final project",
        "Paired community solution presentation"
      ],
      [
        "Certificate",
        "Attendance at 6 of 8 sessions; program-issued"
      ]
    ],
    "activities": [
      "Practice public speaking with preparation time and feedback",
      "Analyze strong and weak speeches; learn hooks, claims, evidence and conclusions",
      "Build confidence through voice, pacing, body language and delivery",
      "Negotiate and draft a group resolution; ask questions, present and vote",
      "Make a hypothetical budget and pitch a business idea",
      "Evaluate pitches and explain hypothetical investment decisions",
      "Complete a paired community problem-solving project"
    ],
    "curriculum": [
      "Learning by doing",
      "Curriculum",
      "Eight interactive sessions across four weeks. Everyone completes the same core program.",
      "Eight sessions",
      "What you'll learn",
      "Two sessions each weekend, with opportunities to practice, prepare and receive feedback.",
      "Learning outcomes",
      "Skills you can take into your next challenge",
      "Students practice persuasive communication, constructive questioning, negotiation, financial decision-making and presenting practical solutions. These skills are relevant to competitions, academic settings and business, not just classroom exercises."
    ],
    "modules": [
      [
        "Introductions & confidence",
        "Meet the group, understand the program and discover why communication matters. Start with short, manageable speaking exercises and practical confidence strategies."
      ],
      [
        "Speech preparation & delivery",
        "Compare strong and weak speeches. Learn topic selection, research, hooks, claims, evidence and conclusions, memorization and improvisation, and delivery through voice, cadence and body language. Practice preparing and presenting a speech."
      ],
      [
        "Negotiation & diplomacy",
        "Learn active listening, stakeholder interests and compromise. Work in groups to draft resolutions, choose sponsors, present, ask thoughtful questions and vote."
      ],
      [
        "Resolution review & problem solving",
        "Analyze why a resolution passed, identify improvements and apply diplomatic reasoning to new problems. Reflect on individual contributions, compromises and lessons learned."
      ],
      [
        "Financial literacy",
        "Explore budgeting, savings, risk and tradeoffs through a hypothetical personal finance scenario. Make and justify financial choices using a practical worksheet."
      ],
      [
        "Entrepreneurship & pitching",
        "Develop an idea, identify an audience, explain how it creates value and pitch it in one to two minutes. Vote on hypothetical investments and explain each decision."
      ],
      [
        "Leadership & community solutions",
        "Identify a real community problem, research its causes and design a solution in pairs. Build a clear plan with resources, risks, actions and success measures."
      ],
      [
        "Final showcase",
        "Present the team project with an even speaking split, answer questions and receive feedback. Reflect on what you learned and how you can apply it."
      ]
    ],
    "about": [
      "Our story",
      "Built by students, for students.",
      "Steppe Scholars is an independent youth-led initiative expanding access to practical education for students in Kazakhstan.",
      "Founder",
      "Founder & Director, Steppe Scholars",
      "Amir Kuanyshev is a Kazakh-American high school student in the United States with interests in international relations, finance and education. His experience in Model United Nations, public speaking and finance inspired him to create a free program where students in Kazakhstan can build practical skills and confidence.",
      "Background",
      "Experience behind the program",
      "The team",
      "Help build Steppe Scholars",
      "We are building a small founding team. Directors also teach and collaborate across areas; these are responsibilities, not confirmed appointments.",
      "Focus"
    ],
    "qualifications": [
      "Kazakh-American student with cross-cultural experience",
      "Experience with the Embassy of Kazakhstan in Washington, D.C.",
      "Internship experience at ForteBank",
      "Model United Nations mentor, committee chair and award recipient",
      "MUN conference experience and awards, including conferences at the University of Pennsylvania, William & Mary and Boston University",
      "Young Investors Society: company research and stock pitches",
      "First place in the ACTR Russian Olympiad in Virginia"
    ],
    "team": [
      [
        "Curriculum",
        "Develop lesson materials, coordinate instructor training and support teaching quality."
      ],
      [
        "Operations",
        "Coordinate schedules, online sessions, attendance and communication with participants."
      ],
      [
        "Outreach",
        "Connect with schools, students, instructors and potential community partners."
      ],
      [
        "Impact",
        "Organize feedback, track participation and learning outcomes, and document results accurately."
      ]
    ],
    "join": [
      "Applications",
      "Join Steppe Scholars",
      "Choose whether you want to participate as a student or contribute as an instructor.",
      "Stay in touch",
      "Contact us",
      "Students, parents, prospective instructors and community partners can contact us by email.",
      "Email",
      "Instagram",
      "Applications are being prepared. Email us to express interest and receive the application link when it opens.",
      "Express interest by email",
      "Open application",
      "The application opens in a new tab.",
      "What you'll gain",
      "Who should apply"
    ],
    "student": [
      "Student application",
      "Take part in all eight workshops, practice in a supportive group and complete a paired final project.",
      [
        "Ages 13–17, living in Kazakhstan",
        "Comfortable participating in Russian; basic English comprehension",
        "Available on weekends"
      ],
      [
        "Free practical education and feedback",
        "A final project to include in your portfolio",
        "Meet motivated peers and earn a program-issued attendance certificate (6 of 8 sessions)"
      ],
      "Steppe Scholars student application"
    ],
    "instructor": [
      "Instructor application",
      "Join a selective volunteer team and take an active role in teaching students. We welcome applicants with strong communication, reliability and an interest in leadership.",
      [
        "Submit a short introductory video (up to 60 seconds)",
        "Share relevant activities or accomplishments and an optional short response",
        "Able to teach mainly in Russian; basic English skills"
      ],
      [
        "Hands-on teaching and leadership experience",
        "Founder-led training and prepared lesson materials",
        "A program-issued instructor certificate after completing responsibilities",
        "Document your contributions for future applications and resumes"
      ],
      "Steppe Scholars instructor application"
    ],
    "footer": [
      "Free practical education for students in Kazakhstan.",
      "Explore",
      "Contact",
      "First cohort details are subject to confirmation."
    ]
  },
  "kk": {
    "nav": [
      "Басты бет",
      "Бағдарлама",
      "Оқу жоспары",
      "Біз туралы",
      "Қатысу / Байланыс"
    ],
    "common": [
      "Қатысу",
      "Бағдарламаға қатысу",
      "Оқу жоспарын қарау",
      "Қатысу нұсқалары",
      "Бізге қосылыңыз",
      "Steppe Scholars бағдарламасына қосылуға дайынсыз ба?",
      "Тегін · Онлайн · 13–17 жас · 4 апта",
      "Толығырақ",
      "Жинақтау",
      "Барлық тапсырманы көру",
      "Тізімді жинақтау"
    ],
    "home": [
      "Қазақстандағы оқушыларға арналған жастар бастамасы",
      "Сенімді сөйлеуді және көшбасшылықты үйреніңіз.",
      "Көпшілік алдында сөйлеу, дипломатия, қаржылық сауаттылық, кәсіпкерлік және көшбасшылық бойынша төрт апталық тегін онлайн бағдарлама. Білімді тәжірибеде қолданыңыз.",
      "Біз не үйретеміз",
      "Мектеп пен өмірге қажетті дағдылар",
      "Мектептегі таныстырылымдарда, БҰҰ моделі сияқты жарыстарда, сұхбаттарда және бизнесте пайдалы дағдылар.",
      "Алғашқы топ",
      "Алғашқы тобымызды жинап жатырмыз",
      "Алғашқы топ оқуын аяқтағаннан кейін қатысушылардың рұқсатымен жобалар, пікірлер және бағдарлама нәтижелері жарияланады."
    ],
    "features": [
      [
        "Көпшілік алдында сөйлеу",
        "Дәлелдерді құрастыру, деректерді қолдану, сенімді сөйлеу және сұрақтарға жауап беруді үйреніңіз."
      ],
      [
        "Дипломатия және көшбасшылық",
        "Келіссөз жүргізіңіз, топпен мәселе шешіңіз, БҰҰ моделі үлгісімен талқылау, қарар және дауыс беруге қатысыңыз."
      ],
      [
        "Қаржы және кәсіпкерлік",
        "Бюджет құрыңыз, бизнес идеяларды таныстырыңыз және қоғамдық мәселелердің шешімін әзірлеңіз."
      ]
    ],
    "program": [
      "Бағдарлама",
      "Идеяларды тәжірибеде қолдануды үйреніңіз.",
      "Төрт апта интерактивті сабақтар, тапсырмалар, кері байланыс және қорытынды жоба.",
      "Бағдарлама туралы",
      "Бір бағдарлама. Төрт апта тәжірибе.",
      "Барлық қатысушылар көпшілік алдында сөйлеуді, дипломатияны және мәселе шешуді, қаржы мен кәсіпкерлікті, көшбасшылықты үйренеді. Сабақтар негізінен орыс тілінде, ағылшын тілі элементтерімен өтеді. Ағылшын тілін базалық деңгейде түсіну қажет, бірақ еркін меңгеру және жарыс тәжірибесі міндетті емес.",
      "Қысқаша ақпарат",
      "Тегін, онлайн және интерактивті.",
      "Қатысушылар не істейді",
      "Үйреніңіз, дайындалыңыз, тәжірибе жасаңыз.",
      "Әр сабақ түсіндіру, дайындық уақыты және практикалық тапсырмаларды біріктіреді. Қатысушылар кері байланыс пен нақты бағалау критерийлерін алады.",
      "Қорытынды жоба",
      "Маңызды мәселенің шешімін ұсыныңыз.",
      "Жұппен қоғамдық мәселені анықтаңыз, дәлелдер жинап, нақты шешім ұсыныңыз. Екі қатысушы да сөйлеп, идеяны іске асыру жолын түсіндіреді.",
      "Мәселе мен аудиторияны анықтаңыз. Шешімді дәлелдеңіз, үш нақты әрекет, ресурстар, тәуекелдер және табыс көрсеткішін ұсыныңыз.",
      "Алғашқы топтың алдын ала мерзімі: 2027 жылғы 30 қаңтар – 21 ақпан. Сенбі және жексенбі, Қазақстан уақытымен 17:00–18:30 (UTC+5). Нақты кесте мен қосылу деректері бағдарлама басталғанға дейін расталады."
    ],
    "details": [
      [
        "Формат",
        "Тікелей онлайн сабақтар"
      ],
      [
        "Құны",
        "Тегін"
      ],
      [
        "Қатысушылар",
        "Қазақстандағы 13–17 жастағы оқушылар"
      ],
      [
        "Тіл",
        "Негізінен орыс тілі; базалық ағылшын қажет"
      ],
      [
        "Ұзақтығы",
        "4 апта"
      ],
      [
        "Кесте",
        "Демалыс күндері 8 сабақ · 12 сағат"
      ],
      [
        "Қорытынды жоба",
        "Мәселенің шешімін жұппен таныстыру"
      ],
      [
        "Сертификат",
        "8 сабақтың 6-на қатысу; Steppe Scholars сертификаты"
      ]
    ],
    "activities": [
      "Дайындық және кері байланыс арқылы көпшілік алдында сөйлеу",
      "Сәтті және әлсіз сөздерді талдау: кіріспе, тезис, дәлел және қорытынды",
      "Сенімділік, дауыс ырғағы, сөйлеу қарқыны және дене тілі",
      "Келіссөз жүргізу, қарар жазу, сұрақ қою, таныстыру және дауыс беру",
      "Шартты бюджет құру және бизнес идеяны таныстыру",
      "Бизнес идеяларды бағалау және шартты инвестициялық шешімді түсіндіру",
      "Жұппен қоғамдық мәселенің шешімін әзірлеу"
    ],
    "curriculum": [
      "Тәжірибе арқылы үйрену",
      "Оқу жоспары",
      "Төрт аптада сегіз интерактивті сабақ. Барлық қатысушылар ортақ бағдарламаны өтеді.",
      "Сегіз сабақ",
      "Сабақ мазмұны",
      "Әр демалыс күндері екі сабақ: дайындық, тәжірибе және кері байланыс.",
      "Оқу нәтижелері",
      "Жаңа мүмкіндіктерге қажетті дағдылар",
      "Қатысушылар сенімді коммуникация, сындарлы сұрақ қою, келіссөз жүргізу, қаржылық шешім қабылдау және практикалық идеяларды таныстыруды үйренеді. Бұл дағдылар жарыстарда, оқуда және бизнесте пайдалы."
    ],
    "modules": [
      [
        "Танысу және сенімділік",
        "Топпен танысыңыз, бағдарламаны және коммуникацияның маңызын түсініңіз. Қысқа жаттығулар мен қобалжуды жеңу тәсілдерінен бастаңыз."
      ],
      [
        "Сөз дайындау және сөйлеу",
        "Сәтті және әлсіз сөздерді салыстырыңыз. Тақырып таңдау, зерттеу, кіріспе, тезис, дәлел, қорытынды, жаттау, импровизация, дауыс ырғағы мен дене тілін үйреніңіз."
      ],
      [
        "Келіссөз және дипломатия",
        "Белсенді тыңдау, тараптардың мүдделері және ымыраны зерттеңіз. Топпен қарар жазып, таныстырушыларды таңдап, сұрақ қойып, дауыс беріңіз."
      ],
      [
        "Қарарларды талдау және мәселе шешу",
        "Қарардың неге қабылданғанын талқылаңыз, оны жетілдіріңіз және дипломатиялық ойлауды жаңа мәселелерге қолданыңыз. Өз үлесіңізді бағалаңыз."
      ],
      [
        "Қаржылық сауаттылық",
        "Шартты қаржылық жағдай арқылы бюджет, жинақ, тәуекел және балама шешімдерді зерттеңіз. Шешімдеріңізді негіздеңіз."
      ],
      [
        "Кәсіпкерлік және таныстырылым",
        "Идеяны әзірлеңіз, аудиторияны анықтаңыз, құндылығын түсіндіре отырып, бір-екі минутта таныстырыңыз. Шартты инвестиция бойынша дауыс беріп, таңдауыңызды түсіндіріңіз."
      ],
      [
        "Көшбасшылық және қоғамдық жобалар",
        "Нақты мәселені анықтап, себептерін зерттеңіз және жұппен шешім әзірлеңіз. Ресурстарды, тәуекелдерді, әрекеттер мен табыс өлшемдерін ескеріңіз."
      ],
      [
        "Қорытынды таныстырылым",
        "Топтық жобаны ұсынып, сөйлеу уақытын тең бөліңіз, сұрақтарға жауап беріңіз және кері байланыс алыңыз. Үйренген дағдыларды қолдану жолын талқылаңыз."
      ]
    ],
    "about": [
      "Біздің тарихымыз",
      "Оқушылар үшін оқушылар құрған бастама.",
      "Steppe Scholars — Қазақстандағы оқушылардың практикалық білімге қолжетімділігін кеңейтетін тәуелсіз жастар бастамасы.",
      "Негізін қалаушы",
      "Steppe Scholars негізін қалаушы және директоры",
      "Амир Қуанышев — АҚШ-та оқитын, халықаралық қатынастарға, қаржыға және білімге қызығатын қазақ-америкалық жоғары сынып оқушысы. БҰҰ моделі, көпшілік алдында сөйлеу және қаржы тәжірибесі оны Қазақстандағы оқушылар үшін тегін практикалық бағдарлама құруға шабыттандырды.",
      "Тәжірибе",
      "Бағдарламаның негізіндегі тәжірибе",
      "Команда",
      "Steppe Scholars дамуына үлес қосыңыз",
      "Біз шағын бастапқы команда құрып жатырмыз. Директорлар сабақ беріп, ортақ міндеттер бойынша бірлесіп жұмыс істейді. Төменде бекітілген тағайындаулар емес, жұмыс бағыттары көрсетілген.",
      "Бағыты"
    ],
    "qualifications": [
      "Мәдениетаралық тәжірибесі бар қазақ-америкалық оқушы",
      "Вашингтондағы Қазақстан елшілігімен жұмыс тәжірибесі",
      "ForteBank-та тағылымдама тәжірибесі",
      "БҰҰ моделі делегаттарының тәлімгері, комитет төрағасы және жүлдегері",
      "University of Pennsylvania, William & Mary және Boston University конференцияларын қоса алғанда, БҰҰ моделі тәжірибесі мен марапаттары",
      "Young Investors Society: компанияларды зерттеу және инвестициялық идеяларды таныстыру",
      "Вирджиния штатындағы ACTR орыс тілі олимпиадасында бірінші орын"
    ],
    "team": [
      [
        "Оқу бағдарламасы",
        "Сабақ материалдарын әзірлеу, оқытушыларды даярлауды үйлестіру және оқыту сапасын қолдау."
      ],
      [
        "Ұйымдастыру",
        "Кесте, онлайн сабақтар, қатысу және қатысушылармен байланыс."
      ],
      [
        "Байланыс және ақпарат тарату",
        "Мектептермен, оқушылармен, оқытушылармен және ықтимал серіктестермен байланысу."
      ],
      [
        "Нәтижелерді бағалау",
        "Кері байланыс жинау, қатысу мен оқу нәтижелерін бақылау және нақты құжаттау."
      ]
    ],
    "join": [
      "Қатысу",
      "Steppe Scholars бағдарламасына қосылыңыз",
      "Оқушы ретінде қатысуды немесе оқытушы ретінде үлес қосуды таңдаңыз.",
      "Байланыста болыңыз",
      "Байланыс",
      "Оқушылар, ата-аналар, болашақ оқытушылар және серіктестер бізге электрондық пошта арқылы жаза алады.",
      "Электрондық пошта",
      "Instagram",
      "Өтінім формалары дайындалып жатыр. Қызығушылық танытып, өтінім ашылғанда сілтеме алу үшін бізге жазыңыз.",
      "Электрондық пошта арқылы жазу",
      "Өтінімді ашу",
      "Өтінім жаңа қойындыда ашылады.",
      "Сіз не аласыз",
      "Қатысу талаптары"
    ],
    "student": [
      "Оқушы өтінімі",
      "Сегіз сабаққа қатысыңыз, топпен тәжірибе жасаңыз және жұппен қорытынды жоба әзірлеңіз.",
      [
        "13–17 жас, Қазақстанда тұру",
        "Орыс тілінде қатыса алу және ағылшын тілін базалық деңгейде түсіну",
        "Демалыс күндері сабаққа қатысу мүмкіндігі"
      ],
      [
        "Тегін практикалық білім және кері байланыс",
        "Портфолиоға қосуға болатын қорытынды жоба",
        "Мақсаттас құрдастар және 8 сабақтың 6-на қатысқаны үшін Steppe Scholars сертификаты"
      ],
      "Steppe Scholars: оқушы өтінімі"
    ],
    "instructor": [
      "Оқытушы өтінімі",
      "Іріктеу арқылы ерікті оқытушылар командасына қосылып, оқушыларға білім беріңіз. Біз жауапты, қарым-қатынас дағдылары бар және көшбасшылыққа қызығатын үміткерлерді іздейміз.",
      [
        "Өзіңіз туралы қысқа бейне (60 секундқа дейін)",
        "Жетістіктер мен іс-шаралар туралы ақпарат және міндетті емес қысқа жазбаша жауап",
        "Негізінен орыс тілінде сабақ бере алу; базалық ағылшын тілі"
      ],
      [
        "Оқыту және көшбасшылықтың практикалық тәжірибесі",
        "Негізін қалаушымен дайындық және дайын сабақ материалдары",
        "Міндеттерді аяқтағаннан кейін Steppe Scholars оқытушы сертификаты",
        "Болашақ өтінімдер мен түйіндемеге өз үлесіңізді құжаттау"
      ],
      "Steppe Scholars: оқытушы өтінімі"
    ],
    "footer": [
      "Қазақстандағы оқушыларға арналған тегін практикалық білім.",
      "Бөлімдер",
      "Байланыс",
      "Алғашқы топтың күндері нақтыланады."
    ]
  },
  "ru": {
    "nav": [
      "Главная",
      "Программа",
      "Учебный план",
      "О нас",
      "Участие / Контакты"
    ],
    "common": [
      "Участвовать",
      "Присоединиться к программе",
      "Учебный план",
      "Посмотреть варианты участия",
      "Присоединяйтесь",
      "Готовы присоединиться к Steppe Scholars?",
      "Бесплатно · Онлайн · 13–17 лет · 4 недели",
      "Подробнее",
      "Свернуть",
      "Все занятия",
      "Свернуть список"
    ],
    "home": [
      "Молодёжная инициатива для школьников Казахстана",
      "Учитесь говорить уверенно и быть лидером.",
      "Бесплатная четырёхнедельная онлайн-программа по публичным выступлениям, дипломатии, финансовой грамотности, предпринимательству и лидерству. Получайте знания и применяйте их на практике.",
      "Чему мы учим",
      "Практические навыки для школы и жизни",
      "Навыки, которые пригодятся на школьных презентациях, соревнованиях, таких как Модель ООН, собеседованиях и в бизнесе.",
      "Первый поток",
      "Мы готовим первый поток",
      "После завершения первого потока мы поделимся проектами участников, отзывами и результатами программы с их разрешения."
    ],
    "features": [
      [
        "Публичные выступления",
        "Учитесь строить аргументы, приводить доказательства, уверенно выступать и отвечать на вопросы."
      ],
      [
        "Дипломатия и лидерство",
        "Ведите переговоры, решайте задачи в командах, практикуйте дискуссии, резолюции и голосование в формате Модели ООН."
      ],
      [
        "Финансы и предпринимательство",
        "Решайте задачи по бюджетированию, представляйте бизнес-идеи и разрабатывайте решения общественных проблем."
      ]
    ],
    "program": [
      "Программа",
      "Учитесь применять идеи на практике.",
      "Четыре недели интерактивных занятий, практики, обратной связи и итоговый проект.",
      "О программе",
      "Одна программа. Четыре недели практики.",
      "Все участники изучают публичные выступления, дипломатию и решение проблем, финансы и предпринимательство, лидерство. Занятия проходят преимущественно на русском языке с элементами английского. Требуется базовое понимание английского, но свободное владение языком и опыт участия в соревнованиях не обязательны.",
      "Основная информация",
      "Бесплатно, онлайн и интерактивно.",
      "Чем занимаются участники",
      "Учитесь, готовьтесь, практикуйтесь.",
      "Каждое занятие сочетает объяснение материала, время на подготовку и практические задания. Участники получают обратную связь и понятные критерии оценки.",
      "Итоговый проект",
      "Представьте решение важной проблемы.",
      "Работая в парах, определите общественную проблему, найдите аргументы и предложите реалистичное решение. Оба участника выступают и объясняют, как реализовать идею.",
      "Определите проблему и аудиторию. Обоснуйте решение, предложите три конкретных действия, необходимые ресурсы, риски и критерии успеха.",
      "Предварительные даты первого потока: 30 января – 21 февраля 2027 года. Суббота и воскресенье, 17:00–18:30 по времени Казахстана (UTC+5). Окончательное расписание и данные для подключения будут подтверждены до начала программы."
    ],
    "details": [
      [
        "Формат",
        "Онлайн-занятия в реальном времени"
      ],
      [
        "Стоимость",
        "Бесплатно"
      ],
      [
        "Участники",
        "Школьники 13–17 лет в Казахстане"
      ],
      [
        "Язык",
        "Преимущественно русский; базовый английский"
      ],
      [
        "Продолжительность",
        "4 недели"
      ],
      [
        "Расписание",
        "8 занятий по выходным · 12 часов"
      ],
      [
        "Итоговый проект",
        "Презентация решения проблемы в парах"
      ],
      [
        "Сертификат",
        "За посещение 6 из 8 занятий; от Steppe Scholars"
      ]
    ],
    "activities": [
      "Публичные выступления с подготовкой и обратной связью",
      "Анализ удачных и неудачных выступлений: вступление, тезис, доказательства и заключение",
      "Развитие уверенности, интонации, темпа и языка тела",
      "Переговоры, составление резолюций, вопросы, презентации и голосование",
      "Составление условного бюджета и презентация бизнес-идеи",
      "Оценка бизнес-идей и обоснование условных инвестиционных решений",
      "Итоговый проект по решению общественной проблемы в парах"
    ],
    "curriculum": [
      "Учимся на практике",
      "Учебный план",
      "Восемь интерактивных занятий за четыре недели. Все участники проходят общую программу.",
      "Восемь занятий",
      "Чему вы научитесь",
      "Два занятия каждые выходные: подготовка, практика и обратная связь.",
      "Результаты обучения",
      "Навыки для новых возможностей",
      "Участники практикуют убедительную коммуникацию, конструктивные вопросы, переговоры, финансовые решения и презентацию практических идей. Эти навыки полезны на соревнованиях, в учёбе и бизнесе."
    ],
    "modules": [
      [
        "Знакомство и уверенность",
        "Познакомьтесь с группой, программой и значением коммуникации. Начните с коротких упражнений и практических способов справляться с волнением."
      ],
      [
        "Подготовка речи и выступление",
        "Сравните удачные и неудачные выступления. Изучите выбор темы, исследование, вступление, тезис, доказательства, заключение, запоминание и импровизацию, голос, темп и язык тела. Подготовьте и представьте речь."
      ],
      [
        "Переговоры и дипломатия",
        "Изучите активное слушание, интересы сторон и компромисс. В группах составьте резолюции, выберите авторов для представления, задайте вопросы и проголосуйте."
      ],
      [
        "Разбор резолюций и решение проблем",
        "Обсудите, почему резолюция была принята, найдите способы улучшения и примените дипломатическое мышление к новым задачам. Оцените личный вклад и компромиссы."
      ],
      [
        "Финансовая грамотность",
        "Разберите бюджет, сбережения, риски и альтернативные решения на примере условной финансовой ситуации. Обоснуйте свои решения."
      ],
      [
        "Предпринимательство и презентации",
        "Разработайте идею, определите аудиторию, объясните ценность и представьте её за одну-две минуты. Проголосуйте за условные инвестиции и обоснуйте выбор."
      ],
      [
        "Лидерство и общественные проекты",
        "Определите реальную проблему, исследуйте её причины и разработайте решение в парах. Учтите ресурсы, риски, действия и критерии успеха."
      ],
      [
        "Итоговая презентация",
        "Представьте командный проект с равным временем выступления, ответьте на вопросы и получите обратную связь. Обсудите, как применить полученные навыки."
      ]
    ],
    "about": [
      "Наша история",
      "Создано учениками для учеников.",
      "Steppe Scholars — независимая молодёжная инициатива, расширяющая доступ школьников Казахстана к практическому образованию.",
      "Основатель",
      "Основатель и директор Steppe Scholars",
      "Амир Куанышев — казахско-американский старшеклассник, который учится в США и интересуется международными отношениями, финансами и образованием. Опыт участия в Модели ООН, публичных выступлений и финансовых проектов вдохновил его создать бесплатную программу практических навыков для школьников Казахстана.",
      "Опыт",
      "Опыт, лежащий в основе программы",
      "Команда",
      "Помогите развивать Steppe Scholars",
      "Мы формируем небольшую команду. Директора также преподают и работают вместе над общими задачами. Ниже указаны направления работы, а не утверждённые назначения.",
      "Направление"
    ],
    "qualifications": [
      "Казахско-американский ученик с межкультурным опытом",
      "Опыт взаимодействия с Посольством Казахстана в Вашингтоне",
      "Стажировка в ForteBank",
      "Наставник делегатов, председатель комитета и призёр Модели ООН",
      "Опыт и награды на конференциях Модели ООН, включая конференции в University of Pennsylvania, William & Mary и Boston University",
      "Young Investors Society: анализ компаний и презентации инвестиционных идей",
      "Первое место на олимпиаде ACTR по русскому языку в штате Вирджиния"
    ],
    "team": [
      [
        "Учебная программа",
        "Разработка материалов, координация подготовки преподавателей и поддержка качества обучения."
      ],
      [
        "Организация",
        "Расписание, онлайн-занятия, посещаемость и связь с участниками."
      ],
      [
        "Связи и продвижение",
        "Взаимодействие со школами, учениками, преподавателями и потенциальными партнёрами."
      ],
      [
        "Оценка результатов",
        "Сбор обратной связи, учёт участия и результатов обучения, точное документирование."
      ]
    ],
    "join": [
      "Участие",
      "Присоединяйтесь к Steppe Scholars",
      "Выберите, хотите ли вы участвовать как ученик или преподаватель.",
      "Связь с нами",
      "Контакты",
      "Ученики, родители, будущие преподаватели и партнёры могут написать нам по электронной почте.",
      "Электронная почта",
      "Instagram",
      "Мы готовим формы заявок. Напишите нам, чтобы выразить интерес и получить ссылку после открытия приёма.",
      "Написать нам",
      "Открыть заявку",
      "Форма откроется в новой вкладке.",
      "Что вы получите",
      "Требования"
    ],
    "student": [
      "Заявка ученика",
      "Участвуйте во всех восьми занятиях, практикуйтесь в группе и подготовьте итоговый проект в паре.",
      [
        "Возраст 13–17 лет, проживание в Казахстане",
        "Уверенное общение на русском и базовое понимание английского",
        "Возможность посещать занятия по выходным"
      ],
      [
        "Бесплатное практическое обучение и обратная связь",
        "Итоговый проект для вашего портфолио",
        "Знакомство с мотивированными сверстниками и сертификат Steppe Scholars за посещение 6 из 8 занятий"
      ],
      "Steppe Scholars: заявка ученика"
    ],
    "instructor": [
      "Заявка преподавателя",
      "Пройдите отбор в команду волонтёров и принимайте активное участие в обучении школьников. Мы ищем ответственных кандидатов с хорошими коммуникативными навыками и интересом к лидерству.",
      [
        "Короткое видео о себе (до 60 секунд)",
        "Информация о достижениях и активностях, необязательный короткий письменный ответ",
        "Умение преподавать преимущественно на русском; базовый английский"
      ],
      [
        "Практический опыт преподавания и лидерства",
        "Подготовка с основателем и готовые учебные материалы",
        "Сертификат преподавателя Steppe Scholars после выполнения обязанностей",
        "Возможность документировать свой вклад для будущих заявок и резюме"
      ],
      "Steppe Scholars: заявка преподавателя"
    ],
    "footer": [
      "Бесплатное практическое образование для школьников Казахстана.",
      "Разделы",
      "Контакты",
      "Даты первого потока уточняются."
    ]
  }
};
export const translations = Object.fromEntries(Object.entries(copy).map(([language, text]) => [language, makeTranslation(text)]));
