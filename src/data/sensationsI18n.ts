import type { Locale } from "@/lib/types";

export interface SensationUiCopy {
  title: string;
  subtitle: string;
  allQualities: string;
  pathwaySuffix: string;
  descriptionLabel: string;
  mechanismLabel: string;
  conditionsLabel: string;
  clinicalNotesLabel: string;
  emptyTitle: string;
  emptySubtitle: string;
  pathways: {
    nociceptive: { label: string; description: string };
    neuropathic: { label: string; description: string };
    nociplastic: { label: string; description: string };
  };
}

export interface LocalizedSensationContent {
  label: string;
  description: string;
  mechanism: string;
  associatedConditions: string[];
  clinicalNotes: string;
}

export const SENSATION_UI: Record<Locale, SensationUiCopy> = {
  en: {
    title: "What Does Your Pain Feel Like?",
    subtitle: "Explore different pain qualities and understand their neurobiological mechanisms.",
    allQualities: "All Qualities",
    pathwaySuffix: "Pathway",
    descriptionLabel: "Description",
    mechanismLabel: "Neurobiological Mechanism",
    conditionsLabel: "Commonly Associated Conditions",
    clinicalNotesLabel: "Clinical Notes",
    emptyTitle: "Select a Pain Quality",
    emptySubtitle:
      "Click on any pain quality card to explore its description, neurobiological mechanism, and associated conditions.",
    pathways: {
      nociceptive: {
        label: "Nociceptive",
        description: "Pain from activation of pain receptors in tissues (bones, joints, muscles, skin).",
      },
      neuropathic: {
        label: "Neuropathic",
        description: "Pain arising from damage to or dysfunction of the nervous system itself.",
      },
      nociplastic: {
        label: "Nociplastic",
        description: "Pain from altered nociception without evidence of tissue damage or nerve lesion.",
      },
    },
  },
  hi: {
    title: "आपका दर्द कैसा महसूस होता है?",
    subtitle: "दर्द के अलग-अलग प्रकारों को समझें और जानें कि नसें व ऊतक इन्हें क्यों उत्पन्न करते हैं।",
    allQualities: "सभी प्रकार",
    pathwaySuffix: "तंत्र (Pathway)",
    descriptionLabel: "विवरण",
    mechanismLabel: "तंत्रिका-जैविक कारण (Neurobiological Mechanism)",
    conditionsLabel: "सामान्य संबंधित स्थितियाँ",
    clinicalNotesLabel: "चिकित्सकीय नोट्स",
    emptyTitle: "दर्द का एक प्रकार चुनें",
    emptySubtitle:
      "किसी भी दर्द कार्ड पर क्लिक करें ताकि उसका विवरण, कारण और संबंधित स्थितियाँ देख सकें।",
    pathways: {
      nociceptive: {
        label: "नोसिसेप्टिव (Nociceptive)",
        description: "हड्डियों, जोड़ों, मांसपेशियों या त्वचा के दर्द रिसेप्टर्स के सक्रिय होने से होने वाला दर्द।",
      },
      neuropathic: {
        label: "न्यूरोपैथिक (Neuropathic)",
        description: "नसों या तंत्रिका तंत्र में क्षति या दबाव के कारण होने वाला दर्द।",
      },
      nociplastic: {
        label: "नोसीप्लास्टिक (Nociplastic)",
        description: "बिना स्पष्ट ऊतक या नस क्षति के दर्द संकेतों के संवेदनशील होने से होने वाला दर्द।",
      },
    },
  },
  mr: {
    title: "तुमच्या वेदना कशा जाणवतात?",
    subtitle: "वेदनेचे विविध प्रकार समजून घ्या आणि त्यांची कारणे जाणून घ्या.",
    allQualities: "सर्व प्रकार",
    pathwaySuffix: "मार्ग (Pathway)",
    descriptionLabel: "वर्णन",
    mechanismLabel: "न्यूरोबायोलॉजिकल यंत्रणा (Mechanism)",
    conditionsLabel: "सामान्य संबंधित स्थिती",
    clinicalNotesLabel: "वैद्यकीय नोंदी",
    emptyTitle: "वेदनेचा प्रकार निवडा",
    emptySubtitle:
      "कोणत्याही वेदना कार्डवर क्लिक करा आणि त्याचे वर्णन, कारण व संबंधित स्थिती पहा.",
    pathways: {
      nociceptive: {
        label: "नोसिसेप्टिव्ह (Nociceptive)",
        description: "हाडे, सांधे, स्नायू किंवा त्वचेतील वेदना रिसेप्टर्स सक्रिय झाल्यामुळे होणाऱ्या वेदना.",
      },
      neuropathic: {
        label: "न्यूरोपॅथिक (Neuropathic)",
        description: "नसा किंवा मज्जासंस्थेच्या बिघाडामुळे किंवा दाबामुळे होणाऱ्या वेदना.",
      },
      nociplastic: {
        label: "नोसीप्लास्टिक (Nociplastic)",
        description: "स्पष्ट इजा नसतानाही वेदना संवेदना वाढल्यामुळे होणाऱ्या वेदना.",
      },
    },
  },
  gu: {
    title: "તમારો દુખાવો કેવો અનુભવાય છે?",
    subtitle: "દુખાવાના વિવિધ પ્રકારો અને તેમની પાછળની નસોની પ્રક્રિયાને સમજો.",
    allQualities: "બધા પ્રકાર",
    pathwaySuffix: "માર્ગ (Pathway)",
    descriptionLabel: "વિગત",
    mechanismLabel: "ન્યુરોબાયોલોજિકલ કારણ (Mechanism)",
    conditionsLabel: "સામાન્ય સંબંધિત સ્થિતિઓ",
    clinicalNotesLabel: "તબીબી નોંધ",
    emptyTitle: "દુખાવાનો એક પ્રકાર પસંદ કરો",
    emptySubtitle:
      "કોઈ પણ દુખાવાના કાર્ડ પર ક્લિક કરીને તેની વિગત, કારણ અને સંબંધિત સ્થિતિઓ જુઓ.",
    pathways: {
      nociceptive: {
        label: "નોસિસેપ્ટિવ (Nociceptive)",
        description: "હાડકાં, સાંધા, સ્નાયુઓ કે ચામડીના દુખાવાના રિસેપ્ટર્સ સક્રિય થવાથી થતો દુખાવો.",
      },
      neuropathic: {
        label: "ન્યુરોપેથિક (Neuropathic)",
        description: "નસો કે ચેતાતંત્રમાં નુકસાન અથવા દબાણને કારણે થતો દુખાવો.",
      },
      nociplastic: {
        label: "નોસીપ્લાસ્ટિક (Nociplastic)",
        description: "પેશી કે નસને સ્પષ્ટ ઈજા વગર દુખાવાની સંવેદના વધી જવાથી થતો દુખાવો.",
      },
    },
  },
};

export const SENSATIONS_I18N: Record<
  string,
  Record<Locale, LocalizedSensationContent>
> = {
  burning: {
    en: {
      label: "Burning Pain",
      description:
        "A sensation of heat or scorching, often constant and superficial. Frequently felt along a nerve distribution.",
      mechanism:
        "C-fiber sensitization and inflammatory mediator release (bradykinin, prostaglandins, substance P) lower nociceptor thresholds, producing a sustained burning sensation.",
      associatedConditions: ["Peripheral Neuropathy", "CRPS", "Diabetic Neuropathy", "Post-herpetic Neuralgia"],
      clinicalNotes:
        "Burning pain that worsens at night or with temperature changes may indicate small-fiber neuropathy. Clinicians should evaluate for metabolic, autoimmune, and toxic causes.",
    },
    hi: {
      label: "जलन वाला दर्द (Burning Pain)",
      description: "त्वचा या सतह पर लगातार जलन या गर्मी जैसा महसूस होना, अक्सर किसी नस के मार्ग में।",
      mechanism: "सी-फाइबर (C-fiber) की संवेदनशीलता बढ़ने और सूजन के रसायनों के स्राव से लगातार जलन का अनुभव होता है।",
      associatedConditions: ["पेरिफेरल न्यूरोपैथी (Peripheral Neuropathy)", "CRPS", "डायबिटिक न्यूरोपैथी", "पोस्ट-हर्पेटिक न्यूराल्जिया"],
      clinicalNotes: "रात में या तापमान बदलने पर बढ़ने वाली जलन छोटी नसों (small-fiber neuropathy) का संकेत हो सकती है।",
    },
    mr: {
      label: "जळजळणारी वेदना (Burning Pain)",
      description: "त्वचेवर किंवा वरच्या थरावर सतत आग किंवा उष्णता जाणवणे, अनेकदा नसेच्या मार्गाने.",
      mechanism: "सी-फायबर (C-fiber) संवेदनशील झाल्यामुळे आणि दाहक रसायनांमुळे सतत जळजळ जाणवते.",
      associatedConditions: ["पेरिफेरल न्युरोपॅथी (Peripheral Neuropathy)", "CRPS", "डायबिटिक न्युरोपॅथी", "पोस्ट-हर्पेटिक न्यूराल्जिया"],
      clinicalNotes: "रात्री किंवा तापमानातील बदलासह वाढणारी जळजळ सूक्ष्म नसांच्या त्रासाचे लक्षण असू शकते.",
    },
    gu: {
      label: "બળતરા વાળો દુખાવો (Burning Pain)",
      description: "ચામડી પર સતત ગરમી કે બળતરા જેવું લાગવું, ઘણીવાર નસના માર્ગમાં અનુભવાય છે.",
      mechanism: "સી-ફાઇબર (C-fiber) સંવેદનશીલ બનવાથી અને સોજાના રસાયણો મુક્ત થવાથી સતત બળતરા થાય છે.",
      associatedConditions: ["પેરિફેરલ ન્યુરોપથી (Peripheral Neuropathy)", "CRPS", "ડાયાબિટિક ન્યુરોપથી", "પોસ્ટ-હર્પેટિક ન્યુરાલ્જિયા"],
      clinicalNotes: "રાત્રે કે તાપમાન બદલાતા વધતી બળતરા નાની નસોની તકલીફ (small-fiber neuropathy) સૂચવી શકે છે.",
    },
  },
  electric: {
    en: {
      label: "Electric Shock Pain",
      description:
        "Sudden, sharp jolts of pain that feel like an electric current passing through the body. Brief but intensely distressing.",
      mechanism:
        "Ectopic impulse generation from demyelinated or compressed nerve fibers. Sodium channel upregulation in damaged axons creates spontaneous firing patterns resembling electrical discharge.",
      associatedConditions: ["Trigeminal Neuralgia", "Radiculopathy", "Neuroma"],
      clinicalNotes:
        "Electric-shock quality pain is highly suggestive of nerve root compression or peripheral nerve pathology. Classic in trigeminal neuralgia and compression radiculopathies.",
    },
    hi: {
      label: "बिजली के झटके जैसा दर्द (Electric Shock)",
      description: "अचानक तेज़ करंट या झटके जैसा दर्द महसूस होना, जो कुछ सेकंड के लिए पर बहुत तीव्र होता है।",
      mechanism: "दबी हुई या क्षतिग्रस्त नसों में असामान्य विद्युत संकेत (Ectopic impulses) बनने से करंट जैसा झटका लगता है।",
      associatedConditions: ["ट्राइजेमिनल न्यूराल्जिया (Trigeminal Neuralgia)", "रेडिकुलोपैथी (Radiculopathy)", "न्यूरोमा (Neuroma)"],
      clinicalNotes: "करंट जैसा दर्द अक्सर नस दबने या ट्राइजेमिनल न्यूराल्जिया की पहचान होता है।",
    },
    mr: {
      label: "विजेच्या धक्क्यासारखी वेदना (Electric Shock)",
      description: "शरीरातून अचानक विजेचा प्रवाह गेल्यासारखा तीव्र, क्षणिक झटका जाणवणे.",
      mechanism: "दबलेल्या किंवा इजा झालेल्या नसांमध्ये असामान्य विद्युत लहरी निर्माण झाल्यामुळे असा झटका येतो.",
      associatedConditions: ["ट्रायजेमिनल न्यूराल्जिया (Trigeminal Neuralgia)", "रॅडिक्युलोपॅथी (Radiculopathy)", "न्युरामा (Neuroma)"],
      clinicalNotes: "विजेच्या झटक्यासारख्या वेदना नसेवर दाब किंवा ट्रायजेमिनल न्यूराल्जियाचे प्रमुख लक्षण असतात.",
    },
    gu: {
      label: "વીજળીના ઝટકા જેવો દુખાવો (Electric Shock)",
      description: "અચાનક શરીરમાંથી વીજળીનો કરંટ પસાર થતો હોય તેવો તીવ્ર અને ટૂંકો ઝટકો લાગવો.",
      mechanism: "દબાયેલી કે ક્ષતિગ્રસ્ત નસોમાં અચાનક વિદ્યુત સંકેતો ઉત્પન્ન થવાથી કરંટ જેવો ઝટકો અનુભવાય છે.",
      associatedConditions: ["ટ્રાઇજેમિનલ ન્યુરાલ્જિયા (Trigeminal Neuralgia)", "રેડિક્યુલોપેથી (Radiculopathy)", "ન્યુરોમા (Neuroma)"],
      clinicalNotes: "વીજળીના ઝટકા જેવો દુખાવો નસ દબાવી કે ટ્રાઇજેમિનલ ન્યુરાલ્જિયાનું સ્પષ્ટ લક્ષણ હોઈ શકે છે.",
    },
  },
  shooting: {
    en: {
      label: "Shooting Pain",
      description:
        "Pain that travels rapidly along a pathway, radiating from its origin to a distant area. Follows a nerve or dermatomal distribution.",
      mechanism:
        "Action potential propagation along sensitized or compressed nerve fibers. Ectopic foci in dorsal root ganglia or along nerve trunks create a wave-like pain pattern.",
      associatedConditions: ["Sciatica", "Cervical Radiculopathy", "Thoracic Outlet Syndrome", "Phantom Limb Pain"],
      clinicalNotes:
        "Shooting pain following a dermatomal pattern strongly suggests nerve root involvement. Non-dermatomal radiation may indicate peripheral nerve or central sensitization.",
    },
    hi: {
      label: "तेज़ दौड़ने वाला दर्द (Shooting Pain)",
      description: "एक स्थान से शुरू होकर किसी नस के रास्ते दूर तक तेज़ी से फैलने वाला दर्द।",
      mechanism: "दबी हुई या संवेदनशील नस के साथ दर्द के संकेतों के तेज़ी से आगे बढ़ने के कारण यह लहर जैसा फैलता है।",
      associatedConditions: ["सायटिका (Sciatica)", "सर्वाइकल रेडिकुलोपैथी", "थोरेसिक आउटलेट सिंड्रोम", "फैंटम लिंब पेन"],
      clinicalNotes: "किसी निश्चित नस के मार्ग में फैलने वाला दर्द अक्सर स्लिप डिस्क या नस की जड़ पर दबाव का संकेत होता है।",
    },
    mr: {
      label: "तीव्र पसरणारी वेदना (Shooting Pain)",
      description: "एका ठिकाणाहून सुरू होऊन नसेच्या मार्गाने वेगाने दूरपर्यंत जाणारी वेदना.",
      mechanism: "दबलेल्या नसेतून वेदनेचे संकेत वेगाने पुढे प्रवाहित झाल्यामुळे लाटेसारखी वेदना जाणवते.",
      associatedConditions: ["सायटिका (Sciatica)", "सर्व्हायकल रॅडिक्युलोपॅथी", "थोरॅसिक आऊटलेट सिंड्रोम", "फँटम लिंब पेन"],
      clinicalNotes: "नसेच्या विशिष्ट मार्गाने पसरणाऱ्या वेदना मणक्यातील नसेवर दाब असल्याचे दर्शवतात.",
    },
    gu: {
      label: "ઝડપથી પ્રસરતો દુખાવો (Shooting Pain)",
      description: "એક જગ્યાએથી શરૂ થઈને નસના માર્ગે દૂર સુધી ઝડપથી ફેલાતો દુખાવો.",
      mechanism: "દબાયેલી કે સંવેદનશીલ નસમાં દુખાવાના સંકેતો ઝડપથી આગળ વધવાથી લહેર જેવો દુખાવો થાય છે.",
      associatedConditions: ["સાયટિકા (Sciatica)", "સર્વાઇકલ રેડિક્યુલોપેથી", "થોરેસિક આઉટલેટ સિન્ડ્રોમ", "ફેન્ટમ લિમ્બ પેઇન"],
      clinicalNotes: "નસના માર્ગમાં પ્રસરતો દુખાવો સામાન્ય રીતે નસના મૂળ પર દબાણ હોવાનું સૂચવે છે.",
    },
  },
  "pins-and-needles": {
    en: {
      label: "Pins & Needles (Paresthesia)",
      description:
        "A tingling, prickling sensation often described as \"falling asleep\" or \"ants crawling\" on the skin. May be constant or intermittent.",
      mechanism:
        "Large-fiber (Aβ) and small-fiber (Aδ/C) dysfunction alters somatosensory processing. Compression or demyelination impairs normal tactile and proprioceptive signaling.",
      associatedConditions: ["Carpal Tunnel Syndrome", "Cervical Myelopathy", "Peripheral Neuropathy", "Multiple Sclerosis"],
      clinicalNotes:
        "Paresthesias in specific nerve distributions help localize pathology. Bilateral symmetric patterns suggest systemic neuropathy; unilateral patterns suggest focal compression.",
    },
    hi: {
      label: "सुई चुभने / झुनझुनी (Pins & Needles)",
      description: "त्वचा पर झुनझुनी, चुभन या हाथ-पैर सुन्न होकर चींटियाँ चलने जैसा अनुभव।",
      mechanism: "नसों पर दबाव या कमजोरी के कारण सामान्य स्पर्श संकेतों के संचार में रुकावट आने से यह अनुभव होता है।",
      associatedConditions: ["कार्पल टनल सिंड्रोम (Carpal Tunnel)", "सर्वाइकल मायलोपैथी", "पेरिफेरल न्यूरोपैथी", "मल्टीपल स्क्लेरोसिस"],
      clinicalNotes: "दोनों तरफ बराबर झुनझुनी मेटाबॉलिक न्यूरोपैथी का, जबकि एक तरफ की झुनझुनी स्थानीय नस दबाव का संकेत हो सकती है।",
    },
    mr: {
      label: "मुंग्या येणे / सुया टोचणे (Paresthesia)",
      description: "त्वचेवर मुंग्या येणे, हलकी टोचणी जाणवणे किंवा अवयव बधीर झाल्यासारखे वाटणे.",
      mechanism: "नसांवरील दाब किंवा इजेमुळे सामान्य स्पर्श संवेदनांच्या वहनात बदल होतो.",
      associatedConditions: ["कार्पल टनेल सिंड्रोम", "सर्व्हायकल मायलोपॅथी", "पेरिफेरल न्युरोपॅथी", "मल्टीपल स्क्लेरोसिस"],
      clinicalNotes: "विशिष्ट नसेच्या भागात मुंग्या येण्याने त्रासाचे नेमके ठिकाण समजण्यास मदत होते.",
    },
    gu: {
      label: "ખાલી ચડવી / ટાંકણી ખૂંચવી (Paresthesia)",
      description: "ચામડી પર ઝણઝણાટી, ટાંકણી ખૂંચતી હોય તેવું કે કીડીઓ ચાલતી હોય તેવો અનુભવ.",
      mechanism: "નસ પર દબાણ કે નબળાઈને કારણે સ્પર્શ સંદેશાઓના વહનમાં ફેરફાર થવાથી આ અનુભવ થાય છે.",
      associatedConditions: ["કાર્પલ ટનલ સિન્ડ્રોમ", "સર્વાઇકલ માયલોપથી", "પેરિફેરલ ન્યુરોપથી", "મલ્ટિપલ સ્ક્લેરોસિસ"],
      clinicalNotes: "બંને બાજુ સરખી ઝણઝણાટી સિસ્ટમિક ન્યુરોપથી અને એક બાજુની ઝણઝણાટી સ્થાનિક નસ દબાણ દર્શાવી શકે છે.",
    },
  },
  aching: {
    en: {
      label: "Aching Pain",
      description:
        "A deep, dull, persistent pain often described as a heavy or throbbing ache. Typically localized and worsened by activity or sustained postures.",
      mechanism:
        "Activation of deep tissue nociceptors (mechanoreceptors in periosteum, joint capsules, fascia, and viscera). Prostaglandin and cytokine release from damaged or inflamed tissue lowers firing thresholds of Aδ and C fibers.",
      associatedConditions: ["Osteoarthritis", "Myofascial Pain", "Fibromyalgia", "Chronic Low Back Pain"],
      clinicalNotes:
        "Deep aching pain originating from joints or muscles typically indicates structural pathology. When widespread and disproportionate to findings, consider nociplastic pain mechanisms.",
    },
    hi: {
      label: "गहरा और लगातार दर्द (Aching Pain)",
      description: "गहरा, भारीपन वाला लगातार दर्द जो काम करने या एक ही मुद्रा में रहने से बढ़ सकता है।",
      mechanism: "जोड़ों, मांसपेशियों और गहरे ऊतकों में सूजन व दबाव के रिसेप्टर्स के सक्रिय होने से यह दर्द होता है।",
      associatedConditions: ["ऑस्टियोआर्थराइटिस (Osteoarthritis)", "मायोफेशियल दर्द", "फाइब्रोमायल्जिया", "पुरानी कमर दर्द"],
      clinicalNotes: "जोड़ों या मांसपेशियों से आने वाला गहरा दर्द अक्सर संरचनात्मक घिसाव या तनाव दर्शाता है।",
    },
    mr: {
      label: "खोलवर आणि सतत दुखणे (Aching Pain)",
      description: "जडपणा जाणवणारी खोलवरची वेदना, जी काम केल्यास किंवा एकाच स्थितीत राहिल्यास वाढू शकते.",
      mechanism: "सांधे, स्नायू आणि खोलवरच्या ऊतींमधील सूज व वेदना रिसेप्टर्स सक्रिय झाल्यामुळे हे दुखणे होते.",
      associatedConditions: ["ऑस्टियोआर्थरायटिस (Osteoarthritis)", "मायोफेशियल वेदना", "फायब्रोमायल्जिया", "जुने कंबरदुखी"],
      clinicalNotes: "सांधे किंवा स्नायूंमधून येणारी खोल वेदना सामान्यतः सांध्यांची झीज किंवा ताण दर्शवते.",
    },
    gu: {
      label: "ઊંડો અને સતત દુખાવો (Aching Pain)",
      description: "ઊંડો, ભારેપણું લાગતો સતત દુખાવો જે કામ કરવાથી કે એક જ સ્થિતિમાં રહેવાથી વધી શકે છે.",
      mechanism: "સાંધા, સ્નાયુઓ અને ઊંડી પેશીઓમાં સોજાના કારણે દુખાવાના રિસેપ્ટર્સ સક્રિય થવાથી આ દુખાવો થાય છે.",
      associatedConditions: ["ઓસ્ટિઓઆર્થરાઇટિસ (Osteoarthritis)", "માયોફેશિયલ દુખાવો", "ફાઇબ્રોમાયલ્જિયા", "લાંબા સમયનો કમરનો દુખાવો"],
      clinicalNotes: "સાંધા કે સ્નાયુઓનો ઊંડો દુખાવો ઘણીવાર સાંધાના ઘસારા કે સ્નાયુના તાણનો સંકેત આપે છે.",
    },
  },
  stabbing: {
    en: {
      label: "Stabbing / Piercing Pain",
      description:
        "A sharp, localized, penetrating pain that feels like being stabbed or pierced. Sudden onset, brief duration, and intensely focused.",
      mechanism:
        "High-intensity, short-duration activation of Aδ nociceptors by acute mechanical stimuli. Often indicates acute tissue injury, facet joint capsule irritation, or periposteal inflammation.",
      associatedConditions: ["Facet Joint Syndrome", "Muscle Strain", "Fracture", "Acute Disc Herniation"],
      clinicalNotes:
        "Stabbing pain that occurs with specific movements suggests mechanical pathology. Pain on rotation may indicate facet involvement; pain with flexion may suggest disc origin.",
    },
    hi: {
      label: "तेज़ चुभने वाला दर्द (Stabbing Pain)",
      description: "अचानक एक बिंदु पर चाकू या सुई जैसा तेज़ और गहरा चुभने वाला दर्द।",
      mechanism: "तीव्र यांत्रिक दबाव से Aδ नसों के अचानक सक्रिय होने पर (जैसे फैसेट जॉइंट या डिस्क में) यह दर्द होता है।",
      associatedConditions: ["फैसेट जॉइंट सिंड्रोम (Facet Joint)", "मांसपेशी खिंचाव", "फ्रैक्चर", "एक्यूट डिस्क हर्नियेशन"],
      clinicalNotes: "किसी विशेष हरकत (जैसे मुड़ने या झुकने) पर चुभने वाला दर्द यांत्रिक जोड़ या डिस्क समस्या दर्शाता है।",
    },
    mr: {
      label: "तीव्र टोचणारी वेदना (Stabbing Pain)",
      description: "अचानक एकाच ठिकाणी सुरी किंवा टोकदार वस्तू खुपसल्यासारखी तीव्र वेदना.",
      mechanism: "तीव्र यांत्रिक दाबामुळे Aδ वेदना नसा अचानक सक्रिय झाल्याने (उदा. फॅसेट सांधा किंवा डिस्क) ही वेदना होते.",
      associatedConditions: ["फॅसेट जॉइंट सिंड्रोम", "स्नायूंचा ताण", "फ्रॅक्चर", "एक्यूट डिस्क हर्निएशन"],
      clinicalNotes: "विशिष्ट हालचालीवर (वळताना किंवा वाकताना) टोचणारी वेदना सांध्याची किंवा डिस्कची समस्या दर्शवते.",
    },
    gu: {
      label: "તીક્ષ્ણ ખૂંચતો દુખાવો (Stabbing Pain)",
      description: "અચાનક એક જ જગ્યાએ તીક્ષ્ણ અને ઊંડે ખૂંચતો હોય તેવો દુખાવો.",
      mechanism: "તીવ્ર દબાણથી Aδ નસો અચાનક સક્રિય થવાથી (જેમ કે ફેસેટ સાંધા કે ડિસ્કમાં) આ દુખાવો થાય છે.",
      associatedConditions: ["ફેસેટ જોઇન્ટ સિન્ડ્રોમ", "સ્નાયુનો ખેંચાણ", "ફ્રેક્ચર", "એક્યુટ ડિસ્ક હર્નિએશન"],
      clinicalNotes: "ચોક્કસ હલનચલન વખતે ખૂંચતો દુખાવો સાંધા કે ડિસ્કની યાંત્રિક તકલીફ સૂચવે છે.",
    },
  },
  numbness: {
    en: {
      label: "Numbness (Hypoesthesia)",
      description:
        "A loss or reduction of sensation in an area of the skin. May coexist with tingling or pain in adjacent regions.",
      mechanism:
        "Complete or partial loss of sensory signal transmission due to nerve compression, demyelination, or axonal degeneration. May indicate significant nerve compromise.",
      associatedConditions: ["Cauda Equina Syndrome", "Severe Radiculopathy", "Peripheral Neuropathy", "Myelopathy"],
      clinicalNotes:
        "New-onset numbness in saddle distribution (perineal, inner thighs) is a RED FLAG for cauda equina syndrome and requires urgent evaluation. Progressive numbness warrants urgent imaging.",
    },
    hi: {
      label: "सुन्नपन (Numbness / Hypoesthesia)",
      description: "त्वचा के किसी हिस्से में संवेदना कम हो जाना या बिल्कुल महसूस न होना।",
      mechanism: "नस पर गंभीर दबाव या क्षति के कारण मस्तिष्क तक संवेदी संकेतों का पहुँचना कम या बंद हो जाना।",
      associatedConditions: ["कॉडा इक्विना सिंड्रोम (Cauda Equina)", "गंभीर रेडिकुलोपैथी", "पेरिफेरल न्यूरोपैथी", "मायलोपैथी"],
      clinicalNotes: "जांघों के अंदरूनी हिस्से में अचानक सुन्नपन (Saddle numbness) एक आपातकालीन चेतावनी (Red Flag) है—तुरंत डॉक्टर को दिखाएँ।",
    },
    mr: {
      label: "बधिरपणा (Numbness / Hypoesthesia)",
      description: "त्वचेच्या विशिष्ट भागात संवेदना कमी होणे किंवा अजिबात न जाणवणे.",
      mechanism: "नसेवरील गंभीर दाब किंवा इजेमुळे संवेदनांचे वहन अंशतः किंवा पूर्णपणे थांबणे.",
      associatedConditions: ["कॉडा इक्विना सिंड्रोम (Cauda Equina)", "तीव्र रॅडिक्युलोपॅथी", "पेरिफेरल न्युरोपॅथी", "मायलोपॅथी"],
      clinicalNotes: "मांडीच्या आतील भागात अचानक बधिरपणा येणे ही तातडीची वैद्यकीय स्थिती (Red Flag) असू शकते.",
    },
    gu: {
      label: "સુન્નપણું (Numbness / Hypoesthesia)",
      description: "ચામડીના કોઈ ભાગમાં સ્પર્શની સંવેદના ઓછી થવી કે બિલકુલ ન લાગવી.",
      mechanism: "નસ પર ગંભીર દબાણ કે નુકસાનને કારણે સંવેદનાના સંકેતો મગજ સુધી પહોંચતા અટકવા.",
      associatedConditions: ["કોડા ઇક્વિના સિન્ડ્રોમ (Cauda Equina)", "ગંભીર રેડિક્યુલોપેથી", "પેરિફેરલ ન્યુરોપથી", "માયલોપથી"],
      clinicalNotes: "સાથળના અંદરના ભાગમાં અચાનક સુન્નપણું આવવું એ તાત્કાલિક તબીબી તપાસ (Red Flag) માટેની ચેતવણી છે.",
    },
  },
  throbbing: {
    en: {
      label: "Throbbing / Pulsatile Pain",
      description:
        "A rhythmic, pulsing pain that often synchronizes with the heartbeat. May feel like a beating or hammering sensation.",
      mechanism:
        "Vascular involvement with pulsatile pressure changes in inflamed or damaged tissue. Neurogenic inflammation and arterial pulsation create a rhythmic pain pattern. Often involves large blood vessels near nociceptors.",
      associatedConditions: ["Migraine", "Temporal Arteritis", "Pulsatile Tinnitus", "Inflammatory Arthritis"],
      clinicalNotes:
        "Throbbing pain accompanied by visual changes, nausea, or photosensitivity suggests migraine. New-onset throbbing in elderly patients requires evaluation for giant cell arteritis.",
    },
    hi: {
      label: "धड़कन जैसा दर्द (Throbbing Pain)",
      description: "दिल की धड़कन की तरह लयबद्ध, धमक या हथौड़े जैसा महसूस होने वाला दर्द।",
      mechanism: "सूजे हुए ऊतकों में रक्त वाहिकाओं के स्पंदन (Pulsation) और दबाव में बदलाव के कारण यह लयबद्ध दर्द होता है।",
      associatedConditions: ["माइग्रेन (Migraine)", "टेम्पोरल आर्टेराइटिस", "पल्सेटाइल टिनिटस", "इन्फ्लेमेटरी आर्थराइटिस"],
      clinicalNotes: "रोशनी से परेशानी या जी मिचलाने के साथ धड़कन जैसा सिरदर्द माइग्रेन का संकेत हो सकता है।",
    },
    mr: {
      label: "ठणका मारणारी वेदना (Throbbing Pain)",
      description: "हृदयाच्या ठोक्यांप्रमाणे लयबद्ध धडधडणारी किंवा ठणका लागणारी वेदना.",
      mechanism: "दाह झालेल्या ऊतींमधील रक्तवाहिन्यांच्या स्पंदनांमुळे आणि दाबातील बदलांमुळे ही वेदना निर्माण होते.",
      associatedConditions: ["मायग्रेन (Migraine)", "टेम्पोरल आर्टेरायटिस", "पल्सेटाइल टिनिटस", "इन्फ्लेमेटरी आर्थरायटिस"],
      clinicalNotes: "दृष्टीतील बदल किंवा मळमळीसह होणारी ठणकणारी डोकेदुखी मायग्रेन दर्शवू शकते.",
    },
    gu: {
      label: "ધબકારા જેવો દુખાવો (Throbbing Pain)",
      description: "હૃદયના ધબકારાની જેમ લયબદ્ધ ધબકતો કે ટશિયા મારતો દુખાવો.",
      mechanism: "સોજાવાળી પેશીઓમાં રક્તવાહિનીઓના ધબકારા અને દબાણના ફેરફારને કારણે આવો દુખાવો થાય છે.",
      associatedConditions: ["માઇગ્રેન (Migraine)", "ટેમ્પોરલ આર્ટેરાઇટિસ", "પલ્સેટાઇલ ટિનિટસ", "ઇન્ફ્લેમેટરી આર્થરાઇટિસ"],
      clinicalNotes: "પ્રકાશથી તકલીફ કે ઉબકા સાથે ધબકતો માથાનો દુખાવો માઇગ્રેનનો સંકેત હોઈ શકે છે.",
    },
  },
};
