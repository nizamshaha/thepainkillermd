import type { Locale } from "@/lib/types";

export interface HomeUiCopy {
  heroCity: string;
  treatmentStepLabel: string;
  treatmentSteps: { step: string; title: string; description: string }[];
  conditionsViewAll: string;
  featuredConditions: { slug: string; name: string; description: string; color: string }[];
  featuredProcedures: { slug: string; name: string; desc: string; tag: string }[];
  redFlagsBadge: string;
  redFlags: { title: string; description: string; urgency: string; isEmergency: boolean }[];
  doctorReadProfile: string;
  articlesReadSuffix: string;
  featuredArticles: { slug: string; title: string; category: string; readTime: string; excerpt: string }[];
  watch: {
    title: string;
    subtitle: string;
    tabAll: string;
    tabTestimonial: string;
    tabAnimation: string;
    storiesHeading: string;
    youtubePlaylist: string;
    animationsHeading: string;
    youtubeAnimations: string;
    viewAllVideos: string;
  };
  testimonialsChrome: {
    ratingPrefix: string;
    of5BasedOn: string;
    reviewSingular: string;
    reviewPlural: string;
    reviewWord: string;
    ofWord: string;
  };
  headerCall: string;
  footer: {
    location: string;
    disclaimerLabel: string;
    rightsSuffix: string;
    voiceCredit: string;
    conditions: { label: string; slug: string }[];
    procedures: { label: string; slug: string }[];
  };
}

export const HOME_UI: Record<Locale, HomeUiCopy> = {
  en: {
    heroCity: "Surat",
    treatmentStepLabel: "Step",
    treatmentSteps: [
      {
        step: "01",
        title: "Conservative & Rehabilitation",
        description: "Physical therapy, exercise prescription, ergonomic advice, pain neuroscience education.",
      },
      {
        step: "02",
        title: "Rational Pharmacotherapy",
        description: "Evidence-based medication management targeting specific pain mechanisms.",
      },
      {
        step: "03",
        title: "Precision Interventions",
        description: "Image-guided injections, nerve blocks, and targeted procedures.",
      },
      {
        step: "04",
        title: "Advanced Neuromodulation",
        description: "Spinal cord stimulation, intrathecal pumps, and neuromodulation technologies.",
      },
    ],
    conditionsViewAll: "View all conditions",
    featuredConditions: [
      { name: "Sciatica", slug: "sciatica", description: "Radiating pain from lower back through the leg, often from disc herniation.", color: "#1565c0" },
      { name: "Lumbar Spinal Stenosis", slug: "lumbar-spinal-stenosis", description: "Narrowing of the spinal canal causing neurogenic claudication.", color: "#6a1b9a" },
      { name: "Cervical Radiculopathy", slug: "cervical-radiculopathy", description: "Nerve root compression in the cervical spine causing arm pain.", color: "#00695c" },
      { name: "Facet Joint Syndrome", slug: "facet-joint-syndrome", description: "Pain arising from the facet joints of the spine.", color: "#e65100" },
      { name: "Complex Regional Pain Syndrome", slug: "complex-regional-pain-syndrome", description: "Chronic pain with autonomic and sensory dysfunction.", color: "#c62828" },
      { name: "Trigeminal Neuralgia", slug: "trigeminal-neuralgia", description: "Electric shock-like facial pain from trigeminal nerve dysfunction.", color: "#6a1b9a" },
      { name: "Knee Osteoarthritis", slug: "knee-osteoarthritis", description: "Progressive cartilage loss causing knee pain and disability.", color: "#2e7d32" },
      { name: "Sacroiliac Dysfunction", slug: "sacroiliac-dysfunction", description: "Pain from the sacroiliac joint complex.", color: "#1a3f6b" },
    ],
    featuredProcedures: [
      { name: "Radiofrequency Ablation", desc: "Thermal neurotomy for facet joint and nerve-mediated pain.", slug: "radiofrequency-ablation", tag: "Fluoroscopy-guided" },
      { name: "Lumbar Epidural Injection", desc: "Targeted steroid delivery for nerve root inflammation.", slug: "lumbar-epidural-injection", tag: "Fluoroscopy-guided" },
      { name: "Medial Branch Block", desc: "Diagnostic confirmation for facet joint pain.", slug: "medial-branch-block", tag: "Diagnostic" },
      { name: "SI Joint Injection", desc: "Precise injection for sacroiliac joint dysfunction.", slug: "si-joint-injection", tag: "Image-guided" },
      { name: "Spinal Cord Stimulation", desc: "Neuromodulation for chronic intractable pain.", slug: "spinal-cord-stimulation", tag: "Neuromodulation" },
      { name: "Trigger Point Injection", desc: "Myofascial trigger point disruption and pain relief.", slug: "trigger-point-injection", tag: "Ultrasound-guided" },
    ],
    redFlagsBadge: "Seek care urgently",
    redFlags: [
      { title: "Cauda Equina Syndrome", description: "Saddle anesthesia, bladder/bowel dysfunction. Requires URGENT emergency evaluation.", urgency: "Emergency", isEmergency: true },
      { title: "Progressive Motor Weakness", description: "Worsening weakness in a limb, especially foot drop. Requires urgent neurological assessment.", urgency: "Urgent", isEmergency: false },
      { title: "Acute Spinal Trauma", description: "Significant trauma with neurological symptoms. Requires immediate imaging.", urgency: "Emergency", isEmergency: true },
    ],
    doctorReadProfile: "Read full profile",
    articlesReadSuffix: "read",
    featuredArticles: [
      { slug: "understanding-disc-herniation-and-nerve-pain", title: "Understanding Disc Herniation and Nerve Pain", category: "Spine", readTime: "8 min", excerpt: "How disc material compresses nerve roots and the inflammatory cascade that follows." },
      { slug: "the-neuroscience-of-chronic-pain", title: "The Neuroscience of Chronic Pain", category: "Chronic Pain", readTime: "12 min", excerpt: "Central sensitization, neuroplasticity, and why chronic pain becomes a disease of its own." },
      { slug: "radiofrequency-ablation-what-to-expect", title: "Radiofrequency Ablation: What to Expect", category: "Procedures", readTime: "6 min", excerpt: "A step-by-step guide to the RFA procedure from preparation to recovery." },
    ],
    watch: {
      title: "Watch & Learn",
      subtitle: "Hear directly from patients who found relief, and explore 3D anatomical walkthroughs and procedure animations.",
      tabAll: "All Videos & Stories",
      tabTestimonial: "Patient Stories",
      tabAnimation: "Medical Animations",
      storiesHeading: "Patient Recovery Stories",
      youtubePlaylist: "Watch YouTube Playlist (9+ Stories) →",
      animationsHeading: "3D Anatomical & Procedure Animations",
      youtubeAnimations: "Full Library (16+ Videos) →",
      viewAllVideos: "View All Videos & Stories",
    },
    testimonialsChrome: {
      ratingPrefix: "rating score:",
      of5BasedOn: "of 5, based on",
      reviewSingular: "review",
      reviewPlural: "reviews",
      reviewWord: "Review",
      ofWord: "of",
    },
    headerCall: "Call +91 97696 82366",
    footer: {
      location: "Surat, Gujarat, India",
      disclaimerLabel: "Medical Disclaimer:",
      rightsSuffix: "THE PAINKILLER MD. All rights reserved.",
      voiceCredit: "Voice synthesis powered by Indic-Speak (Bodhan AI / AI4Bharat)",
      conditions: [
        { label: "Sciatica", slug: "sciatica" },
        { label: "Spinal Stenosis", slug: "lumbar-spinal-stenosis" },
        { label: "Cervical Radiculopathy", slug: "cervical-radiculopathy" },
        { label: "CRPS", slug: "complex-regional-pain-syndrome" },
        { label: "Trigeminal Neuralgia", slug: "trigeminal-neuralgia" },
      ],
      procedures: [
        { label: "Radiofrequency Ablation", slug: "radiofrequency-ablation" },
        { label: "Epidural Injections", slug: "lumbar-epidural-injection" },
        { label: "Medial Branch Blocks", slug: "medial-branch-block" },
        { label: "SI Joint Injections", slug: "si-joint-injection" },
        { label: "Spinal Cord Stimulation", slug: "spinal-cord-stimulation" },
      ],
    },
  },
  hi: {
    heroCity: "सूरत",
    treatmentStepLabel: "चरण",
    treatmentSteps: [
      {
        step: "01",
        title: "फ़िज़ियोथेरेपी और पुनर्वास",
        description: "शारीरिक थेरेपी, व्यायाम मार्गदर्शन, सही मुद्रा (Ergonomics) और दर्द विज्ञान की समझ।",
      },
      {
        step: "02",
        title: "संतुलित दवा प्रबंधन",
        description: "दर्द के विशिष्ट तंत्र को लक्षित करने वाली साक्ष्य-आधारित और सुरक्षित दवाएँ।",
      },
      {
        step: "03",
        title: "सटीक इंटरवेंशनल प्रक्रियाएँ",
        description: "इमेज-गाइडेड इंजेक्शन, नर्व ब्लॉक और बिना सर्जरी की लक्षित प्रक्रियाएँ।",
      },
      {
        step: "04",
        title: "उन्नत न्यूरोमॉड्यूलेशन",
        description: "जटिल पुराने दर्द के लिए स्पाइनल कॉर्ड स्टिमुलेशन और आधुनिक तकनीकें।",
      },
    ],
    conditionsViewAll: "सभी स्थितियाँ देखें",
    featuredConditions: [
      { name: "सायटिका (Sciatica)", slug: "sciatica", description: "कमर के निचले हिस्से से पैर तक जाने वाला दर्द, अक्सर डिस्क हर्नियेशन के कारण।", color: "#1565c0" },
      { name: "लंबर स्पाइनल स्टेनोसिस (Spinal Stenosis)", slug: "lumbar-spinal-stenosis", description: "रीढ़ की नली का संकुचित होना जिससे चलने पर पैरों में भारीपन या दर्द होता है।", color: "#6a1b9a" },
      { name: "सर्वाइकल रेडिकुलोपैथी (Cervical Radiculopathy)", slug: "cervical-radiculopathy", description: "गर्दन में नस दबने के कारण कंधे और बांह में जाने वाला दर्द।", color: "#00695c" },
      { name: "फैसेट जॉइंट सिंड्रोम (Facet Joint Syndrome)", slug: "facet-joint-syndrome", description: "रीढ़ के छोटे फैसेट जोड़ों से उत्पन्न होने वाला कमर या गर्दन का दर्द।", color: "#e65100" },
      { name: "कॉम्प्लेक्स रीजनल पेन सिंड्रोम (CRPS)", slug: "complex-regional-pain-syndrome", description: "नसों और संवेदनशीलता के असंतुलन से जुड़ा दीर्घकालिक दर्द।", color: "#c62828" },
      { name: "ट्राइजेमिनल न्यूराल्जिया (Trigeminal Neuralgia)", slug: "trigeminal-neuralgia", description: "ट्राइजेमिनल नस में जलन के कारण चेहरे पर बिजली के झटके जैसा दर्द।", color: "#6a1b9a" },
      { name: "घुटने का ऑस्टियोआर्थराइटिस (Knee Osteoarthritis)", slug: "knee-osteoarthritis", description: "घुटने के कार्टिलेज के घिसने से होने वाला दर्द और जकड़न।", color: "#2e7d32" },
      { name: "सैक्रोइलियक डिसफंक्शन (SI Joint Pain)", slug: "sacroiliac-dysfunction", description: "रीढ़ के निचले हिस्से और कूल्हे के जोड़ (SI Joint) से होने वाला दर्द।", color: "#1a3f6b" },
    ],
    featuredProcedures: [
      { name: "रेडियोफ्रीक्वेंसी एब्लेशन (RFA)", desc: "फैसेट जोड़ और नस से जुड़े दर्द को शांत करने की लक्षित प्रक्रिया।", slug: "radiofrequency-ablation", tag: "फ्लोरोस्कोपी-गाइडेड" },
      { name: "लंबर एपिड्यूरल इंजेक्शन", desc: "नसों की जड़ों में सूजन कम करने के लिए सटीक दवा वितरण।", slug: "lumbar-epidural-injection", tag: "फ्लोरोस्कोपी-गाइडेड" },
      { name: "मीडियल ब्रांच ब्लॉक", desc: "फैसेट जॉइंट दर्द की सटीक पहचान के लिए डायग्नोस्टिक ब्लॉक।", slug: "medial-branch-block", tag: "निदान प्रक्रिया" },
      { name: "SI जॉइंट इंजेक्शन", desc: "सैक्रोइलियक जोड़ की सूजन और दर्द के लिए सटीक उपचार।", slug: "si-joint-injection", tag: "इमेज-गाइडेड" },
      { name: "स्पाइनल कॉर्ड स्टिमुलेशन", desc: "अत्यंत पुराने और कठिन दर्द के लिए आधुनिक न्यूरोमॉड्यूलेशन।", slug: "spinal-cord-stimulation", tag: "न्यूरोमॉड्यूलेशन" },
      { name: "ट्रिगर पॉइंट इंजेक्शन", desc: "मांसपेशियों की दर्दनाक गांठों (Trigger points) से राहत।", slug: "trigger-point-injection", tag: "अल्ट्रासाउंड-गाइडेड" },
    ],
    redFlagsBadge: "तुरंत चिकित्सा सलाह लें",
    redFlags: [
      { title: "कॉडा इक्विना सिंड्रोम (Cauda Equina)", description: "जांघों के अंदर सुन्नपन या मल-मूत्र नियंत्रण में समस्या। तुरंत आपातकालीन जांच आवश्यक है।", urgency: "आपातकालीन", isEmergency: true },
      { title: "बढ़ती हुई मांसपेशी कमजोरी", description: "हाथ या पैर में कमजोरी बढ़ना, विशेषकर पैर का लटकना (Foot drop)। तुरंत न्यूरोलॉजिकल जांच कराएँ।", urgency: "अति आवश्यक", isEmergency: false },
      { title: "रीढ़ की गंभीर चोट (Spinal Trauma)", description: "चोट के बाद नसों के लक्षण दिखना। तुरंत इमेजिंग और डॉक्टर की जांच जरूरी है।", urgency: "आपातकालीन", isEmergency: true },
    ],
    doctorReadProfile: "पूरा परिचय पढ़ें",
    articlesReadSuffix: "पढ़ने का समय",
    featuredArticles: [
      { slug: "understanding-disc-herniation-and-nerve-pain", title: "स्लिप डिस्क और नसों के दर्द को समझना", category: "रीढ़ (Spine)", readTime: "8 मिनट", excerpt: "डिस्क नसों की जड़ों पर कैसे दबाव डालती है और सूजन की प्रक्रिया कैसे काम करती है।" },
      { slug: "the-neuroscience-of-chronic-pain", title: "क्रॉनिक पेन (पुराने दर्द) का विज्ञान", category: "पुराना दर्द", readTime: "12 मिनट", excerpt: "सेंट्रल सेंसिटाइजेशन और न्यूरोप्लास्टिसिटी को आसान भाषा में समझें।" },
      { slug: "radiofrequency-ablation-what-to-expect", title: "रेडियोफ्रीक्वेंसी एब्लेशन: क्या अपेक्षा करें", category: "प्रक्रियाएँ", readTime: "6 मिनट", excerpt: "RFA प्रक्रिया की तैयारी से लेकर रिकवरी तक की पूरी चरण-दर-चरण जानकारी।" },
    ],
    watch: {
      title: "देखें और सीखें (Watch & Learn)",
      subtitle: "जिन मरीजों को आराम मिला उनके अनुभव सुनें, और 3D एनाटॉमी व प्रक्रिया एनिमेशन देखें।",
      tabAll: "सभी वीडियो और कहानियाँ",
      tabTestimonial: "मरीजों के अनुभव",
      tabAnimation: "मेडिकल एनिमेशन",
      storiesHeading: "मरीजों के ठीक होने की कहानियाँ",
      youtubePlaylist: "यूट्यूब प्लेलिस्ट देखें (9+ कहानियाँ) →",
      animationsHeading: "3D एनाटॉमी और प्रक्रिया एनिमेशन",
      youtubeAnimations: "पूरी लाइब्रेरी देखें (16+ वीडियो) →",
      viewAllVideos: "सभी वीडियो और कहानियाँ देखें",
    },
    testimonialsChrome: {
      ratingPrefix: "रेटिंग स्कोर:",
      of5BasedOn: "5 में से,",
      reviewSingular: "समीक्षा पर आधारित",
      reviewPlural: "समीक्षाओं पर आधारित",
      reviewWord: "समीक्षा",
      ofWord: "में से",
    },
    headerCall: "कॉल करें +91 97696 82366",
    footer: {
      location: "सूरत, गुजरात, भारत",
      disclaimerLabel: "चिकित्सा अस्वीकरण:",
      rightsSuffix: "THE PAINKILLER MD. सर्वाधिकार सुरक्षित।",
      voiceCredit: "वॉइस सिंथेसिस: Indic-Speak (Bodhan AI / AI4Bharat)",
      conditions: [
        { label: "सायटिका (Sciatica)", slug: "sciatica" },
        { label: "स्पाइनल स्टेनोसिस", slug: "lumbar-spinal-stenosis" },
        { label: "सर्वाइकल रेडिकुलोपैथी", slug: "cervical-radiculopathy" },
        { label: "CRPS", slug: "complex-regional-pain-syndrome" },
        { label: "ट्राइजेमिनल न्यूराल्जिया", slug: "trigeminal-neuralgia" },
      ],
      procedures: [
        { label: "रेडियोफ्रीक्वेंसी एब्लेशन", slug: "radiofrequency-ablation" },
        { label: "एपिड्यूरल इंजेक्शन", slug: "lumbar-epidural-injection" },
        { label: "मीडियल ब्रांच ब्लॉक", slug: "medial-branch-block" },
        { label: "SI जॉइंट इंजेक्शन", slug: "si-joint-injection" },
        { label: "स्पाइनल कॉर्ड स्टिमुलेशन", slug: "spinal-cord-stimulation" },
      ],
    },
  },
  mr: {
    heroCity: "सुरत",
    treatmentStepLabel: "टप्पा",
    treatmentSteps: [
      {
        step: "01",
        title: "फिजिओथेरपी आणि पुनर्वसन",
        description: "शारीरिक उपचार, व्यायाम मार्गदर्शन, योग्य सवयी आणि वेदना शास्त्राची माहिती.",
      },
      {
        step: "02",
        title: "सुयोग्य औषधोपचार",
        description: "वेदनेच्या नेमक्या कारणावर काम करणारी पुरावा-आधारित आणि सुरक्षित औषधे.",
      },
      {
        step: "03",
        title: "अचूक इंटरव्हेंशनल उपचार",
        description: "इमेज-गाइडेड इंजेक्शन्स, नर्व्ह ब्लॉक्स आणि शस्त्रक्रियेविना लक्ष्यित प्रक्रिया.",
      },
      {
        step: "04",
        title: "प्रगत न्यूरोमॉड्युलेशन",
        description: "तीव्र जुनाट वेदनांसाठी स्पायनल कॉर्ड स्टिम्युलेशन आणि आधुनिक तंत्रज्ञान.",
      },
    ],
    conditionsViewAll: "सर्व स्थिती पहा",
    featuredConditions: [
      { name: "सायटिका (Sciatica)", slug: "sciatica", description: "कंबरेपासून पायापर्यंत पसरणाऱ्या वेदना, अनेकदा डिस्क हर्निएशनमुळे.", color: "#1565c0" },
      { name: "लंबर स्पाइनल स्टेनोसिस (Spinal Stenosis)", slug: "lumbar-spinal-stenosis", description: "मणक्याचा मार्ग अरुंद झाल्यामुळे चालताना पायात जडपणा किंवा वेदना.", color: "#6a1b9a" },
      { name: "सर्व्हायकल रॅडिक्युलोपॅथी (Cervical Radiculopathy)", slug: "cervical-radiculopathy", description: "मानेतील नस दबल्यामुळे खांद्यात व हातामध्ये होणाऱ्या वेदना.", color: "#00695c" },
      { name: "फॅसेट जॉइंट सिंड्रोम (Facet Joint Syndrome)", slug: "facet-joint-syndrome", description: "मणक्याच्या लहान फॅसेट सांध्यांमधून निर्माण होणाऱ्या वेदना.", color: "#e65100" },
      { name: "कॉम्प्लेक्स रीजनल पेन सिंड्रोम (CRPS)", slug: "complex-regional-pain-syndrome", description: "नसा व संवेदनांच्या असंतुलनामुळे होणाऱ्या दीर्घकालीन वेदना.", color: "#c62828" },
      { name: "ट्रायजेमिनल न्यूराल्जिया (Trigeminal Neuralgia)", slug: "trigeminal-neuralgia", description: "ट्रायजेमिनल नसेच्या त्रासामुळे चेहऱ्यावर विजेच्या धक्क्यासारख्या वेदना.", color: "#6a1b9a" },
      { name: "गुडघ्याचा ऑस्टियोआर्थरायटिस (Knee Osteoarthritis)", slug: "knee-osteoarthritis", description: "गुडघ्यातील कार्टिलेजच्या झीजेमुळे होणाऱ्या वेदना व ताठरपणा.", color: "#2e7d32" },
      { name: "सॅक्रोइलियाक डिसफंक्शन (SI Joint Pain)", slug: "sacroiliac-dysfunction", description: "कंबर आणि खुब्याच्या जोड्यातील (SI Joint) वेदना.", color: "#1a3f6b" },
    ],
    featuredProcedures: [
      { name: "रेडिओफ्रिक्वेन्सी अ‍ॅब्लेशन (RFA)", desc: "फॅसेट सांधे आणि नसांमुळे होणाऱ्या वेदना शांत करण्याची प्रक्रिया.", slug: "radiofrequency-ablation", tag: "फ्लोरोस्कोपी-गाइडेड" },
      { name: "लंबर एपिड्युरल इंजेक्शन", desc: "नसांच्या मुळांवरील सूज कमी करण्यासाठी अचूक औषधोपचार.", slug: "lumbar-epidural-injection", tag: "फ्लोरोस्कोपी-गाइडेड" },
      { name: "मीडियल ब्रांच ब्लॉक", desc: "फॅसेट सांध्याच्या वेदनेची अचूक खात्री करण्यासाठी तपासणी ब्लॉक.", slug: "medial-branch-block", tag: "निदान प्रक्रिया" },
      { name: "SI जॉइंट इंजेक्शन", desc: "सॅक्रोइलियाक सांध्याच्या त्रासासाठी अचूक उपचार.", slug: "si-joint-injection", tag: "इमेज-गाइडेड" },
      { name: "स्पायनल कॉर्ड स्टिम्युलेशन", desc: "जुनाट व कठीण वेदनांसाठी प्रगत न्यूरोमॉड्युलेशन उपचार.", slug: "spinal-cord-stimulation", tag: "न्यूरोमॉड्युलेशन" },
      { name: "ट्रिगर पॉइंट इंजेक्शन", desc: "स्नायूंमधील वेदनादायक गाठींपासून आराम मिळवण्यासाठी.", slug: "trigger-point-injection", tag: "अल्ट्रासाऊंड-गाइडेड" },
    ],
    redFlagsBadge: "तातडीने वैद्यकीय मदत घ्या",
    redFlags: [
      { title: "कॉडा इक्विना सिंड्रोम (Cauda Equina)", description: "मांडीच्या आतील भागात बधिरपणा किंवा मलमूत्र नियंत्रणात अडचण. तातडीची आपत्कालीन तपासणी आवश्यक.", urgency: "आपत्कालीन", isEmergency: true },
      { title: "वाढणारा स्नायूंचा अशक्तपणा", description: "हात किंवा पायात अशक्तपणा वाढणे, विशेषतः पाऊल उचलता न येणे (Foot drop). त्वरित तपासणी करा.", urgency: "तातडीचे", isEmergency: false },
      { title: "मणक्याला गंभीर दुखापत (Spinal Trauma)", description: "अपघातानंतर नसांची लक्षणे दिसल्यास त्वरित इमेजिंग आणि डॉक्टरी सल्ला घ्या.", urgency: "आपत्कालीन", isEmergency: true },
    ],
    doctorReadProfile: "संपूर्ण माहिती वाचा",
    articlesReadSuffix: "वाचन वेळ",
    featuredArticles: [
      { slug: "understanding-disc-herniation-and-nerve-pain", title: "स्लिप डिस्क आणि नसांच्या वेदना समजून घ्या", category: "मणका (Spine)", readTime: "8 मिनिटे", excerpt: "डिस्क नसांच्या मुळांवर कसा दाब आणते आणि दाह कसा होतो ते सोप्या भाषेत समजून घ्या." },
      { slug: "the-neuroscience-of-chronic-pain", title: "जुनाट वेदनांचे विज्ञान (Chronic Pain)", category: "जुनाट वेदना", readTime: "12 मिनिटे", excerpt: "सेंट्रल सेन्सिटायझेशन आणि मज्जासंस्थेतील बदल सोप्या शब्दांत." },
      { slug: "radiofrequency-ablation-what-to-expect", title: "रेडिओफ्रिक्वेन्सी अ‍ॅब्लेशन: काय अपेक्षा ठेवावी", category: "प्रक्रिया", readTime: "6 मिनिटे", excerpt: "RFA प्रक्रियेच्या तयारीपासून ते बरे होण्यापर्यंतची टप्प्याटप्प्याने माहिती." },
    ],
    watch: {
      title: "पहा आणि शिका (Watch & Learn)",
      subtitle: "ज्या रुग्णांना आराम मिळाला त्यांचे अनुभव ऐका आणि 3D अ‍ॅनिमेशनद्वारे उपचार समजून घ्या.",
      tabAll: "सर्व व्हिडिओ आणि कथा",
      tabTestimonial: "रुग्णांचे अनुभव",
      tabAnimation: "मेडिकल अ‍ॅनिमेशन",
      storiesHeading: "रुग्णांच्या बरे होण्याच्या कथा",
      youtubePlaylist: "यूट्यूब प्लेलिस्ट पहा (9+ कथा) →",
      animationsHeading: "3D शरीरशास्त्र आणि प्रक्रिया अ‍ॅनिमेशन",
      youtubeAnimations: "संपूर्ण लायब्ररी पहा (16+ व्हिडिओ) →",
      viewAllVideos: "सर्व व्हिडिओ आणि कथा पहा",
    },
    testimonialsChrome: {
      ratingPrefix: "रेटिंग स्कोअर:",
      of5BasedOn: "5 पैकी,",
      reviewSingular: "पुनरावलोकनावर आधारित",
      reviewPlural: "पुनरावलोकनांवर आधारित",
      reviewWord: "पुनरावलोकन",
      ofWord: "पैकी",
    },
    headerCall: "कॉल करा +91 97696 82366",
    footer: {
      location: "सुरत, गुजरात, भारत",
      disclaimerLabel: "वैद्यकीय अस्वीकरण:",
      rightsSuffix: "THE PAINKILLER MD. सर्व हक्क राखीव.",
      voiceCredit: "व्हॉईस सिंथेसिस: Indic-Speak (Bodhan AI / AI4Bharat)",
      conditions: [
        { label: "सायटिका (Sciatica)", slug: "sciatica" },
        { label: "स्पाइनल स्टेनोसिस", slug: "lumbar-spinal-stenosis" },
        { label: "सर्व्हायकल रॅडिक्युलोपॅथी", slug: "cervical-radiculopathy" },
        { label: "CRPS", slug: "complex-regional-pain-syndrome" },
        { label: "ट्रायजेमिनल न्यूराल्जिया", slug: "trigeminal-neuralgia" },
      ],
      procedures: [
        { label: "रेडिओफ्रिक्वेन्सी अ‍ॅब्लेशन", slug: "radiofrequency-ablation" },
        { label: "एपिड्युरल इंजेक्शन्स", slug: "lumbar-epidural-injection" },
        { label: "मीडियल ब्रांच ब्लॉक्स", slug: "medial-branch-block" },
        { label: "SI जॉइंट इंजेक्शन्स", slug: "si-joint-injection" },
        { label: "स्पायनल कॉर्ड स्टिम्युलेशन", slug: "spinal-cord-stimulation" },
      ],
    },
  },
  gu: {
    heroCity: "સુરત",
    treatmentStepLabel: "તબક્કો",
    treatmentSteps: [
      {
        step: "01",
        title: "ફિઝિયોથેરાપી અને પુનર્વસન",
        description: "શારીરિક થેરાપી, કસરત માર્ગદર્શન, યોગ્ય મુદ્રા અને દુખાવાના વિજ્ઞાનની સમજ.",
      },
      {
        step: "02",
        title: "સંતુલિત દવા વ્યવસ્થાપન",
        description: "દુખાવાના ચોક્કસ કારણને લક્ષ્ય બનાવતી પુરાવા-આધારિત અને સુરક્ષિત દવાઓ.",
      },
      {
        step: "03",
        title: "ચોક્કસ ઇન્ટરવેન્શનલ સારવાર",
        description: "ઇમેજ-ગાઇડેડ ઇન્જેક્શન, નર્વ બ્લોક અને સર્જરી વગરની સચોટ પ્રક્રિયાઓ.",
      },
      {
        step: "04",
        title: "અદ્યતન ન્યુરોમોડ્યુલેશન",
        description: "જટિલ અને લાંબા સમયના દુખાવા માટે સ્પાઇનલ કોર્ડ સ્ટિમ્યુલેશન ટેકનોલોજી.",
      },
    ],
    conditionsViewAll: "બધી સ્થિતિઓ જુઓ",
    featuredConditions: [
      { name: "સાયટિકા (Sciatica)", slug: "sciatica", description: "કમરના નીચેના ભાગથી પગ સુધી જતો દુખાવો, ઘણીવાર ડિસ્ક હર્નિએશનને કારણે.", color: "#1565c0" },
      { name: "લમ્બર સ્પાઇનલ સ્ટેનોસિસ (Spinal Stenosis)", slug: "lumbar-spinal-stenosis", description: "કરોડરજ્જુની નળી સાંકડી થવાથી ચાલતી વખતે પગમાં ભારેપણું કે દુખાવો.", color: "#6a1b9a" },
      { name: "સર્વાઇકલ રેડિક્યુલોપેથી (Cervical Radiculopathy)", slug: "cervical-radiculopathy", description: "ગરદનમાં નસ દબાવાથી ખભા અને હાથમાં થતો દુખાવો.", color: "#00695c" },
      { name: "ફેસેટ જોઇન્ટ સિન્ડ્રોમ (Facet Joint Syndrome)", slug: "facet-joint-syndrome", description: "કરોડરજ્જુના નાના ફેસેટ સાંધામાંથી થતો દુખાવો.", color: "#e65100" },
      { name: "કોમ્પ્લેક્સ રીજનલ પેઇન સિન્ડ્રોમ (CRPS)", slug: "complex-regional-pain-syndrome", description: "નસો અને સંવેદનાના અસંતુલન સાથે જોડાયેલો લાંબા સમયનો દુખાવો.", color: "#c62828" },
      { name: "ટ્રાઇજેમિનલ ન્યુરાલ્જિયા (Trigeminal Neuralgia)", slug: "trigeminal-neuralgia", description: "ટ્રાઇજેમિનલ નસની તકલીફથી ચહેરા પર વીજળીના ઝટકા જેવો દુખાવો.", color: "#6a1b9a" },
      { name: "ઘૂંટણનો ઓસ્ટિઓઆર્થરાઇટિસ (Knee Osteoarthritis)", slug: "knee-osteoarthritis", description: "ઘૂંટણના કાર્ટિલેજના ઘસારાથી થતો દુખાવો અને જકડાઈ જવાની તકલીફ.", color: "#2e7d32" },
      { name: "સેક્રોઇલિયાક ડિસફંક્શન (SI Joint Pain)", slug: "sacroiliac-dysfunction", description: "કમર અને થાપાના સાંધા (SI Joint) માંથી થતો દુખાવો.", color: "#1a3f6b" },
    ],
    featuredProcedures: [
      { name: "રેડિયોફ્રીક્વન્સી એબ્લેશન (RFA)", desc: "ફેસેટ સાંધા અને નસના દુખાવાને શાંત કરવાની સચોટ પ્રક્રિયા.", slug: "radiofrequency-ablation", tag: "ફ્લોરોસ્કોપી-ગાઇડેડ" },
      { name: "લમ્બર એપિડ્યુરલ ઇન્જેક્શન", desc: "નસોના મૂળમાં સોજો ઘટાડવા માટે ચોક્કસ દવા વિતરણ.", slug: "lumbar-epidural-injection", tag: "ફ્લોરોસ્કોપી-ગાઇડેડ" },
      { name: "મીડિયલ બ્રાન્ચ બ્લોક", desc: "ફેસેટ સાંધાના દુખાવાની સચોટ ઓળખ માટે નિદાન બ્લોક.", slug: "medial-branch-block", tag: "નિદાન પ્રક્રિયા" },
      { name: "SI જોઇન્ટ ઇન્જેક્શન", desc: "સેક્રોઇલિયાક સાંધાના દુખાવા માટે ચોક્કસ ઇન્જેક્શન.", slug: "si-joint-injection", tag: "ઇમેજ-ગાઇડેડ" },
      { name: "સ્પાઇનલ કોર્ડ સ્ટિમ્યુલેશન", desc: "લાંબા સમયના જટિલ દુખાવા માટે અદ્યતન ન્યુરોમોડ્યુલેશન.", slug: "spinal-cord-stimulation", tag: "ન્યુરોમોડ્યુલેશન" },
      { name: "ટ્રિગર પોઇન્ટ ઇન્જેક્શન", desc: "સ્નાયુઓની દુખાવાવાળી ગાંઠોમાં રાહત માટેની સારવાર.", slug: "trigger-point-injection", tag: "અલ્ટ્રાસાઉન્ડ-ગાઇડેડ" },
    ],
    redFlagsBadge: "તાત્કાલિક તબીબી સલાહ લો",
    redFlags: [
      { title: "કોડા ઇક્વિના સિન્ડ્રોમ (Cauda Equina)", description: "સાથળની અંદર સુન્નપણું અથવા પેશાબ-ઝાડાના નિયંત્રણમાં તકલીફ. તાત્કાલિક ઇમરજન્સી તપાસ જરૂરી છે.", urgency: "ઇમરજન્સી", isEmergency: true },
      { title: "વધતી જતી સ્નાયુની નબળાઈ", description: "હાથ કે પગમાં નબળાઈ વધવી, ખાસ કરીને પગ લટકી જવો (Foot drop). તરત જ તપાસ કરાવો.", urgency: "તાત્કાલિક", isEmergency: false },
      { title: "કરોડરજ્જુની ગંભીર ઈજા (Spinal Trauma)", description: "ઈજા પછી નસોના લક્ષણો દેખાય તો તરત જ ઇમેજિંગ અને ડોક્ટરની સલાહ જરૂરી છે.", urgency: "ઇમરજન્સી", isEmergency: true },
    ],
    doctorReadProfile: "સંપૂર્ણ પરિચય વાંચો",
    articlesReadSuffix: "વાંચન સમય",
    featuredArticles: [
      { slug: "understanding-disc-herniation-and-nerve-pain", title: "સ્લિપ ડિસ્ક અને નસોના દુખાવાને સમજવું", category: "કરોડરજ્જુ", readTime: "8 મિનિટ", excerpt: "ડિસ્ક નસોના મૂળ પર કેવી રીતે દબાણ કરે છે અને સોજાની પ્રક્રિયા કેવી રીતે થાય છે." },
      { slug: "the-neuroscience-of-chronic-pain", title: "ક્રોનિક પેઇન (લાંબા સમયના દુખાવા)નું વિજ્ઞાન", category: "લાંબા સમયનો દુખાવો", readTime: "12 મિનિટ", excerpt: "સેન્ટ્રલ સેન્સિટાઇઝેશન અને ન્યુરોપ્લાસ્ટિસિટીને સરળ શબ્દોમાં સમજો." },
      { slug: "radiofrequency-ablation-what-to-expect", title: "રેડિયોફ્રીક્વન્સી એબ્લેશન: શું અપેક્ષા રાખવી", category: "પ્રક્રિયાઓ", readTime: "6 મિનિટ", excerpt: "RFA પ્રક્રિયાની તૈયારીથી લઈને રિકવરી સુધીની સંપૂર્ણ માર્ગદર્શિકા." },
    ],
    watch: {
      title: "જુઓ અને શીખો (Watch & Learn)",
      subtitle: "જે દર્દીઓને રાહત મળી તેમના અનુભવો સાંભળો, અને 3D એનાટોમી તથા પ્રક્રિયા એનિમેશન જુઓ.",
      tabAll: "બધા વિડિઓ અને વાર્તાઓ",
      tabTestimonial: "દર્દીઓના અનુભવો",
      tabAnimation: "મેડિકલ એનિમેશન",
      storiesHeading: "દર્દીઓના સાજા થવાના અનુભવો",
      youtubePlaylist: "યુટ્યુબ પ્લેલિસ્ટ જુઓ (9+ વાર્તાઓ) →",
      animationsHeading: "3D એનાટોમી અને પ્રક્રિયા એનિમેશન",
      youtubeAnimations: "સંપૂર્ણ લાઇબ્રેરી જુઓ (16+ વિડિઓ) →",
      viewAllVideos: "બધા વિડિઓ અને વાર્તાઓ જુઓ",
    },
    testimonialsChrome: {
      ratingPrefix: "રેટિંગ સ્કોર:",
      of5BasedOn: "5 માંથી,",
      reviewSingular: "સમીક્ષા પર આધારિત",
      reviewPlural: "સમીક્ષાઓ પર આધારિત",
      reviewWord: "સમીક્ષા",
      ofWord: "માંથી",
    },
    headerCall: "કૉલ કરો +91 97696 82366",
    footer: {
      location: "સુરત, ગુજરાત, ભારત",
      disclaimerLabel: "તબીબી અસ્વીકરણ:",
      rightsSuffix: "THE PAINKILLER MD. સર્વ હકો સુરક્ષિત.",
      voiceCredit: "વૉઇસ સિન્થેસિસ: Indic-Speak (Bodhan AI / AI4Bharat)",
      conditions: [
        { label: "સાયટિકા (Sciatica)", slug: "sciatica" },
        { label: "સ્પાઇનલ સ્ટેનોસિસ", slug: "lumbar-spinal-stenosis" },
        { label: "સર્વાઇકલ રેડિક્યુલોપેથી", slug: "cervical-radiculopathy" },
        { label: "CRPS", slug: "complex-regional-pain-syndrome" },
        { label: "ટ્રાઇજેમિનલ ન્યુરાલ્જિયા", slug: "trigeminal-neuralgia" },
      ],
      procedures: [
        { label: "રેડિયોફ્રીક્વન્સી એબ્લેશન", slug: "radiofrequency-ablation" },
        { label: "એપિડ્યુરલ ઇન્જેક્શન", slug: "lumbar-epidural-injection" },
        { label: "મીડિયલ બ્રાન્ચ બ્લોક", slug: "medial-branch-block" },
        { label: "SI જોઇન્ટ ઇન્જેક્શન", slug: "si-joint-injection" },
        { label: "સ્પાઇનલ કોર્ડ સ્ટિમ્યુલેશન", slug: "spinal-cord-stimulation" },
      ],
    },
  },
};
