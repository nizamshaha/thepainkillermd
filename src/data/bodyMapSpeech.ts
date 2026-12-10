import type { Locale } from "@/lib/types";

export const SPEECH_UI_LABELS: Record<
  Locale,
  { speakingMute: string; readAloud: string; manualAria: string }
> = {
  en: {
    speakingMute: "Speaking… • Mute",
    readAloud: "Read Aloud",
    manualAria: "Audio read-out controls",
  },
  hi: {
    speakingMute: "बोल रहा है… • म्यूट करें",
    readAloud: "सुनें",
    manualAria: "ऑडियो रीड-आउट नियंत्रण",
  },
  gu: {
    speakingMute: "વાંચી રહ્યું છે… • મ્યૂટ કરો",
    readAloud: "સાંભળો",
    manualAria: "ઓડિયો રીડ-આઉટ નિયંત્રણ",
  },
  mr: {
    speakingMute: "वाचत आहे… • म्यूट करा",
    readAloud: "ऐका",
    manualAria: "ऑडिओ रीड-आऊट नियंत्रण",
  },
};

export const BODY_MAP_SPEECH: Record<string, Record<Locale, string>> = {
  head: {
    en: "Head and Face. Common conditions include Trigeminal Neuralgia, Migraine, Tension Headache, and Cluster Headache. Clinical mechanisms may involve cranial nerve five irritation, cerebrovascular changes, myofascial trigger points in the temporalis or masseter, or trigeminal ganglion compression. Related nerves include the Trigeminal nerve and Facial nerve. This information is educational and not a diagnosis.",
    hi: "सिर और चेहरा। सामान्य स्थितियों में ट्राइजेमिनल न्यूराल्जिया, माइग्रेन, टेंशन हेडेक और क्लस्टर हेडेक शामिल हैं। इसके कारणों में क्रेनियल नर्व पाँच में जलन, रक्त वाहिकाओं में बदलाव, जबड़े की मांसपेशियों के ट्रिगर पॉइंट्स या ट्राइजेमिनल गैंग्लियन पर दबाव शामिल हो सकते हैं। संबंधित नसें ट्राइजेमिनल और फेशियल नर्व हैं। यह जानकारी केवल शैक्षिक है, चिकित्सा निदान नहीं।",
    gu: "માથું અને ચહેરો. સામાન્ય સ્થિતિઓમાં ટ્રાઇજેમિનલ ન્યુરાલ્જિયા, માઇગ્રેન, ટેન્શન હેડેક અને ક્લસ્ટર હેડેકનો સમાવેશ થાય છે. તેના કારણોમાં ક્રેનિયલ નર્વ પાંચમાં બળતરા, રક્તવાહિનીના ફેરફારો, સ્નાયુઓના ટ્રિગર પોઇન્ટ્સ અથવા ટ્રાઇજેમિનલ ગેંગ્લિયોન પર દબાણ હોઈ શકે છે. સંબંધિત નસો ટ્રાઇજેમિનલ અને ફેશિયલ નર્વ છે. આ માહિતી માત્ર શૈક્ષણિક છે, નિદાન નથી.",
    mr: "डोके आणि चेहरा. सामान्य स्थितींमध्ये ट्रायजेमिनल न्यूराल्जिया, मायग्रेन, टेन्शन हेडेक आणि क्लस्टर हेडेक यांचा समावेश होतो. यामागील कारणांमध्ये क्रॅनियल नर्व्ह पाचची जळजळ, रक्तवाहिन्यांमधील बदल, स्नायूंचे ट्रिगर पॉइंट्स किंवा ट्रायजेमिनल गँग्लिओनवरील दाब असू शकतो. संबंधित नसा ट्रायजेमिनल आणि फेशियल नर्व्ह आहेत. ही माहिती केवळ शैक्षणिक आहे, वैद्यकीय निदान नाही.",
  },
  neck: {
    en: "Neck and Cervical spine. Common conditions include Cervical Radiculopathy, Cervical Spondylosis, Whiplash, and Thoracic Outlet Syndrome. Clinical mechanisms include cervical disc herniation compressing nerve roots, facet joint arthropathy, foraminal stenosis, and muscle spasm. Related nerves include cervical nerve roots C3 to C8 and the dorsal scapular nerve. This information is educational and not a diagnosis.",
    hi: "गर्दन और सर्वाइकल रीढ़। सामान्य स्थितियों में सर्वाइकल रेडिकुलोपैथी, सर्वाइकल स्पोंडिलोसिस, व्हिपलैश और थोरेसिक आउटलेट सिंड्रोम शामिल हैं। इसके कारणों में सर्वाइकल डिस्क हर्नियेशन से नसों पर दबाव, फैसेट जॉइंट आर्थ्रोपैथी, फोरामिनल स्टेनोसिस और मांसपेशियों की ऐंठन शामिल हैं। संबंधित नसें C3 से C8 सर्वाइकल नर्व रूट्स और डॉर्सल स्कैपुलर नर्व हैं। यह जानकारी केवल शैक्षिक है।",
    gu: "ગરદન અને સર્વાઇકલ કરોડરજ્જુ. સામાન્ય સ્થિતિઓમાં સર્વાઇકલ રેડિક્યુલોપેથી, સર્વાઇકલ સ્પોન્ડિલોસિસ, વ્હિપલેશ અને થોરેસિક આઉટલેટ સિન્ડ્રોમનો સમાવેશ થાય છે. તેના કારણોમાં સર્વાઇકલ ડિસ્ક હર્નિએશન દ્વારા નસ પર દબાણ, ફેસેટ જોઇન્ટ આર્થ્રોપથી, ફોરામિનલ સ્ટેનોસિસ અને સ્નાયુઓનો ખેંચાણ હોઈ શકે છે. સંબંધિત નસો C3 થી C8 સર્વાઇકલ નર્વ રૂટ્સ છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
    mr: "मान आणि सर्व्हायकल मणका. सामान्य स्थितींमध्ये सर्व्हायकल रॅडिक्युलोपॅथी, सर्व्हायकल स्पॉन्डिलोसिस, व्हिप्लॅश आणि थोरॅसिक आउटलेट सिंड्रोम यांचा समावेश होतो. कारणांमध्ये सर्व्हायकल डिस्क हर्निएशनमुळे नसांवर दाब, फॅसेट जॉइंट आर्थ्रोपॅथी, फोरामिनल स्टेनोसिस आणि स्नायूंचा ताण यांचा समावेश होतो. संबंधित नसा C3 ते C8 सर्व्हायकल नर्व्ह रूट्स आहेत. ही माहिती केवळ शैक्षणिक आहे.",
  },
  shoulder: {
    en: "Shoulder. Common conditions include Rotator Cuff Tendinopathy, Frozen Shoulder, Shoulder Impingement, and AC Joint Arthropathy. Clinical mechanisms include subacromial impingement, rotator cuff tendon degeneration, adhesive capsulitis, and glenohumeral joint inflammation. Related nerves include the Suprascapular nerve and Axillary nerve. This information is educational and not a diagnosis.",
    hi: "कंधा। सामान्य स्थितियों में रोटेटर कफ टेंडिनोपैथी, फ्रोजन शोल्डर, शोल्डर इम्पिंजमेंट और एसी जॉइंट आर्थ्रोपैथी शामिल हैं। इसके कारणों में सबएक्रोमियल इम्पिंजमेंट, टेंडन की कमजोरी, एडहेसिव कैप्सुलाइटिस और जोड़ की सूजन शामिल हैं। संबंधित नसें सुप्रास्कैपुलर और एक्सिलरी नर्व हैं। यह जानकारी केवल शैक्षिक है, चिकित्सा निदान नहीं।",
    gu: "ખભો. સામાન્ય સ્થિતિઓમાં રોટેટર કફ ટેન્ડિનોપથી, ફ્રોઝન શોલ્ડર, શોલ્ડર ઇમ્પિન્જમેન્ટ અને એસી જોઇન્ટ આર્થ્રોપથીનો સમાવેશ થાય છે. તેના કારણોમાં સબએક્રોમિયલ ઇમ્પિન્જમેન્ટ, ટેન્ડનનો ઘસારો, એડહેસિવ કેપ્સ્યુલાઇટિસ અને સાંધાનો સોજો હોઈ શકે છે. સંબંધિત નસો સુપ્રાસ્કેપ્યુલર અને એક્ઝિલરી નર્વ છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
    mr: "खांदा. सामान्य स्थितींमध्ये रोटेटर कफ टेंडिनोपॅथी, फ्रोजन शोल्डर, शोल्डर इम्पिंजमेंट आणि एसी जॉइंट आर्थ्रोपॅथी यांचा समावेश होतो. कारणांमध्ये सबअ‍ॅक्रोमियल इम्पिंजमेंट, टेंडनची झीज, अ‍ॅडेसिव्ह कॅप्सुलायटिस आणि सांध्याची सूज यांचा समावेश होतो. संबंधित नसा सुप्रास्कॅप्युलर आणि अ‍ॅक्सिलरी नर्व्ह आहेत. ही माहिती केवळ शैक्षणिक आहे.",
  },
  arm: {
    en: "Arm and Elbow. Common conditions include Lateral Epicondylitis, Medial Epicondylitis, Cubital Tunnel Syndrome, and Bicipital Tendinopathy. Clinical mechanisms include repetitive strain injury, tendon micro-tears, nerve entrapment, and epicondyle inflammation. Related nerves include the Radial, Ulnar, and Median nerves. This information is educational and not a diagnosis.",
    hi: "बांह और कोहनी। सामान्य स्थितियों में टेनिस एल्बो, गोल्फर एल्बो, क्यूबिटल टनल सिंड्रोम और बाइसिपिटल टेंडिनोपैथी शामिल हैं। इसके कारणों में बार-बार खिंचाव, टेंडन में सूक्ष्म चोट और नसों का दबना शामिल हैं। संबंधित नसें रेडियल, अलनर और मीडियन नर्व हैं। यह जानकारी केवल शैक्षिक है।",
    gu: "હાથ અને કોણી. સામાન્ય સ્થિતિઓમાં લેટરલ એપિકોન્ડાઇલાઇટિસ, મીડિયલ એપિકોન્ડાઇલાઇટિસ, ક્યુબિટલ ટનલ સિન્ડ્રોમ અને બાઇસિપિટલ ટેન્ડિનોપથીનો સમાવેશ થાય છે. તેના કારણોમાં વારંવારનો તાણ, ટેન્ડનમાં સૂક્ષ્મ ઈજા અને નસ દબાવી હોઈ શકે છે. સંબંધિત નસો રેડિયल, અલ્નર અને મીડિયન નર્વ છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
    mr: "हात आणि कोपर. सामान्य स्थितींमध्ये लॅटरल एपिकॉन्डिलायटिस, मीडियल एपिकॉन्डिलायटिस, क्यूबिटल टनेल सिंड्रोम आणि बायसिपिटल टेंडिनोपॅथी यांचा समावेश होतो. कारणांमध्ये वारंवार येणारा ताण, टेंडनमधील सूक्ष्म इजा आणि नस दबणे यांचा समावेश होतो. संबंधित नसा रेडियल, अल्नर आणि मीडियन नर्व्ह आहेत. ही माहिती केवळ शैक्षणिक आहे.",
  },
  hand: {
    en: "Hand and Wrist. Common conditions include Carpal Tunnel Syndrome, De Quervain's Tenosynovitis, Trigger Finger, and Dupuytren's Contracture. Clinical mechanisms include median nerve compression at the carpal tunnel, tendon sheath inflammation, flexor tendon nodule formation, and palmar fascia fibrosis. Related nerves include the Median, Ulnar, and Radial nerves. This information is educational and not a diagnosis.",
    hi: "हाथ और कलाई। सामान्य स्थितियों में कार्पल टनल सिंड्रोम, डी क्वेरवेन टेनोसिनोवाइटिस, ट्रिगर फिंगर और डुप्यूट्रेन कॉन्ट्रैक्चर शामिल हैं। इसके कारणों में कलाई में मीडियन नर्व पर दबाव और टेंडन शीथ की सूजन शामिल हैं। संबंधित नसें मीडियन, अलनर और रेडियल नर्व हैं। यह जानकारी केवल शैक्षिक है।",
    gu: "હાથ અને કાંડું. સામાન્ય સ્થિતિઓમાં કાર્પલ ટનલ સિન્ડ્રોમ, ડી ક્વેર્વેન ટેનોસિનોવાઇટિસ, ટ્રિગર ફિંગર અને ડ્યુપ્યુટ્રેન કોન્ટ્રાક્ચરનો સમાવેશ થાય છે. તેના કારણોમાં કાંડામાં મીડિયન નર્વ પર દબાણ અને ટેન્ડન શીથનો સોજો હોઈ શકે છે. સંબંધિત નસો મીડિયન, અલ્નર અને રેડિયલ નર્વ છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
    mr: "हात आणि मनगट. सामान्य स्थितींमध्ये कार्पल टनेल सिंड्रोम, डी क्वेर्वेन टेनोसिनोव्हायटिस, ट्रिगर फिंगर आणि डुप्युट्रेन कॉन्ट्रॅक्चर यांचा समावेश होतो. कारणांमध्ये मनगटातील मीडियन नर्व्हवर दाब आणि टेंडन शीथची सूज यांचा समावेश होतो. संबंधित नसा मीडियन, अल्नर आणि रेडियल नर्व्ह आहेत. ही माहिती केवळ शैक्षणिक आहे.",
  },
  chest: {
    en: "Chest and Thoracic region. Common conditions include Costochondritis, Thoracic Radiculopathy, Precordial Catch Syndrome, and Intercostal Neuralgia. Clinical mechanisms include costochondral junction inflammation, thoracic disc herniation, intercostal nerve irritation, and rib dysfunction. Related nerves include Intercostal nerves T1 to T12 and thoracic nerve roots. This information is educational and not a diagnosis.",
    hi: "छाती और थोरेसिक क्षेत्र। सामान्य स्थितियों में कॉस्टोकॉन्ड्राइटिस, थोरेसिक रेडिकुलोपैथी और इंटरकोस्टल न्यूराल्जिया शामिल हैं। इसके कारणों में पसलियों के जोड़ की सूजन, थोरेसिक डिस्क हर्नियेशन और इंटरकोस्टल नर्व में जलन शामिल हैं। संबंधित नसें T1 से T12 इंटरकोस्टल नर्व्स हैं। यह जानकारी केवल शैक्षिक है।",
    gu: "છાતી અને થોરેસિક ભાગ. સામાન્ય સ્થિતિઓમાં કોસ્ટોકોન્ડ્રાઇટિસ, થોરેસિક રેડિક્યુલોપેથી અને ઇન્ટરકોસ્ટલ ન્યુરાલ્જિયાનો સમાવેશ થાય છે. તેના કારણોમાં પાંસળીના સાંધાનો સોજો, થોરેસિક ડિસ્ક હર્નિએશન અને ઇન્ટરકોસ્ટલ નર્વની બળતરા હોઈ શકે છે. સંબંધિત નસો T1 થી T12 ઇન્ટરકોસ્ટલ નર્વ્સ છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
    mr: "छाती आणि थोरॅसिक भाग. सामान्य स्थितींमध्ये कॉस्टोकॉन्ड्रायटिस, थोरॅसिक रॅडिक्युलोपॅथी आणि इंटरकोस्टल न्यूराल्जिया यांचा समावेश होतो. कारणांमध्ये बरगड्यांच्या सांध्याची सूज, थोरॅसिक डिस्क हर्निएशन आणि इंटरकोस्टल नर्व्हची जळजळ यांचा समावेश होतो. संबंधित नसा T1 ते T12 इंटरकोस्टल नर्व्ह्ज आहेत. ही माहिती केवळ शैक्षणिक आहे.",
  },
  back: {
    en: "Lumbar and Thoracic Spine. Common conditions include Sciatica, Lumbar Spinal Stenosis, Facet Joint Syndrome, Disc Herniation, Sacroiliac Dysfunction, and Spondylolisthesis. Clinical mechanisms include disc herniation compressing nerve roots, ligamentum flavum hypertrophy, facet joint arthropathy, and paraspinal muscle spasm. Related nerves include lumbar nerve roots L1 to L5, sacral roots S1 to S3, and the Sciatic nerve. This information is educational and not a diagnosis.",
    hi: "कमर और थोरेसिक रीढ़। सामान्य स्थितियों में साइटिका, लम्बर स्पाइनल स्टेनोसिस, फैसेट जॉइंट सिंड्रोम, डिस्क हर्नियेशन, सैक्रोइलियक डिस्फंक्शन और स्पोंडिलोलिस्थेसिस शामिल हैं। इसके कारणों में डिस्क द्वारा नसों पर दबाव, लिगामेंट का मोटा होना और मांसपेशियों की ऐंठन शामिल हैं। संबंधित नसें L1 से L5 लम्बर नर्व रूट्स, S1 से S3 और साइटिक नर्व हैं। यह जानकारी केवल शैक्षिक है।",
    gu: "કમર અને થોરેસિક કરોડરજ્જુ. સામાન્ય સ્થિતિઓમાં સાયટિકા, લમ્બર સ્પાઇનલ સ્ટેનોસિસ, ફેસેટ જોઇન્ટ સિન્ડ્રોમ, ડિસ્ક હર્નિએશન, સેક્રોઇલિયાક ડિસફંક્શન અને સ્પોન્ડિલોલિસ્થેસિસનો સમાવેશ થાય છે. તેના કારણોમાં ડિસ્ક દ્વારા નસ પર દબાણ અને સ્નાયુઓનો ખેંચાણ હોઈ શકે છે. સંબંધિત નસો L1 થી L5, S1 થી S3 અને સાયટિક નર્વ છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
    mr: "कंबर आणि थोरॅसिक मणका. सामान्य स्थितींमध्ये सायटिका, लंबर स्पाइनल स्टेनोसिस, फॅसेट जॉइंट सिंड्रोम, डिस्क हर्निएशन, सॅक्रोइलियाक डिसफंक्शन आणि स्पॉन्डिलोलिस्थेसिस यांचा समावेश होतो. कारणांमध्ये डिस्कमुळे नसांवर येणारा दाब आणि स्नायूंचा ताण यांचा समावेश होतो. संबंधित नसा L1 ते L5, S1 ते S3 आणि सायटिक नर्व्ह आहेत. ही माहिती केवळ शैक्षणिक आहे.",
  },
  hip: {
    en: "Hip and Pelvis. Common conditions include Hip Osteoarthritis, Greater Trochanteric Pain Syndrome, Hip Labral Tear, and Piriformis Syndrome. Clinical mechanisms include acetabular cartilage degeneration, gluteal tendon pathology, labral damage, and piriformis muscle compression of the sciatic nerve. Related nerves include the Femoral, Obturator, and Sciatic nerves. This information is educational and not a diagnosis.",
    hi: "कूल्हा और पेल्विस। सामान्य स्थितियों में हिप ऑस्टियोआर्थराइटिस, ग्रेटर ट्रोकेन्टेरिक पेन सिंड्रोम, हिप लेब्रल टियर और पिरिफॉर्मिस सिंड्रोम शामिल हैं। इसके कारणों में कार्टिलेज का घिसना, ग्लूटियल टेंडन की समस्या और पिरिफॉर्मिस मांसपेशी द्वारा साइटिक नर्व पर दबाव शामिल हैं। संबंधित नसें फेमोरल, ऑब्ट्यूरेटर और साइटिक नर्व हैं। यह जानकारी केवल शैक्षिक है।",
    gu: "થાપો અને પેલ્વિસ. સામાન્ય સ્થિતિઓમાં હિપ ઓસ્ટિઓઆર્થરાઇટિસ, ગ્રેટર ટ્રોકેન્ટેરિક પેઇન સિન્ડ્રોમ, હિપ લેબ્રલ ટિયર અને પિરિફોર્મિસ સિન્ડ્રોમનો સમાવેશ થાય છે. તેના કારણોમાં કાર્ટિલેજનો ઘસારો અને પિરિફોર્મિસ સ્નાયુ દ્વારા સાયટિક નર્વ પર દબાણ હોઈ શકે છે. સંબંધિત નસો ફેમોરલ, ઓબ્ટ્યુરેટર અને સાયટિક નર્વ છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
    mr: "खुबा आणि पेल्विस. सामान्य स्थितींमध्ये हिप ऑस्टियोआर्थरायटिस, ग्रेटर ट्रोकँटेरिक पेन सिंड्रोम, हिप लॅब्रल टियर आणि पिरिफॉर्मिस सिंड्रोम यांचा समावेश होतो. कारणांमध्ये कार्टिलेजची झीज आणि पिरिफॉर्मिस स्नायूमुळे सायटिक नर्व्हवर येणारा दाब यांचा समावेश होतो. संबंधित नसा फेमोरल, ऑब्ट्युरेटर आणि सायटिक नर्व्ह आहेत. ही माहिती केवळ शैक्षणिक आहे.",
  },
  knee: {
    en: "Knee. Common conditions include Knee Osteoarthritis, Patellofemoral Syndrome, Meniscal Tear, ACL Injury, and IT Band Syndrome. Clinical mechanisms include articular cartilage loss, patellar maltracking, meniscal degeneration, ligament injury, and lateral retinaculum friction. Related nerves include the Femoral nerve and Common peroneal nerve. This information is educational and not a diagnosis.",
    hi: "घुटना। सामान्य स्थितियों में घुटने का ऑस्टियोआर्थराइटिस, पटेलोफेमोरल सिंड्रोम, मेनिस्कस टियर, एसीएल चोट और आईटी बैंड सिंड्रोम शामिल हैं। इसके कारणों में कार्टिलेज का घिसना, मेनिस्कस क्षति और लिगामेंट की चोट शामिल हैं। संबंधित नसें फेमोरल नर्व और कॉमन पेरोनियल नर्व हैं। यह जानकारी केवल शैक्षिक है।",
    gu: "ઘૂંટણ. સામાન્ય સ્થિતિઓમાં ઘૂંટણનો ઓસ્ટિઓઆર્થરાઇટિસ, પટેલોફેમોરલ સિન્ડ્રોમ, મેનિસ્કસ ટિયર, એસીએલ ઈજા અને આઈટી બેન્ડ સિન્ડ્રોમનો સમાવેશ થાય છે. તેના કારણોમાં કાર્ટિલેજનો ઘસારો, મેનિસ્કસની ક્ષતિ અને લિગામેન્ટની ઈજા હોઈ શકે છે. સંબંધિત નસો ફેમોરલ અને કોમન પેરોનિયલ નર્વ છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
    mr: "गुडघा. सामान्य स्थितींमध्ये गुडघ्याचा ऑस्टियोआर्थरायटिस, पॅटेलोफेमोरल सिंड्रोम, मेनिस्कस टियर, एसीएल इजा आणि आयटी बँड सिंड्रोम यांचा समावेश होतो. कारणांमध्ये कार्टिलेजची झीज, मेनिस्कसची इजा आणि लिगामेंटची दुखापत यांचा समावेश होतो. संबंधित नसा फेमोरल आणि कॉमन पेरोनियल नर्व्ह आहेत. ही माहिती केवळ शैक्षणिक आहे.",
  },
  leg: {
    en: "Leg and Shin. Common conditions include Chronic Exertional Compartment Syndrome, Shin Splints, Peripheral Neuropathy, and Deep Vein Thrombosis. Clinical mechanisms include compartment pressure elevation, medial tibial stress syndrome, peripheral nerve degeneration, and venous thrombosis. Related nerves include the Tibial, Common peroneal, and Saphenous nerves. This information is educational and not a diagnosis.",
    hi: "टांग और पिंडली। सामान्य स्थितियों में कम्पार्टमेंट सिंड्रोम, शिन स्प्लिंट्स, पेरिफेरल न्यूरोपैथी और डीप वेन थ्रोम्बोसिस शामिल हैं। इसके कारणों में मांसपेशी कम्पार्टमेंट में दबाव बढ़ना, टिबियल स्ट्रेस और नसों की कमजोरी शामिल हैं। संबंधित नसें टिबियल, कॉमन पेरोनियल और सैफेनस नर्व हैं। यह जानकारी केवल शैक्षिक है।",
    gu: "પગ અને પિંડી. સામાન્ય સ્થિતિઓમાં કમ્પાર્ટમેન્ટ સિન્ડ્રોમ, શિન સ્પ્લિન્ટ્સ, પેરિફેરલ ન્યુરોપથી અને ડીપ વેઇન થ્રોમ્બોસિસનો સમાવેશ થાય છે. તેના કારણોમાં કમ્પાર્ટમેન્ટ દબાણ વધવું, ટિબિયલ સ્ટ્રેસ અને નસોની નબળાઈ હોઈ શકે છે. સંબંધિત નસો ટિબિયલ, કોમન પેરોનિયલ અને સેફેનસ નર્વ છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
    mr: "पाय आणि पोटरी. सामान्य स्थितींमध्ये कंपार्टमेंट सिंड्रोम, शिन स्प्लिंट्स, पेरिफेरल न्युरोपॅथी आणि डीप व्हेन थ्रोम्बोसिस यांचा समावेश होतो. कारणांमध्ये कंपार्टमेंट दाब वाढणे, टिबियल स्ट्रेस आणि नसांची झीज यांचा समावेश होतो. संबंधित नसा टिबियल, कॉमन पेरोनियल आणि सॅफेनस नर्व्ह आहेत. ही माहिती केवळ शैक्षणिक आहे.",
  },
  foot: {
    en: "Foot and Ankle. Common conditions include Plantar Fasciitis, Ankle Sprain, Tarsal Tunnel Syndrome, Morton's Neuroma, and Achilles Tendinopathy. Clinical mechanisms include plantar fascia micro-tears, ligament injury, tibial nerve entrapment, interdigital nerve compression, and Achilles tendon degeneration. Related nerves include the Tibial, Superficial peroneal, and Medial plantar nerves. This information is educational and not a diagnosis.",
    hi: "पैर और टखना। सामान्य स्थितियों में प्लांटर फासिआइटिस, टखने की मोच, टार्सल टनल सिंड्रोम, मॉर्टन न्यूरोमा और एचिलीस टेंडिनोपैथी शामिल हैं। इसके कारणों में प्लांटर फासिआ में सूक्ष्म चोट, लिगामेंट की मोच और टिबियल नर्व का दबना शामिल हैं। संबंधित नसें टिबियल, सुपरफिशियल पेरोनियल और मीडियल प्लांटर नर्व हैं। यह जानकारी केवल शैक्षिक है।",
    gu: "પગ અને પગની ઘૂંટી. સામાન્ય સ્થિતિઓમાં પ્લાન્ટર ફાસિઆઇટિસ, ઘૂંટીની મચકોડ, ટાર્સલ ટનલ સિન્ડ્રોમ, મોર્ટન ન્યુરોમા અને એચિલિસ ટેન્ડિનોપથીનો સમાવેશ થાય છે. તેના કારણોમાં પ્લાન્ટર ફાસિઆમાં સૂક્ષ્મ ઈજા અને ટિબિયલ નર્વ દબાવી હોઈ શકે છે. સંબંધિત નસો ટિબિયલ અને મીડિયલ પ્લાન્ટર નર્વ છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
    mr: "पाऊल आणि घोटा. सामान्य स्थितींमध्ये प्लांटर फॅसिआयटिस, घोट्याची मुरगळ, टार्सल टनेल सिंड्रोम, मॉर्टन न्युरोमा आणि अ‍ॅकिलीस टेंडिनोपॅथी यांचा समावेश होतो. कारणांमध्ये प्लांटर फॅसिआमधील सूक्ष्म इजा आणि टिबियल नर्व्ह दबणे यांचा समावेश होतो. संबंधित नसा टिबियल आणि मीडियल प्लांटर नर्व्ह आहेत. ही माहिती केवळ शैक्षणिक आहे.",
  },
};

export function getBodyRegionSpeechScript(regionId: string, locale: Locale): string {
  const entry = BODY_MAP_SPEECH[regionId];
  if (!entry) return "";
  return entry[locale] || entry.en || "";
}
