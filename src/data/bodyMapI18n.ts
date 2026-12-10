import type { Locale } from "@/lib/types";

export interface BodyMapUiCopy {
  title: string;
  subtitle: string;
  front: string;
  back: string;
  tapHint: string;
  selectHint: string;
  commonConditions: string;
  clinicalMechanisms: string;
  relevantNerves: string;
  spinalLevels: string;
  manualModeHint: string;
  autoModeHint: string;
  radiateNotes: {
    back: string;
    neck: string;
    hip: string;
  };
}

export interface LocalizedRegionContent {
  label: string;
  conditions: string[];
  mechanisms: string[];
  nerves: string[];
}

export const BODY_MAP_UI: Record<Locale, BodyMapUiCopy> = {
  en: {
    title: "Where Does It Hurt?",
    subtitle:
      "Select a body region to explore common pain causes, symptoms, safe self-care, and when to seek medical evaluation. Educational information — not a diagnosis.",
    front: "Front",
    back: "Back",
    tapHint: "Tap a point to explore",
    selectHint: "Select a point on the body, or choose an area above",
    commonConditions: "Common Conditions",
    clinicalMechanisms: "Clinical Mechanisms",
    relevantNerves: "Relevant Nerves",
    spinalLevels: "Spinal Levels",
    manualModeHint: "Manual mode • Auto-resumes after 1 min inactivity",
    autoModeHint: "Auto-preview • Tap any region to pause & listen",
    radiateNotes: {
      back: "Pain from the lower back can travel down the leg. This is called sciatica.",
      neck: "Pain from the neck can travel down the arm into the hand.",
      hip: "Pain from the sacroiliac joint is often felt in the buttock and upper thigh.",
    },
  },
  hi: {
    title: "आपको कहाँ दर्द हो रहा है?",
    subtitle:
      "दर्द के सामान्य कारण, लक्षण, सुरक्षित देखभाल और डॉक्टर से सलाह लेने का समय जानने के लिए शरीर का कोई भी भाग चुनें। यह केवल शैक्षिक जानकारी है — चिकित्सा निदान नहीं।",
    front: "आगे (Front)",
    back: "पीछे (Back)",
    tapHint: "जानने के लिए किसी बिंदु पर टैप करें",
    selectHint: "शरीर पर किसी बिंदु को चुनें या ऊपर से क्षेत्र चुनें",
    commonConditions: "सामान्य स्थितियाँ",
    clinicalMechanisms: "दर्द के संभावित कारण (Clinical Mechanisms)",
    relevantNerves: "संबंधित नसें",
    spinalLevels: "रीढ़ के स्तर (Spinal Levels)",
    manualModeHint: "मैनुअल मोड • 1 मिनट निष्क्रियता के बाद ऑटो-चक्र फिर शुरू होगा",
    autoModeHint: "ऑटो-प्रीव्यू • रोकने और सुनने के लिए किसी भी भाग पर टैप करें",
    radiateNotes: {
      back: "कमर के निचले हिस्से का दर्द पैर तक नीचे जा सकता है। इसे सायटिका (Sciatica) कहा जाता है।",
      neck: "गर्दन का दर्द बांह से होते हुए हाथ तक जा सकता है।",
      hip: "सैक्रोइलियक जोड़ (SI Joint) का दर्द अक्सर कूल्हे और ऊपरी जांघ में महसूस होता है।",
    },
  },
  mr: {
    title: "तुम्हाला कुठे दुखत आहे?",
    subtitle:
      "वेदनेची सामान्य कारणे, लक्षणे, सुरक्षित काळजी आणि वैद्यकीय सल्ला कधी घ्यावा हे जाणून घेण्यासाठी शरीराचा भाग निवडा. ही केवळ शैक्षणिक माहिती आहे — वैद्यकीय निदान नाही.",
    front: "समोर (Front)",
    back: "मागे (Back)",
    tapHint: "माहितीसाठी बिंदूवर टॅप करा",
    selectHint: "शरीरावरील बिंदू निवडा किंवा वरील भाग निवडा",
    commonConditions: "सामान्य स्थिती",
    clinicalMechanisms: "वेदनेची कारणे (Clinical Mechanisms)",
    relevantNerves: "संबंधित नसा",
    spinalLevels: "मणक्याचे स्तर (Spinal Levels)",
    manualModeHint: "मॅन्युअल मोड • १ मिनिट निष्क्रियतेनंतर ऑटो-चक्र पुन्हा सुरू होईल",
    autoModeHint: "ऑटो-प्रीव्ह्यू • थांबवून ऐकण्यासाठी कोणत्याही भागावर टॅप करा",
    radiateNotes: {
      back: "कंबरेच्या खालच्या भागातील वेदना पायापर्यंत पसरू शकतात. याला सायटिका (Sciatica) म्हणतात.",
      neck: "मानेतील वेदना हातापासून मनगटापर्यंत जाऊ शकतात.",
      hip: "सॅक्रोइलियाक सांध्याचे (SI Joint) दुखणे अनेकदा नितंब आणि मांडीच्या वरच्या भागात जाणवते.",
    },
  },
  gu: {
    title: "તમને ક્યાં દુખાવો છે?",
    subtitle:
      "દુખાવાના સામાન્ય કારણો, લક્ષણો, સુરક્ષિત સંભાળ અને તબીબી સલાહ ક્યારે લેવી તે સમજવા શરીરનો કોઈ પણ ભાગ પસંદ કરો. આ માત્ર શૈક્ષણિક માહિતી છે — નિદાન નથી.",
    front: "આગળ (Front)",
    back: "પાછળ (Back)",
    tapHint: "જાણવા માટે કોઈ પણ બિંદુ પર ટેપ કરો",
    selectHint: "શરીર પર કોઈ બિંદુ પસંદ કરો અથવા ઉપરથી વિસ્તાર પસંદ કરો",
    commonConditions: "સામાન્ય સ્થિતિઓ",
    clinicalMechanisms: "દુખાવાના કારણો (Clinical Mechanisms)",
    relevantNerves: "સંબંધિત નસો",
    spinalLevels: "કરોડરજ્જુના સ્તર (Spinal Levels)",
    manualModeHint: "મેન્યુઅલ મોડ • 1 મિનિટ નિષ્ક્રિયતા પછી ઓટો-ચક્ર ફરી શરૂ થશે",
    autoModeHint: "ઓટો-પ્રીવ્યુ • રોકવા અને સાંભળવા કોઈ પણ ભાગ પર ટેપ કરો",
    radiateNotes: {
      back: "કમરના નીચેના ભાગનો દુખાવો પગ સુધી નીચે જઈ શકે છે. તેને સાયટિકા (Sciatica) કહેવાય છે.",
      neck: "ગરદનનો દુખાવો હાથથી કાંડા સુધી નીચે જઈ શકે છે.",
      hip: "સેક્રોઇલિયાક સાંધાનો (SI Joint) દુખાવો ઘણીવાર નિતંબ અને સાથળના ઉપરના ભાગમાં અનુભવાય છે.",
    },
  },
};

export const BODY_MAP_REGIONS_I18N: Record<
  string,
  Record<Locale, LocalizedRegionContent>
> = {
  head: {
    en: {
      label: "Head & Face",
      conditions: ["Trigeminal Neuralgia", "Migraine", "Tension Headache", "Cluster Headache"],
      mechanisms: [
        "Cranial nerve V irritation",
        "Cerebrovascular changes",
        "Myofascial trigger points in temporalis, masseter",
        "Trigeminal ganglion compression",
      ],
      nerves: ["Trigeminal nerve (CN V)", "Facial nerve (CN VII)"],
    },
    hi: {
      label: "सिर और चेहरा",
      conditions: [
        "ट्राइजेमिनल न्यूराल्जिया (Trigeminal Neuralgia)",
        "माइग्रेन (Migraine)",
        "तनाव सिरदर्द (Tension Headache)",
        "क्लस्टर हेडेक (Cluster Headache)",
      ],
      mechanisms: [
        "चेहरे की क्रेनियल नर्व V (CN V) में जलन",
        "रक्त वाहिकाओं (Cerebrovascular) में बदलाव",
        "जबड़े व कनपटी की मांसपेशियों में ट्रिगर पॉइंट्स",
        "ट्राइजेमिनल गैंग्लियन पर दबाव",
      ],
      nerves: ["ट्राइजेमिनल नर्व (CN V)", "फेशियल नर्व (CN VII)"],
    },
    mr: {
      label: "डोके आणि चेहरा",
      conditions: [
        "ट्रायजेमिनल न्यूराल्जिया (Trigeminal Neuralgia)",
        "मायग्रेन (Migraine)",
        "ताणतणावाची डोकेदुखी (Tension Headache)",
        "क्लस्टर हेडेक (Cluster Headache)",
      ],
      mechanisms: [
        "चेहऱ्याच्या क्रॅनियल नर्व्ह V (CN V) ची जळजळ",
        "रक्तवाहिन्यांमधील (Cerebrovascular) बदल",
        "जबडा व कानशिलेच्या स्नायूंमधील ट्रिगर पॉइंट्स",
        "ट्रायजेमिनल गँग्लियनवरील दाब",
      ],
      nerves: ["ट्रायजेमिनल नर्व्ह (CN V)", "फेशियल नर्व्ह (CN VII)"],
    },
    gu: {
      label: "માથું અને ચહેરો",
      conditions: [
        "ટ્રાઇજેમિનલ ન્યુરાલ્જિયા (Trigeminal Neuralgia)",
        "માઇગ્રેન (Migraine)",
        "તણાવનો માથાનો દુખાવો (Tension Headache)",
        "ક્લસ્ટર હેડેક (Cluster Headache)",
      ],
      mechanisms: [
        "ચહેરાની ક્રેનિયલ નર્વ V (CN V) માં બળતરા",
        "રક્તવાહિનીઓમાં (Cerebrovascular) ફેરફારો",
        "જડબા અને લમણાના સ્નાયુઓમાં ટ્રિગર પોઇન્ટ્સ",
        "ટ્રાઇજેમિનલ ગેંગ્લિયન પર દબાણ",
      ],
      nerves: ["ટ્રાઇજેમિનલ નર્વ (CN V)", "ફેશિયલ નર્વ (CN VII)"],
    },
  },
  neck: {
    en: {
      label: "Neck & Cervical",
      conditions: ["Cervical Radiculopathy", "Cervical Spondylosis", "Whiplash", "Thoracic Outlet Syndrome"],
      mechanisms: [
        "Cervical disc herniation compressing nerve roots",
        "Facet joint arthropathy",
        "Foraminal stenosis",
        "Muscle spasm and myofascial pain",
      ],
      nerves: ["Cervical nerve roots C3-C8", "Dorsal scapular nerve"],
    },
    hi: {
      label: "गर्दन और सर्वाइकल",
      conditions: [
        "सर्वाइकल रेडिकुलोपैथी (Cervical Radiculopathy)",
        "सर्वाइकल स्पोंडिलोसिस (Cervical Spondylosis)",
        "व्हिपलैश (Whiplash)",
        "थोरेसिक आउटलेट सिंड्रोम (Thoracic Outlet Syndrome)",
      ],
      mechanisms: [
        "सर्वाइकल डिस्क हर्नियेशन से नसों पर दबाव",
        "फैसेट जॉइंट आर्थ्रोपैथी (जोड़ों का घिसना)",
        "फोरामिनल स्टेनोसिस (नस का मार्ग संकुचित होना)",
        "मांसपेशियों में ऐंठन और मायोफेशियल दर्द",
      ],
      nerves: ["सर्वाइकल नर्व रूट्स C3-C8", "डॉर्सल स्कैपुलर नर्व"],
    },
    mr: {
      label: "मान आणि सर्व्हायकल",
      conditions: [
        "सर्व्हायकल रॅडिक्युलोपॅथी (Cervical Radiculopathy)",
        "सर्व्हायकल स्पॉन्डिलोसिस (Cervical Spondylosis)",
        "व्हिप्लॅश (Whiplash)",
        "थोरॅसिक आऊटलेट सिंड्रोम (Thoracic Outlet Syndrome)",
      ],
      mechanisms: [
        "सर्व्हायकल डिस्क हर्निएशनमुळे नसांवर दाब",
        "फॅसेट जॉइंट आर्थ्रोपॅथी (सांध्यांची झीज)",
        "फोरामिनल स्टेनोसिस (नसेचा मार्ग अरुंद होणे)",
        "स्नायूंमधील ताण आणि मायोफेशियल वेदना",
      ],
      nerves: ["सर्व्हायकल नर्व्ह रूट्स C3-C8", "डॉर्सल स्कॅप्युलर नर्व्ह"],
    },
    gu: {
      label: "ગરદન અને સર્વાઇકલ",
      conditions: [
        "સર્વાઇકલ રેડિક્યુલોપેથી (Cervical Radiculopathy)",
        "સર્વાઇકલ સ્પોન્ડિલોસિસ (Cervical Spondylosis)",
        "વ્હિપલેશ (Whiplash)",
        "થોરેસિક આઉટલેટ સિન્ડ્રોમ (Thoracic Outlet Syndrome)",
      ],
      mechanisms: [
        "સર્વાઇકલ ડિસ્ક હર્નિએશનથી નસો પર દબાણ",
        "ફેસેટ જોઇન્ટ આર્થ્રોપથી (સાંધાનો ઘસારો)",
        "ફોરામિનલ સ્ટેનોસિસ (નસનો માર્ગ સાંકડો થવો)",
        "સ્નાયુઓમાં ખેંચાણ અને માયોફેશિયલ દુખાવો",
      ],
      nerves: ["સર્વાઇકલ નર્વ રૂટ્સ C3-C8", "ડોર્સલ સ્કેપ્યુલર નર્વ"],
    },
  },
  shoulder: {
    en: {
      label: "Shoulder",
      conditions: ["Rotator Cuff Tendinopathy", "Frozen Shoulder", "Shoulder Impingement", "AC Joint Arthropathy"],
      mechanisms: [
        "Subacromial impingement",
        "Rotator cuff tendon degeneration",
        "Adhesive capsulitis",
        "Glenohumeral joint inflammation",
      ],
      nerves: ["Suprascapular nerve", "Axillary nerve"],
    },
    hi: {
      label: "कंधा",
      conditions: [
        "रोटेटर कफ टेंडिनोपैथी (Rotator Cuff Tendinopathy)",
        "फ्रोज़न शोल्डर (Frozen Shoulder)",
        "शोल्डर इम्पिंजमेंट (Shoulder Impingement)",
        "एसी जॉइंट आर्थ्रोपैथी (AC Joint Arthropathy)",
      ],
      mechanisms: [
        "सबएक्रोमियल इम्पिंजमेंट (टेंडन में रगड़)",
        "रोटेटर कफ टेंडन में घिसाव",
        "एडहेसिव कैप्सुलाइटिस (कंधे की झिल्ली में जकड़न)",
        "ग्लेनोह्यूमरल जोड़ में सूजन",
      ],
      nerves: ["सुप्रास्कैपुलर नर्व (Suprascapular)", "एक्सिलरी नर्व (Axillary)"],
    },
    mr: {
      label: "खांदा",
      conditions: [
        "रोटेटर कफ टेंडिनोपॅथी (Rotator Cuff Tendinopathy)",
        "फ्रोझन शोल्डर (Frozen Shoulder)",
        "शोल्डर इम्पिंजमेंट (Shoulder Impingement)",
        "एसी जॉइंट आर्थ्रोपॅथी (AC Joint Arthropathy)",
      ],
      mechanisms: [
        "सबअ‍ॅक्रोमियल इम्पिंजमेंट (टेंडनचे घर्षण)",
        "रोटेटर कफ टेंडनची झीज",
        "अ‍ॅडेसिव्ह कॅप्सुलायटिस (खांद्याचा ताठरपणा)",
        "ग्लेनोह्यूमरल सांध्याची सूज",
      ],
      nerves: ["सुप्रास्कॅप्युलर नर्व्ह", "अ‍ॅक्सिलरी नर्व्ह"],
    },
    gu: {
      label: "ખભો",
      conditions: [
        "રોટેટર કફ ટેન્ડિનોપથી (Rotator Cuff Tendinopathy)",
        "ફ્રોઝન શોલ્ડર (Frozen Shoulder)",
        "શોલ્ડર ઇમ્પિન્જમેન્ટ (Shoulder Impingement)",
        "એસી જોઇન્ટ આર્થ્રોપથી (AC Joint Arthropathy)",
      ],
      mechanisms: [
        "સબએક્રોમિયલ ઇમ્પિન્જમેન્ટ (ટેન્ડનમાં ઘર્ષણ)",
        "રોટેટર કફ ટેન્ડનનો ઘસારો",
        "એડહેસિવ કેપ્સ્યુલાઇટિસ (ખભાની જકડાઈ જવાની તકલીફ)",
        "ગ્લેનોહ્યુમરલ સાંધામાં સોજો",
      ],
      nerves: ["સુપ્રાસ્કેપ્યુલર નર્વ", "એક્ઝિલરી નર્વ"],
    },
  },
  arm: {
    en: {
      label: "Arm & Elbow",
      conditions: ["Lateral Epicondylitis", "Medial Epicondylitis", "Cubital Tunnel Syndrome", "Bicipital Tendinopathy"],
      mechanisms: [
        "Repetitive strain injury",
        "Tendon micro-tears",
        "Nerve entrapment",
        "Lateral/medial epicondyle inflammation",
      ],
      nerves: ["Radial nerve", "Ulnar nerve", "Median nerve"],
    },
    hi: {
      label: "बांह और कोहनी",
      conditions: [
        "टेनिस एल्बो (Lateral Epicondylitis)",
        "गोल्फर एल्बो (Medial Epicondylitis)",
        "क्यूबिटल टनल सिंड्रोम (Cubital Tunnel Syndrome)",
        "बाइसिपिटल टेंडिनोपैथी (Bicipital Tendinopathy)",
      ],
      mechanisms: [
        "बार-बार उपयोग से होने वाला खिंचाव (Repetitive strain)",
        "टेंडन में सूक्ष्म चोट (Micro-tears)",
        "कोहनी के पास नस का दबना",
        "कोहनी की हड्डी के उभार पर सूजन",
      ],
      nerves: ["रेडियल नर्व", "अलनर नर्व", "मीडियन नर्व"],
    },
    mr: {
      label: "हात आणि कोपर",
      conditions: [
        "टेनिस एल्बो (Lateral Epicondylitis)",
        "गोल्फर एल्बो (Medial Epicondylitis)",
        "क्यूबिटल टनेल सिंड्रोम (Cubital Tunnel Syndrome)",
        "बायसिपिटल टेंडिनोपॅथी (Bicipital Tendinopathy)",
      ],
      mechanisms: [
        "वारंवार कामामुळे येणारा ताण",
        "टेंडनमधील सूक्ष्म इजा",
        "नस दबणे (Nerve entrapment)",
        "कोपराच्या सांध्याभोवती सूज",
      ],
      nerves: ["रेडियल नर्व्ह", "अल्नर नर्व्ह", "मीडियन नर्व्ह"],
    },
    gu: {
      label: "હાથ અને કોણી",
      conditions: [
        "ટેનિસ એલ્બો (Lateral Epicondylitis)",
        "ગોલ્ફર એલ્બો (Medial Epicondylitis)",
        "ક્યુબિટલ ટનલ સિન્ડ્રોમ (Cubital Tunnel Syndrome)",
        "બાઇસિપિટલ ટેન્ડિનોપથી (Bicipital Tendinopathy)",
      ],
      mechanisms: [
        "વારંવારના ઉપયોગથી થતો તાણ",
        "ટેન્ડનમાં સૂક્ષ્મ ઈજા",
        "નસ દબાવી (Nerve entrapment)",
        "કોણીના હાડકા પાસે સોજો",
      ],
      nerves: ["રેડિયલ નર્વ", "અલ્નર નર્વ", "મીડિયન નર્વ"],
    },
  },
  hand: {
    en: {
      label: "Hand & Wrist",
      conditions: ["Carpal Tunnel Syndrome", "De Quervain's Tenosynovitis", "Trigger Finger", "Dupuytren's Contracture"],
      mechanisms: [
        "Median nerve compression at carpal tunnel",
        "Tendon sheath inflammation",
        "Flexor tendon nodule formation",
        "Palmar fascia fibrosis",
      ],
      nerves: ["Median nerve", "Ulnar nerve", "Radial nerve"],
    },
    hi: {
      label: "हाथ और कलाई",
      conditions: [
        "कार्पल टनल सिंड्रोम (Carpal Tunnel Syndrome)",
        "डी क्वेरवेन टेनोसिनोवाइटिस (De Quervain's Tenosynovitis)",
        "ट्रिगर फिंगर (Trigger Finger)",
        "डुप्यूट्रेन कॉन्ट्रैक्चर (Dupuytren's Contracture)",
      ],
      mechanisms: [
        "कलाई की सुरंग में मीडियन नर्व पर दबाव",
        "टेंडन आवरण (Sheath) में सूजन",
        "उंगली के टेंडन में छोटी गांठ बनना",
        "हथेली के ऊतक का सख्त होना",
      ],
      nerves: ["मीडियन नर्व", "अलनर नर्व", "रेडियल नर्व"],
    },
    mr: {
      label: "हात आणि मनगट",
      conditions: [
        "कार्पल टनेल सिंड्रोम (Carpal Tunnel Syndrome)",
        "डी क्वेर्वेन टेनोसिनोव्हायटिस (De Quervain's Tenosynovitis)",
        "ट्रिगर फिंगर (Trigger Finger)",
        "डुप्युट्रेन कॉन्ट्रॅक्चर (Dupuytren's Contracture)",
      ],
      mechanisms: [
        "मनगटातील कार्पल टनेलमध्ये मीडियन नर्व्हवर दाब",
        "टेंडनच्या आवरणाची सूज",
        "बोटाच्या टेंडनमध्ये गाठ तयार होणे",
        "तळहातातील ऊती कडक होणे",
      ],
      nerves: ["मीडियन नर्व्ह", "अल्नर नर्व्ह", "रेडियल नर्व्ह"],
    },
    gu: {
      label: "હાથ અને કાંડું",
      conditions: [
        "કાર્પલ ટનલ સિન્ડ્રોમ (Carpal Tunnel Syndrome)",
        "ડી ક્વેર્વેન ટેનોસિનોવાઇટિસ (De Quervain's Tenosynovitis)",
        "ટ્રિગર ફિંગર (Trigger Finger)",
        "ડ્યુપ્યુટ્રેન કોન્ટ્રાક્ચર (Dupuytren's Contracture)",
      ],
      mechanisms: [
        "કાંડાની ટનલમાં મીડિયન નર્વ પર દબાણ",
        "ટેન્ડનના આવરણમાં સોજો",
        "આંગળીના ટેન્ડનમાં ગાંઠ બનવી",
        "હથેળીના પેશીમાં કડકાઈ આવવી",
      ],
      nerves: ["મીડિયન નર્વ", "અલ્નર નર્વ", "રેડિયલ નર્વ"],
    },
  },
  chest: {
    en: {
      label: "Chest & Thoracic",
      conditions: ["Costochondritis", "Thoracic Radiculopathy", "Precordial Catch Syndrome", "Intercostal Neuralgia"],
      mechanisms: [
        "Costochondral junction inflammation",
        "Thoracic disc herniation",
        "Intercostal nerve irritation",
        "Rib dysfunction",
      ],
      nerves: ["Intercostal nerves T1-T12", "Thoracic nerve roots"],
    },
    hi: {
      label: "छाती और थोरेसिक",
      conditions: [
        "कॉस्टोकॉन्ड्राइटिस (Costochondritis)",
        "थोरेसिक रेडिकुलोपैथी (Thoracic Radiculopathy)",
        "प्रीकॉर्डियल कैच सिंड्रोम (Precordial Catch Syndrome)",
        "इंटरकोस्टल न्यूराल्जिया (Intercostal Neuralgia)",
      ],
      mechanisms: [
        "पसलियों और छाती की हड्डी के जोड़ में सूजन",
        "थोरेसिक डिस्क हर्नियेशन",
        "इंटरकोस्टल नसों में जलन",
        "पसलियों की गति में असंतुलन",
      ],
      nerves: ["इंटरकोस्टल नर्व्स T1-T12", "थोरेसिक नर्व रूट्स"],
    },
    mr: {
      label: "छाती आणि थोरॅसिक",
      conditions: [
        "कॉस्टोकॉन्ड्रायटिस (Costochondritis)",
        "थोरॅसिक रॅडिक्युलोपॅथी (Thoracic Radiculopathy)",
        "प्रीकॉर्डियल कॅच सिंड्रोम (Precordial Catch Syndrome)",
        "इंटरकोस्टल न्यूराल्जिया (Intercostal Neuralgia)",
      ],
      mechanisms: [
        "बरगड्यांच्या सांध्याची सूज",
        "थोरॅसिक डिस्क हर्निएशन",
        "इंटरकोस्टल नसांची जळजळ",
        "बरगड्यांच्या हालचालीतील बिघाड",
      ],
      nerves: ["इंटरकोस्टल नर्व्ह्ज T1-T12", "थोरॅसिक नर्व्ह रूट्स"],
    },
    gu: {
      label: "છાતી અને થોરેસિક",
      conditions: [
        "કોસ્ટોકોન્ડ્રાઇટિસ (Costochondritis)",
        "થોરેસિક રેડિક્યુલોપેથી (Thoracic Radiculopathy)",
        "પ્રીકોર્ડિયલ કેચ સિન્ડ્રોમ (Precordial Catch Syndrome)",
        "ઇન્ટરકોસ્ટલ ન્યુરાલ્જિયા (Intercostal Neuralgia)",
      ],
      mechanisms: [
        "પાંસળીના સાંધામાં સોજો",
        "થોરેસિક ડિસ્ક હર્નિએશન",
        "ઇન્ટરકોસ્ટલ નસોમાં બળતરા",
        "પાંસળીની હલનચલનમાં તકલીફ",
      ],
      nerves: ["ઇન્ટરકોસ્ટલ નર્વ્સ T1-T12", "થોરેસિક નર્વ રૂટ્સ"],
    },
  },
  back: {
    en: {
      label: "Lumbar & Thoracic Spine",
      conditions: [
        "Sciatica",
        "Lumbar Spinal Stenosis",
        "Facet Joint Syndrome",
        "Disc Herniation",
        "Sacroiliac Dysfunction",
        "Spondylolisthesis",
      ],
      mechanisms: [
        "Disc herniation compressing nerve roots",
        "Ligamentum flavum hypertrophy",
        "Facet joint arthropathy",
        "Sacroiliac joint dysfunction",
        "Paraspinal muscle spasm",
      ],
      nerves: ["Lumbar nerve roots L1-L5", "Sacral nerve roots S1-S3", "Sciatic nerve"],
    },
    hi: {
      label: "कमर और रीढ़ (Lumbar Spine)",
      conditions: [
        "सायटिका (Sciatica)",
        "लंबर स्पाइनल स्टेनोसिस (Lumbar Spinal Stenosis)",
        "फैसेट जॉइंट सिंड्रोम (Facet Joint Syndrome)",
        "स्लिप डिस्क / डिस्क हर्नियेशन (Disc Herniation)",
        "सैक्रोइलियक जॉइंट दर्द (Sacroiliac Dysfunction)",
        "स्पोंडिलोलिस्थेसिस (Spondylolisthesis)",
      ],
      mechanisms: [
        "स्लिप डिस्क द्वारा नसों की जड़ों पर दबाव",
        "लिगामेंटम फ्लेवम का मोटा होना",
        "रीढ़ के फैसेट जोड़ों का घिसना",
        "सैक्रोइलियक जोड़ की कार्यप्रणाली में गड़बड़ी",
        "रीढ़ के पास की मांसपेशियों में ऐंठन",
      ],
      nerves: ["लंबर नर्व रूट्स L1-L5", "सेक्रल नर्व रूट्स S1-S3", "सायटिक नर्व (Sciatic nerve)"],
    },
    mr: {
      label: "कंबर आणि मणका (Lumbar Spine)",
      conditions: [
        "सायटिका (Sciatica)",
        "लंबर स्पाइनल स्टेनोसिस (Lumbar Spinal Stenosis)",
        "फॅसेट जॉइंट सिंड्रोम (Facet Joint Syndrome)",
        "स्लिप डिस्क (Disc Herniation)",
        "सॅक्रोइलियाक सांध्याचा त्रास (Sacroiliac Dysfunction)",
        "स्पॉन्डिलोलिस्थेसिस (Spondylolisthesis)",
      ],
      mechanisms: [
        "डिस्क हर्निएशनमुळे नसांच्या मुळांवर दाब",
        "लिगामेंटम फ्लेवम जाड होणे",
        "फॅसेट सांध्यांची झीज",
        "सॅक्रोइलियाक सांध्याचे कार्य बिघडणे",
        "मणक्याजवळील स्नायूंमधील ताण",
      ],
      nerves: ["लंबर नर्व्ह रूट्स L1-L5", "सॅक्रल नर्व्ह रूट्स S1-S3", "सायटिक नर्व्ह"],
    },
    gu: {
      label: "કમર અને કરોડરજ્જુ (Lumbar Spine)",
      conditions: [
        "સાયટિકા (Sciatica)",
        "લમ્બર સ્પાઇનલ સ્ટેનોસિસ (Lumbar Spinal Stenosis)",
        "ફેસેટ જોઇન્ટ સિન્ડ્રોમ (Facet Joint Syndrome)",
        "સ્લિપ ડિસ્ક (Disc Herniation)",
        "સેક્રોઇલિયાક સાંધાની તકલીફ (Sacroiliac Dysfunction)",
        "સ્પોન્ડિલોલિસ્થેસિસ (Spondylolisthesis)",
      ],
      mechanisms: [
        "ડિસ્ક હર્નિએશનથી નસોના મૂળ પર દબાણ",
        "લિગામેન્ટમ ફ્લેવમ જાડું થવું",
        "ફેસેટ સાંધાનો ઘસારો",
        "સેક્રોઇલિયાક સાંધાની તકલીફ",
        "કરોડરજ્જુ પાસેના સ્નાયુઓમાં ખેંચાણ",
      ],
      nerves: ["લમ્બર નર્વ રૂટ્સ L1-L5", "સેક્રલ નર્વ રૂટ્સ S1-S3", "સાયટિક નર્વ"],
    },
  },
  hip: {
    en: {
      label: "Hip & Pelvis",
      conditions: ["Hip Osteoarthritis", "Greater Trochanteric Pain Syndrome", "Hip Labral Tear", "Piriformis Syndrome"],
      mechanisms: [
        "Acetabular cartilage degeneration",
        "Gluteal tendon pathology",
        "Labral damage",
        "Piriformis muscle compression of sciatic nerve",
      ],
      nerves: ["Femoral nerve", "Obturator nerve", "Sciatic nerve"],
    },
    hi: {
      label: "कूल्हा और पेल्विस",
      conditions: [
        "हिप ऑस्टियोआर्थराइटिस (Hip Osteoarthritis)",
        "ग्रेटर ट्रोकेन्टेरिक पेन सिंड्रोम",
        "हिप लेब्रल टियर (Hip Labral Tear)",
        "पिरिफॉर्मिस सिंड्रोम (Piriformis Syndrome)",
      ],
      mechanisms: [
        "कूल्हे के जोड़ की कार्टिलेज का घिसना",
        "ग्लूटियल टेंडन की समस्या",
        "कूल्हे के लेब्रम में चोट",
        "पिरिफॉर्मिस मांसपेशी द्वारा सायटिक नर्व पर दबाव",
      ],
      nerves: ["फेमोरल नर्व", "ऑब्ट्यूरेटर नर्व", "सायटिक नर्व"],
    },
    mr: {
      label: "खुबा आणि पेल्विस",
      conditions: [
        "हिप ऑस्टियोआर्थरायटिस (Hip Osteoarthritis)",
        "ग्रेटर ट्रोकँटेरिक पेन सिंड्रोम",
        "हिप लॅब्रल टियर (Hip Labral Tear)",
        "पिरिफॉर्मिस सिंड्रोम (Piriformis Syndrome)",
      ],
      mechanisms: [
        "खुब्याच्या सांध्यातील कार्टिलेजची झीज",
        "ग्लूटियल टेंडनचा त्रास",
        "लॅब्रमला इजा",
        "पिरिफॉर्मिस स्नायूमुळे सायटिक नर्व्हवर दाब",
      ],
      nerves: ["फेमोरल नर्व्ह", "ऑब्ट्युरेटर नर्व्ह", "सायटिक नर्व्ह"],
    },
    gu: {
      label: "થાપો અને પેલ્વિસ",
      conditions: [
        "હિપ ઓસ્ટિઓઆર્થરાઇટિસ (Hip Osteoarthritis)",
        "ગ્રેટર ટ્રોકેન્ટેરિક પેઇન સિન્ડ્રોમ",
        "હિપ લેબ્રલ ટિયર (Hip Labral Tear)",
        "પિરિફોર્મિસ સિન્ડ્રોમ (Piriformis Syndrome)",
      ],
      mechanisms: [
        "થાપાના સાંધાના કાર્ટિલેજનો ઘસારો",
        "ગ્લુટિયલ ટેન્ડનની તકલીફ",
        "લેબ્રમમાં ઈજા",
        "પિરિફોર્મિસ સ્નાયુ દ્વારા સાયટિક નર્વ પર દબાણ",
      ],
      nerves: ["ફેમોરલ નર્વ", "ઓબ્ટ્યુરેટર નર્વ", "સાયટિક નર્વ"],
    },
  },
  knee: {
    en: {
      label: "Knee",
      conditions: ["Knee Osteoarthritis", "Patellofemoral Syndrome", "Meniscal Tear", "ACL Injury", "IT Band Syndrome"],
      mechanisms: [
        "Articular cartilage loss",
        "Patellar maltracking",
        "Meniscal degeneration",
        "Ligament injury",
        "Lateral retinaculum friction",
      ],
      nerves: ["Femoral nerve", "Common peroneal nerve"],
    },
    hi: {
      label: "घुटना",
      conditions: [
        "घुटने का ऑस्टियोआर्थराइटिस (Knee Osteoarthritis)",
        "पटेलोफेमोरल सिंड्रोम (Patellofemoral Syndrome)",
        "मेनिस्कस टियर (Meniscal Tear)",
        "एसीएल चोट (ACL Injury)",
        "आईटी बैंड सिंड्रोम (IT Band Syndrome)",
      ],
      mechanisms: [
        "जोड़ की कार्टिलेज का घिसना",
        "घुटने की कटोरी (पटेला) का संतुलन बिगड़ना",
        "मेनिस्कस में घिसाव या चोट",
        "लिगामेंट की चोट",
        "घुटने के बाहरी हिस्से में घर्षण",
      ],
      nerves: ["फेमोरल नर्व", "कॉमन पेरोनियल नर्व"],
    },
    mr: {
      label: "गुडघा",
      conditions: [
        "गुडघ्याचा ऑस्टियोआर्थरायटिस (Knee Osteoarthritis)",
        "पॅटेलोफेमोरल सिंड्रोम (Patellofemoral Syndrome)",
        "मेनिस्कस टियर (Meniscal Tear)",
        "एसीएल इजा (ACL Injury)",
        "आयटी बँड सिंड्रोम (IT Band Syndrome)",
      ],
      mechanisms: [
        "सांध्यातील कार्टिलेजची झीज",
        "गुडघ्याच्या वाटीचे (पटेला) असंतुलन",
        "मेनिस्कसची झीज किंवा दुखापत",
        "लिगामेंटला इजा",
        "बाहेरील बाजूला घर्षण",
      ],
      nerves: ["फेमोरल नर्व्ह", "कॉमन पेरोनियल नर्व्ह"],
    },
    gu: {
      label: "ઘૂંટણ",
      conditions: [
        "ઘૂંટણનો ઓસ્ટિઓઆર્થરાઇટિસ (Knee Osteoarthritis)",
        "પટેલોફેમોરલ સિન્ડ્રોમ (Patellofemoral Syndrome)",
        "મેનિસ્કસ ટિયર (Meniscal Tear)",
        "એસીએલ ઈજા (ACL Injury)",
        "આઈટી બેન્ડ સિન્ડ્રોમ (IT Band Syndrome)",
      ],
      mechanisms: [
        "સાંધાના કાર્ટિલેજનો ઘસારો",
        "ઢાંકણીની (પટેલા) ખોટી ગતિ",
        "મેનિસ્કસનો ઘસારો કે ઈજા",
        "લિગામેન્ટની ઈજા",
        "બહારના ભાગમાં ઘર્ષણ",
      ],
      nerves: ["ફેમોરલ નર્વ", "કોમન પેરોનિયલ નર્વ"],
    },
  },
  leg: {
    en: {
      label: "Leg & Shin",
      conditions: ["Chronic Exertional Compartment Syndrome", "Shin Splints", "Peripheral Neuropathy", "Deep Vein Thrombosis"],
      mechanisms: [
        "Compartment pressure elevation",
        "Medial tibial stress syndrome",
        "Peripheral nerve degeneration",
        "Venous thrombosis",
      ],
      nerves: ["Tibial nerve", "Common peroneal nerve", "Saphenous nerve"],
    },
    hi: {
      label: "टांग और पिंडली",
      conditions: [
        "क्रॉनिक कम्पार्टमेंट सिंड्रोम",
        "शिन स्प्लिंट्स (Shin Splints)",
        "पेरिफेरल न्यूरोपैथी (Peripheral Neuropathy)",
        "डीप वेन थ्रोम्बोसिस (DVT)",
      ],
      mechanisms: [
        "मांसपेशियों के कम्पार्टमेंट में दबाव बढ़ना",
        "टिबियल हड्डी पर तनाव (Shin stress)",
        "पेरिफेरल नसों की कमजोरी",
        "नसों/शिराओं में रक्त का थक्का (Venous thrombosis)",
      ],
      nerves: ["टिबियल नर्व", "कॉमन पेरोनियल नर्व", "सैफेनस नर्व"],
    },
    mr: {
      label: "पाय आणि पोटरी",
      conditions: [
        "क्रॉनिक कंपार्टमेंट सिंड्रोम",
        "शिन स्प्लिंट्स (Shin Splints)",
        "पेरिफेरल न्युरोपॅथी (Peripheral Neuropathy)",
        "डीप व्हेन थ्रोम्बोसिस (DVT)",
      ],
      mechanisms: [
        "स्नायूंच्या कंपार्टमेंटमधील दाब वाढणे",
        "टिबियल हाडावरील ताण",
        "पेरिफेरल नसांची झीज",
        "शिरांमध्ये रक्ताची गुठळी होणे",
      ],
      nerves: ["टिबियल नर्व्ह", "कॉमन पेरोनियल नर्व्ह", "सॅफेनस नर्व्ह"],
    },
    gu: {
      label: "પગ અને પિંડી",
      conditions: [
        "ક્રોનિક કમ્પાર્ટમેન્ટ સિન્ડ્રોમ",
        "શિન સ્પ્લિન્ટ્સ (Shin Splints)",
        "પેરિફેરલ ન્યુરોપથી (Peripheral Neuropathy)",
        "ડીપ વેઇન થ્રોમ્બોસિસ (DVT)",
      ],
      mechanisms: [
        "સ્નાયુના કમ્પાર્ટમેન્ટમાં દબાણ વધવું",
        "ટિબિયલ હાડકા પર તાણ",
        "પેરિફેરલ નસોની નબળાઈ",
        "નસમાં લોહી ગંઠાવું (Venous thrombosis)",
      ],
      nerves: ["ટિબિયલ નર્વ", "કોમન પેરોનિયલ નર્વ", "સેફેનસ નર્વ"],
    },
  },
  foot: {
    en: {
      label: "Foot & Ankle",
      conditions: ["Plantar Fasciitis", "Ankle Sprain", "Tarsal Tunnel Syndrome", "Morton's Neuroma", "Achilles Tendinopathy"],
      mechanisms: [
        "Plantar fascia micro-tears",
        "Ligament injury",
        "Tibial nerve entrapment",
        "Interdigital nerve compression",
        "Achilles tendon degeneration",
      ],
      nerves: ["Tibial nerve", "Superficial peroneal nerve", "Medial plantar nerve"],
    },
    hi: {
      label: "पैर और टखना",
      conditions: [
        "प्लांटर फासिआइटिस (Plantar Fasciitis)",
        "टखने की मोच (Ankle Sprain)",
        "टार्सल टनल सिंड्रोम (Tarsal Tunnel Syndrome)",
        "मॉर्टन न्यूरोमा (Morton's Neuroma)",
        "एचिलीस टेंडिनोपैथी (Achilles Tendinopathy)",
      ],
      mechanisms: [
        "तलवे के प्लांटर फासिआ में सूक्ष्म चोट",
        "टखने के लिगामेंट की चोट",
        "टिबियल नर्व का दबना",
        "पैर की उंगलियों के बीच की नस पर दबाव",
        "एड़ी के एचिलीस टेंडन में घिसाव",
      ],
      nerves: ["टिबियल नर्व", "सुपरफिशियल पेरोनियल नर्व", "मीडियल प्लांटर नर्व"],
    },
    mr: {
      label: "पाऊल आणि घोटा",
      conditions: [
        "प्लांटर फॅसिआयटिस (Plantar Fasciitis)",
        "घोट्याची मुरगळ (Ankle Sprain)",
        "टार्सल टनेल सिंड्रोम (Tarsal Tunnel Syndrome)",
        "मॉर्टन न्युरोमा (Morton's Neuroma)",
        "अ‍ॅकिलीस टेंडिनोपॅथी (Achilles Tendinopathy)",
      ],
      mechanisms: [
        "तळपायाच्या प्लांटर फॅसिआला सूक्ष्म इजा",
        "लिगामेंटला इजा",
        "टिबियल नर्व्ह दबणे",
        "बोटांमधील नसेवर दाब",
        "टाचेच्या अ‍ॅकिलीस टेंडनची झीज",
      ],
      nerves: ["टिबियल नर्व्ह", "सुपरफिशियल पेरोनियल नर्व्ह", "मीडियल प्लांटर नर्व्ह"],
    },
    gu: {
      label: "પગ અને ઘૂંટી",
      conditions: [
        "પ્લાન્ટર ફાસિઆઇટિસ (Plantar Fasciitis)",
        "ઘૂંટીની મચકોડ (Ankle Sprain)",
        "ટાર્સલ ટનલ સિન્ડ્રોમ (Tarsal Tunnel Syndrome)",
        "મોર્ટન ન્યુરોમા (Morton's Neuroma)",
        "એચિલિસ ટેન્ડિનોપથી (Achilles Tendinopathy)",
      ],
      mechanisms: [
        "પગના તળિયાના પ્લાન્ટર ફાસિઆમાં સૂક્ષ્મ ઈજા",
        "લિગામેન્ટની ઈજા",
        "ટિબિયલ નર્વ દબાવી",
        "આંગળીઓ વચ્ચેની નસ પર દબાણ",
        "એડીના એચિલિસ ટેન્ડનનો ઘસારો",
      ],
      nerves: ["ટિબિયલ નર્વ", "સુપરફિશિયલ પેરોનિયલ નર્વ", "મીડિયલ પ્લાન્ટર નર્વ"],
    },
  },
};
