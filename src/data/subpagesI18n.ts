import type { Locale } from "@/lib/types";

export interface SubpagesUiCopy {
  mobileBar: {
    call: string;
    whatsapp: string;
    book: string;
  };
  painWizard: {
    kicker: string;
    bullet1: string;
    bullet2Suffix: string;
    bullet3: string;
    exampleCaption: string;
    yourReport: string;
    painPicture: string;
    tapNext: string;
    chooseAnswer: string;
  };
  catalogAll: string;
  conditionsPage: {
    kicker: string;
    notSureCta: string;
    searchPlaceholder: string;
    categoryLabels: Record<string, string>;
  };
  proceduresPage: {
    kicker: string;
    searchPlaceholder: string;
    categoryLabels: Record<string, string>;
  };
  medicationsPage: {
    kicker: string;
    searchPlaceholder: string;
    categoryLabels: Record<string, string>;
  };
  educationPage: {
    subtitle: string;
    clearFilter: string;
    readArticle: string;
    categories: Record<string, { label: string; description: string }>;
  };
  clinicPage: {
    subtitle: string;
    address: string;
    hospitalNote: string;
    hours: string;
    closedNote: string;
    firstVisitSteps: { step: string; title: string; desc: string }[];
  };
  doctorPage: {
    qualificationsNotes: string[];
    expertiseSpineTitle: string;
    expertiseSpineItems: string[];
    expertiseBeyondTitle: string;
    expertiseBeyondItems: string[];
  };
}

export const SUBPAGES_UI: Record<Locale, SubpagesUiCopy> = {
  en: {
    mobileBar: { call: "Call Now", whatsapp: "WhatsApp", book: "Book" },
    painWizard: {
      kicker: "Interactive assessment · 2 minutes",
      bullet1: "Watch your pain appear on the body as you answer",
      bullet2Suffix: "simple questions, tap to answer",
      bullet3: "Get a personal report you can save or share with Dr. Shah",
      exampleCaption: "Example: lower back pain that shoots down the leg",
      yourReport: "Your report",
      painPicture: "Your pain picture",
      tapNext: "Tap Next to continue",
      chooseAnswer: "Choose an answer above",
    },
    catalogAll: "All",
    conditionsPage: {
      kicker: "Conditions we treat",
      notSureCta: "Not sure? Find your pain",
      searchPlaceholder: "Search conditions, e.g. sciatica",
      categoryLabels: {
        spine: "Spine & Back",
        nerve: "Nerve Pain",
        joint: "Joint Pain",
        chronic: "Chronic Pain",
        head: "Head & Face",
        "soft-tissue": "Soft Tissue",
      },
    },
    proceduresPage: {
      kicker: "Image-guided, minimally invasive",
      searchPlaceholder: "Search procedures, e.g. epidural",
      categoryLabels: {
        injection: "Injections",
        ablation: "Ablation",
        stimulation: "Neuromodulation",
        rehabilitation: "Rehabilitation",
      },
    },
    medicationsPage: {
      kicker: "Medicine guide",
      searchPlaceholder: "Search medicines",
      categoryLabels: {
        neuropathic: "Nerve pain medicines",
        nsaid: "Anti-inflammatories (NSAIDs)",
        "muscle-relaxant": "Muscle relaxants",
        topical: "Creams & patches",
      },
    },
    educationPage: {
      subtitle:
        "Evidence-based articles and resources to help you understand pain, its mechanisms, and treatment approaches.",
      clearFilter: "Show all articles",
      readArticle: "Read article",
      categories: {
        Spine: { label: "Spine", description: "Understanding spinal conditions, disc problems, and back pain." },
        "Nerve Pain": { label: "Nerve Pain", description: "Neuropathic pain mechanisms, nerve compression, and radiating pain." },
        "Joint Pain": { label: "Joint Pain", description: "Osteoarthritis, joint degeneration, and joint pain management." },
        "Chronic Pain": { label: "Chronic Pain", description: "Central sensitization, pain neuroscience, and living with chronic pain." },
        "Pain Procedures": { label: "Pain Procedures", description: "Interventional procedures, injections, and ablation techniques." },
        "Pain Medicines": { label: "Pain Medicines", description: "Medication education and pharmacological pain management." },
      },
    },
    clinicPage: {
      subtitle:
        "A calm, professional environment designed for comfortable consultation and advanced interventional procedures.",
      address: "319, Aai Mata Road, Parvat Patiya, Surat, Gujarat 395010",
      hospitalNote: "Interventional Spine & Pain Management Centre at Unity Hospital",
      hours: "Mon — Sat: 10:00 AM — 6:00 PM",
      closedNote: "Sunday & Public Holidays: Closed",
      firstVisitSteps: [
        { step: "01", title: "Listen", desc: "We hear your complete pain story without interruption." },
        { step: "02", title: "Assess", desc: "Comprehensive clinical examination and functional assessment." },
        { step: "03", title: "Understand", desc: "We explain what we've found using clear, accessible language." },
        { step: "04", title: "Explain", desc: "Detailed education about your condition and pain mechanisms." },
        { step: "05", title: "Plan", desc: "Collaborative treatment planning tailored to your goals." },
        { step: "06", title: "Treat", desc: "Evidence-based interventions delivered with precision." },
        { step: "07", title: "Follow-Up", desc: "Ongoing monitoring and adjustment for optimal outcomes." },
      ],
    },
    doctorPage: {
      qualificationsNotes: [
        "Specialization in Anaesthesiology and Acute/Critical Pain Care",
        "Fellowship recognizing clinical excellence in interventional pain medicine",
        "Comprehensive chronic pain medicine fellowship accredited by Maharashtra University of Health Sciences",
        "Specialized interventional training in multimodal pain care and regenerative therapies",
      ],
      expertiseSpineTitle: "Spine",
      expertiseSpineItems: [
        "Spinal pain (cervical, thoracic, lumbar)",
        "Sciatica and nerve root compression",
        "Facet joint pain and arthropathy",
        "Spinal stenosis management",
        "Sacroiliac joint dysfunction",
      ],
      expertiseBeyondTitle: "Procedures & beyond the spine",
      expertiseBeyondItems: [
        "Radiofrequency ablation procedures",
        "Fluoroscopy-guided injections",
        "Neuromodulation and spinal cord stimulation",
        "Complex Regional Pain Syndrome (CRPS)",
        "Knee and joint pain management",
      ],
    },
  },
  hi: {
    mobileBar: { call: "कॉल करें", whatsapp: "WhatsApp", book: "बुक करें" },
    painWizard: {
      kicker: "इंटरैक्टिव मूल्यांकन · 2 मिनट",
      bullet1: "जैसे-जैसे आप उत्तर देंगे, शरीर पर दर्द का चित्र देखें",
      bullet2Suffix: "सरल प्रश्न, बस टैप करके उत्तर दें",
      bullet3: "एक व्यक्तिगत रिपोर्ट पाएँ जिसे आप सेव या डॉ. शाह के साथ साझा कर सकते हैं",
      exampleCaption: "उदाहरण: कमर का निचला दर्द जो पैर तक जाता है",
      yourReport: "आपकी रिपोर्ट",
      painPicture: "आपके दर्द का चित्र",
      tapNext: "आगे बढ़ने के लिए 'अगला' दबाएँ",
      chooseAnswer: "ऊपर से कोई उत्तर चुनें",
    },
    catalogAll: "सभी",
    conditionsPage: {
      kicker: "जिन स्थितियों का हम इलाज करते हैं",
      notSureCta: "निश्चित नहीं? अपना दर्द पहचानें",
      searchPlaceholder: "स्थितियाँ खोजें, जैसे सायटिका",
      categoryLabels: {
        spine: "रीढ़ और कमर",
        nerve: "नसों का दर्द",
        joint: "जोड़ों का दर्द",
        chronic: "पुराना दर्द",
        head: "सिर और चेहरा",
        "soft-tissue": "मांसपेशी व ऊतक",
      },
    },
    proceduresPage: {
      kicker: "इमेज-गाइडेड, मिनिमली इनवेसिव",
      searchPlaceholder: "प्रक्रियाएँ खोजें, जैसे एपिड्यूरल",
      categoryLabels: {
        injection: "इंजेक्शन",
        ablation: "एब्लेशन (RFA)",
        stimulation: "न्यूरोमॉड्यूलेशन",
        rehabilitation: "पुनर्वास",
      },
    },
    medicationsPage: {
      kicker: "दवा मार्गदर्शिका",
      searchPlaceholder: "दवाएँ खोजें",
      categoryLabels: {
        neuropathic: "नसों के दर्द की दवाएँ",
        nsaid: "सूजन-रोधी (NSAIDs)",
        "muscle-relaxant": "मांसपेशी रिलैक्सेंट",
        topical: "क्रीम और पैच",
      },
    },
    educationPage: {
      subtitle: "दर्द, उसके कारणों और आधुनिक उपचार को समझने के लिए साक्ष्य-आधारित लेख और संसाधन।",
      clearFilter: "सभी लेख दिखाएँ",
      readArticle: "लेख पढ़ें",
      categories: {
        Spine: { label: "रीढ़ (Spine)", description: "रीढ़ की स्थितियों, स्लिप डिस्क और कमर दर्द को समझना।" },
        "Nerve Pain": { label: "नसों का दर्द", description: "न्यूरोपैथिक दर्द, नस दबना और फैलने वाला दर्द।" },
        "Joint Pain": { label: "जोड़ों का दर्द", description: "ऑस्टियोआर्थराइटिस, जोड़ों का घिसना और प्रबंधन।" },
        "Chronic Pain": { label: "पुराना दर्द", description: "सेंट्रल सेंसिटाइजेशन और पुराने दर्द का विज्ञान।" },
        "Pain Procedures": { label: "दर्द प्रक्रियाएँ", description: "इंटरवेंशनल प्रक्रियाएँ, इंजेक्शन और एब्लेशन तकनीक।" },
        "Pain Medicines": { label: "दर्द की दवाएँ", description: "दवाओं की जानकारी और सुरक्षित उपयोग।" },
      },
    },
    clinicPage: {
      subtitle: "आरामदायक परामर्श और उन्नत इंटरवेंशनल प्रक्रियाओं के लिए शांत, पेशेवर वातावरण।",
      address: "319, आई माता रोड, पर्वत पाटिया, सूरत, गुजरात 395010",
      hospitalNote: "यूनिटी हॉस्पिटल में इंटरवेंशनल स्पाइन और पेन मैनेजमेंट सेंटर",
      hours: "सोमवार — शनिवार: सुबह 10:00 — शाम 6:00",
      closedNote: "रविवार और सार्वजनिक अवकाश: बंद",
      firstVisitSteps: [
        { step: "01", title: "सुनना", desc: "हम बिना किसी रुकावट के आपकी पूरी दर्द की कहानी सुनते हैं।" },
        { step: "02", title: "जांच", desc: "संपूर्ण क्लिनिकल और कार्यात्मक परीक्षण।" },
        { step: "03", title: "समझना", desc: "सरल और स्पष्ट भाषा में जांच के निष्कर्ष समझाते हैं।" },
        { step: "04", title: "शिक्षा", desc: "आपकी स्थिति और दर्द के तंत्र की विस्तृत जानकारी।" },
        { step: "05", title: "योजना", desc: "आपके लक्ष्यों के अनुसार संयुक्त उपचार योजना।" },
        { step: "06", title: "उपचार", desc: "सटीकता के साथ साक्ष्य-आधारित इंटरवेंशनल देखभाल।" },
        { step: "07", title: "फॉलो-अप", desc: "सर्वोत्तम परिणामों के लिए निरंतर निगरानी।" },
      ],
    },
    doctorPage: {
      qualificationsNotes: [
        "एनेस्थिसियोलॉजी और एक्यूट/क्रिटिकल पेन केयर में विशेषज्ञता",
        "इंटरवेंशनल पेन मेडिसिन में क्लिनिकल उत्कृष्टता की फेलोशिप",
        "महाराष्ट्र यूनिवर्सिटी ऑफ हेल्थ साइंसेज (MUHS) से मान्यता प्राप्त क्रॉनिक पेन फेलोशिप",
        "मल्टीमॉडल पेन केयर और रीजेनरेटिव थेरेपी में विशेष प्रशिक्षण",
      ],
      expertiseSpineTitle: "रीढ़ (Spine)",
      expertiseSpineItems: [
        "रीढ़ का दर्द (गर्दन, ऊपरी पीठ, कमर)",
        "सायटिका और नस की जड़ पर दबाव",
        "फैसेट जॉइंट दर्द और आर्थ्रोपैथी",
        "स्पाइनल स्टेनोसिस प्रबंधन",
        "सैक्रोइलियक जॉइंट डिसफंक्शन",
      ],
      expertiseBeyondTitle: "प्रक्रियाएँ और अन्य विशेषज्ञता",
      expertiseBeyondItems: [
        "रेडियोफ्रीक्वेंसी एब्लेशन (RFA) प्रक्रियाएँ",
        "फ्लोरोस्कोपी-गाइडेड इंजेक्शन",
        "न्यूरोमॉड्यूलेशन और स्पाइनल कॉर्ड स्टिमुलेशन",
        "कॉम्प्लेक्स रीजनल पेन सिंड्रोम (CRPS)",
        "घुटने और जोड़ों के दर्द का प्रबंधन",
      ],
    },
  },
  mr: {
    mobileBar: { call: "कॉल करा", whatsapp: "WhatsApp", book: "बुक करा" },
    painWizard: {
      kicker: "संवादात्मक तपासणी · २ मिनिटे",
      bullet1: "तुम्ही उत्तरे देताना शरीरावर वेदनेचे चित्र पहा",
      bullet2Suffix: "सोपे प्रश्न, फक्त टॅप करून उत्तर द्या",
      bullet3: "डॉ. शाह यांच्यासोबत शेअर करता येईल असा वैयक्तिक अहवाल मिळवा",
      exampleCaption: "उदाहरण: कंबरेतून पायापर्यंत जाणारी वेदना",
      yourReport: "तुमचा अहवाल",
      painPicture: "तुमच्या वेदनेचे चित्र",
      tapNext: "पुढे जाण्यासाठी 'पुढे' दाबा",
      chooseAnswer: "वरीलपैकी एक उत्तर निवडा",
    },
    catalogAll: "सर्व",
    conditionsPage: {
      kicker: "ज्या स्थितींवर आम्ही उपचार करतो",
      notSureCta: "निश्चित नाही? तुमची वेदना शोधा",
      searchPlaceholder: "स्थिती शोधा, उदा. सायटिका",
      categoryLabels: {
        spine: "मणका आणि पाठ",
        nerve: "नसांची वेदना",
        joint: "सांधेदुखी",
        chronic: "जुनाट वेदना",
        head: "डोके आणि चेहरा",
        "soft-tissue": "स्नायू आणि ऊती",
      },
    },
    proceduresPage: {
      kicker: "इमेज-गाइडेड, मिनिमली इनव्हेसिव्ह",
      searchPlaceholder: "प्रक्रिया शोधा, उदा. एपिड्युरल",
      categoryLabels: {
        injection: "इंजेक्शन्स",
        ablation: "अ‍ॅब्लेशन (RFA)",
        stimulation: "न्यूरोमॉड्युलेशन",
        rehabilitation: "पुनर्वसन",
      },
    },
    medicationsPage: {
      kicker: "औषध मार्गदर्शिका",
      searchPlaceholder: "औषधे शोधा",
      categoryLabels: {
        neuropathic: "नसांच्या वेदनेची औषधे",
        nsaid: "दाह-विरोधी (NSAIDs)",
        "muscle-relaxant": "स्नायू शिथिल करणारी औषधे",
        topical: "क्रीम आणि पॅचेस",
      },
    },
    educationPage: {
      subtitle: "वेदना, त्यांची कारणे आणि आधुनिक उपचार समजून घेण्यासाठी पुरावा-आधारित लेख आणि माहिती.",
      clearFilter: "सर्व लेख पहा",
      readArticle: "लेख वाचा",
      categories: {
        Spine: { label: "मणका (Spine)", description: "मणक्याचे आजार, डिस्क समस्या आणि पाठदुखी समजून घेणे." },
        "Nerve Pain": { label: "नसांची वेदना", description: "न्यूरोपॅथिक वेदना, नस दबणे आणि पसरणारी वेदना." },
        "Joint Pain": { label: "सांधेदुखी", description: "ऑस्टियोआर्थरायटिस, सांध्यांची झीज आणि व्यवस्थापन." },
        "Chronic Pain": { label: "जुनाट वेदना", description: "सेंट्रल सेन्सिटायझेशन आणि जुनाट वेदनेचे शास्त्र." },
        "Pain Procedures": { label: "वेदना प्रक्रिया", description: "इंटरव्हेंशनल प्रक्रिया, इंजेक्शन्स आणि अ‍ॅब्लेशन तंत्र." },
        "Pain Medicines": { label: "वेदनेची औषधे", description: "औषधांची माहिती आणि सुरक्षित वापर." },
      },
    },
    clinicPage: {
      subtitle: "सोयीस्कर सल्लामसलत आणि प्रगत इंटरव्हेंशनल प्रक्रियांसाठी शांत, व्यावसायिक वातावरण.",
      address: "३१९, आई माता रोड, पर्वत पाटिया, सुरत, गुजरात ३९५०१०",
      hospitalNote: "युनिटी हॉस्पिटलमधील इंटरव्हेंशनल स्पाइन आणि पेन मॅनेजमेंट सेंटर",
      hours: "सोमवार — शनिवार: सकाळी १०:०० — संध्याकाळी ६:००",
      closedNote: "रविवार आणि सार्वजनिक सुट्ट्या: बंद",
      firstVisitSteps: [
        { step: "०१", title: "ऐकणे", desc: "आम्ही तुमची संपूर्ण वेदनेची कहाणी शांतपणे ऐकतो." },
        { step: "०२", title: "तपासणी", desc: "सखोल क्लिनिकल आणि कार्यक्षमता तपासणी." },
        { step: "०३", title: "समजून घेणे", desc: "सोप्या आणि स्पष्ट भाषेत निदान समजावून सांगणे." },
        { step: "०४", title: "शिक्षण", desc: "तुमच्या स्थितीची व वेदनेच्या कारणांची सविस्तर माहिती." },
        { step: "०५", title: "नियोजन", desc: "तुमच्या ध्येयांनुसार वैयक्तिक उपचार आराखडा." },
        { step: "०६", title: "उपचार", desc: "अचूकतेने पुरावा-आधारित इंटरव्हेंशनल उपचार." },
        { step: "०७", title: "फॉलो-अप", desc: "उत्तम परिणामांसाठी सातत्यपूर्ण देखरेख." },
      ],
    },
    doctorPage: {
      qualificationsNotes: [
        "अ‍ॅनेस्थेसिओलॉजी आणि अ‍ॅक्युट/क्रिटिकल पेन केअरमधील विशेष तज्ज्ञता",
        "इंटरव्हेंशनल पेन मेडिसिनमधील क्लिनिकल उत्कृष्टतेसाठी फेलोशिप",
        "महाराष्ट्र आरोग्य विज्ञान विद्यापीठाद्वारे (MUHS) मान्यताप्राप्त क्रॉनिक पेन फेलोशिप",
        "मल्टीमॉडल पेन केअर आणि रीजनरेटिव्ह थेरपीचे विशेष प्रशिक्षण",
      ],
      expertiseSpineTitle: "मणका (Spine)",
      expertiseSpineItems: [
        "मणक्याच्या वेदना (मान, वरची पाठ, कंबर)",
        "सायटिका आणि नसांच्या मुळांवरील दाब",
        "फॅसेट जॉइंट वेदना आणि आर्थ्रोपॅथी",
        "स्पाइनल स्टेनोसिस व्यवस्थापन",
        "सॅक्रोइलियाक जॉइंट डिसफंक्शन",
      ],
      expertiseBeyondTitle: "प्रक्रिया आणि इतर तज्ज्ञता",
      expertiseBeyondItems: [
        "रेडिओफ्रिक्वेन्सी अ‍ॅब्लेशन (RFA) प्रक्रिया",
        "फ्लोरोस्कोपी-गाइडेड इंजेक्शन्स",
        "न्यूरोमॉड्युलेशन आणि स्पायनल कॉर्ड स्टिम्युलेशन",
        "कॉम्प्लेक्स रीजनल पेन सिंड्रोम (CRPS)",
        "गुडघे आणि सांधेदुखीचे व्यवस्थापन",
      ],
    },
  },
  gu: {
    mobileBar: { call: "કૉલ કરો", whatsapp: "WhatsApp", book: "બુક કરો" },
    painWizard: {
      kicker: "ઇન્ટરેક્ટિવ મૂલ્યાંકન · ૨ મિનિટ",
      bullet1: "જેમ જેમ તમે જવાબ આપો તેમ શરીર પર દુખાવાનું ચિત્ર જુઓ",
      bullet2Suffix: "સરળ પ્રશ્નો, ફક્ત ટેપ કરીને જવાબ આપો",
      bullet3: "ડૉ. શાહ સાથે શેર કરી શકાય તેવો વ્યક્તિગત રિપોર્ટ મેળવો",
      exampleCaption: "ઉદાહરણ: કમરના નીચેના ભાગથી પગમાં જતો દુખાવો",
      yourReport: "તમારો રિપોર્ટ",
      painPicture: "તમારા દુખાવાનું ચિત્ર",
      tapNext: "આગળ વધવા માટે 'આગળ' દબાવો",
      chooseAnswer: "ઉપરથી કોઈ જવાબ પસંદ કરો",
    },
    catalogAll: "બધા",
    conditionsPage: {
      kicker: "જે સ્થિતિઓની અમે સારવાર કરીએ છીએ",
      notSureCta: "ખાતરી નથી? તમારો દુખાવો શોધો",
      searchPlaceholder: "સ્થિતિઓ શોધો, દા.ત. સાયટિકા",
      categoryLabels: {
        spine: "કરોડરજ્જુ અને કમર",
        nerve: "નસોનો દુખાવો",
        joint: "સાંધાનો દુખાવો",
        chronic: "લાંબા સમયનો દુખાવો",
        head: "માથું અને ચહેરો",
        "soft-tissue": "સ્નાયુ અને પેશી",
      },
    },
    proceduresPage: {
      kicker: "ઇમેજ-ગાઇડેડ, મિનિમલી ઇન્વેસિવ",
      searchPlaceholder: "પ્રક્રિયાઓ શોધો, દા.ત. એપિડ્યુરલ",
      categoryLabels: {
        injection: "ઇન્જેક્શન",
        ablation: "એબ્લેશન (RFA)",
        stimulation: "ન્યુરોમોડ્યુલેશન",
        rehabilitation: "પુનર્વસન",
      },
    },
    medicationsPage: {
      kicker: "દવા માર્ગદર્શિકા",
      searchPlaceholder: "દવાઓ શોધો",
      categoryLabels: {
        neuropathic: "નસોના દુખાવાની દવાઓ",
        nsaid: "સોજા-વિરોધી (NSAIDs)",
        "muscle-relaxant": "સ્નાયુ રિલેક્સન્ટ",
        topical: "ક્રીમ અને પેચ",
      },
    },
    educationPage: {
      subtitle: "દુખાવો, તેના કારણો અને આધુનિક સારવાર સમજવા માટે પુરાવા-આધારિત લેખો અને માહિતી.",
      clearFilter: "બધા લેખો જુઓ",
      readArticle: "લેખ વાંચો",
      categories: {
        Spine: { label: "કરોડરજ્જુ (Spine)", description: "કરોડરજ્જુની સ્થિતિઓ, ડિસ્ક સમસ્યાઓ અને કમરનો દુખાવો સમજવો." },
        "Nerve Pain": { label: "નસોનો દુખાવો", description: "ન્યુરોપેથિક દુખાવો, નસ દબાવી અને ફેલાતો દુખાવો." },
        "Joint Pain": { label: "સાંધાનો દુખાવો", description: "ઓસ્ટિઓઆર્થરાઇટિસ, સાંધાનો ઘસારો અને સંભાળ." },
        "Chronic Pain": { label: "લાંબા સમયનો દુખાવો", description: "સેન્ટ્રલ સેન્સિટાઇઝેશન અને દુખાવાનું વિજ્ઞાન." },
        "Pain Procedures": { label: "દુખાવાની પ્રક્રિયાઓ", description: "ઇન્ટરવેન્શનલ પ્રક્રિયાઓ, ઇન્જેક્શન અને એબ્લેશન." },
        "Pain Medicines": { label: "દુખાવાની દવાઓ", description: "દવાઓની સમજ અને સુરક્ષિત ઉપયોગ." },
      },
    },
    clinicPage: {
      subtitle: "આરામદાયક પરામર્શ અને અદ્યતન ઇન્ટરવેન્શનલ પ્રક્રિયાઓ માટે શાંત, વ્યાવસાયિક વાતાવરણ.",
      address: "૩૧૯, આઈ માતા રોડ, પર્વત પાટિયા, સુરત, ગુજરાત ૩૯૫૦૧૦",
      hospitalNote: "યુનિટી હોસ્પિટલમાં ઇન્ટરવેન્શનલ સ્પાઇન અને પેઇન મેનેજમેન્ટ સેન્ટર",
      hours: "સોમવાર — શનિવાર: સવારે ૧૦:૦૦ — સાંજે ૬:૦૦",
      closedNote: "રવિવાર અને જાહેર રજાઓ: બંધ",
      firstVisitSteps: [
        { step: "૦૧", title: "સાંભળવું", desc: "અમે કોઈ પણ અડચણ વગર તમારી સંપૂર્ણ દુખાવાની વાત સાંભળીએ છીએ." },
        { step: "૦૨", title: "તપાસ", desc: "સંપૂર્ણ ક્લિનિકલ અને કાર્યક્ષમતા તપાસ." },
        { step: "૦૩", title: "સમજવું", desc: "સરળ અને સ્પષ્ટ ભાષામાં તપાસના તારણો સમજાવીએ છીએ." },
        { step: "૦૪", title: "શિક્ષણ", desc: "તમારી સ્થિતિ અને દુખાવાના કારણોની વિગતવાર સમજ." },
        { step: "૦૫", title: "આયોજન", desc: "તમારા લક્ષ્યો મુજબ વ્યક્તિગત સારવાર યોજના." },
        { step: "૦૬", title: "સારવાર", desc: "ચોકસાઈપૂર્વક પુરાવા-આધારિત ઇન્ટરવેન્શનલ સારવાર." },
        { step: "૦૭", title: "ફોલો-અપ", desc: "શ્રેષ્ઠ પરિણામો માટે સતત દેખરેખ." },
      ],
    },
    doctorPage: {
      qualificationsNotes: [
        "એનેસ્થેસિયોલોજી અને એક્યુટ/ક્રિટિકલ પેઇન કેરમાં વિશેષતા",
        "ઇન્ટરવેન્શનલ પેઇન મેડિસિનમાં ક્લિનિકલ શ્રેષ્ઠતા માટે ફેલોશિપ",
        "મહારાષ્ટ્ર યુનિવર્સિટી ઓફ હેલ્થ સાયન્સિસ (MUHS) દ્વારા માન્ય ક્રોનિક પેઇન ફેલોશિપ",
        "મલ્ટિમોડલ પેઇન કેર અને રીજનરેટિવ થેરાપીમાં વિશેષ તાલીમ",
      ],
      expertiseSpineTitle: "કરોડરજ્જુ (Spine)",
      expertiseSpineItems: [
        "કરોડરજ્જુનો દુખાવો (ગરદન, પીઠ, કમર)",
        "સાયટિકા અને નસના મૂળ પર દબાણ",
        "ફેસેટ જોઇન્ટ દુખાવો અને આર્થ્રોપથી",
        "સ્પાઇનલ સ્ટેનોસિસ વ્યવસ્થાપન",
        "સેક્રોઇલિયાક જોઇન્ટ ડિસફંક્શન",
      ],
      expertiseBeyondTitle: "પ્રક્રિયાઓ અને અન્ય વિશેષતા",
      expertiseBeyondItems: [
        "રેડિયોફ્રીક્વન્સી એબ્લેશન (RFA) પ્રક્રિયાઓ",
        "ફ્લોરોસ્કોપી-ગાઇડેડ ઇન્જેક્શન",
        "ન્યુરોમોડ્યુલેશન અને સ્પાઇનલ કોર્ડ સ્ટિમ્યુલેશન",
        "કોમ્પ્લેક્સ રીજનલ પેઇન સિન્ડ્રોમ (CRPS)",
        "ઘૂંટણ અને સાંધાના દુખાવાની સંભાળ",
      ],
    },
  },
};
