import type { Locale } from "@/lib/types";

export const REGION_AUDIO_SLUGS: Record<string, string> = {
  head: "head-face",
  neck: "neck-cervical",
  shoulder: "shoulder",
  arm: "arm-elbow",
  hand: "hand-wrist",
  chest: "chest-thoracic",
  back: "lumbar-thoracic-spine",
  hip: "hip-pelvis",
  knee: "knee",
  leg: "leg-shin",
  foot: "foot-ankle",
};

export const AUDIO_UI_LABELS: Record<
  Locale,
  { playingMute: string; listen: string; ariaLabel: string }
> = {
  en: {
    playingMute: "Playing… • Mute",
    listen: "Listen",
    ariaLabel: "Audio narration controls",
  },
  hi: {
    playingMute: "चल रहा है… • म्यूट करें",
    listen: "सुनें",
    ariaLabel: "ऑडियो विवरण नियंत्रण",
  },
  gu: {
    playingMute: "વાગી રહ્યું છે… • મ્યૂટ કરો",
    listen: "સાંભળો",
    ariaLabel: "ઓડિયો વર્ણન નિયંત્રણ",
  },
  mr: {
    playingMute: "सुरू आहे… • म्यूट करा",
    listen: "ऐका",
    ariaLabel: "ऑडिओ वर्णन नियंत्रण",
  },
};

export interface BodyMapNarrationEntry {
  slug: string;
  scripts: Record<Locale, string>;
}

export const BODY_MAP_NARRATION: Record<string, BodyMapNarrationEntry> = {
  head: {
    slug: "head-face",
    scripts: {
      en: "Pain in the head or face can feel overwhelming, especially when it interferes with daily life. Common causes include migraine, tension headaches, cluster headaches, and trigeminal neuralgia. Often, this comes from sensitive cranial nerves, blood vessel changes, or tight jaw and temple muscles. Understanding the exact nerve pathway helps us guide calm, targeted care. This information is educational, and not a medical diagnosis.",
      hi: "सिर या चेहरे का दर्द रोज़मर्रा के कामों को बहुत मुश्किल बना सकता है। इसके आम कारणों में माइग्रेन, तनाव से होने वाला सिरदर्द, क्लस्टर हेडेक और ट्राइजेमिनल न्यूराल्जिया शामिल हैं। कई बार यह चेहरे की संवेदनशील नसों में जलन, रक्त वाहिकाओं में बदलाव या जबड़े की मांसपेशियों के खिंचाव से जुड़ा होता है। सही कारण समझने से सटीक और सुरक्षित इलाज तय करने में मदद मिलती है। यह जानकारी केवल मार्गदर्शन के लिए है।",
      gu: "માથા કે ચહેરાનો દુખાવો રોજિંદા જીવનને ખૂબ અસર કરી શકે છે. તેના સામાન્ય કારણોમાં માઇગ્રેન, તણાવથી થતો માથાનો દુખાવો, ક્લસ્ટર હેડેક અને ટ્રાઇજેમિનલ ન્યુરાલ્જિયાનો સમાવેશ થાય છે. ઘણીવાર આ ચહેરાની સંવેદનશીલ નસોમાં બળતરા, રક્તવાહિનીઓના ફેરફાર કે જડબાના સ્નાયુઓના તાણને કારણે થાય છે. યોગ્ય તપાસથી શાંત અને સચોટ સારવાર પસંદ કરી શકાય છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
      mr: "डोके किंवा चेहऱ्यावरील वेदना दैनंदिन आयुष्यावर मोठा परिणाम करू शकतात. याच्या सामान्य कारणांमध्ये मायग्रेन, तणावामुळे होणारी डोकेदुखी, क्लस्टर हेडेक आणि ट्रायजेमिनल न्यूराल्जिया यांचा समावेश होतो. अनेकदा चेहऱ्यावरील संवेदनशील नसांची जळजळ, रक्तवाहिन्यांमधील बदल किंवा जबड्याच्या स्नायूंवरील ताणामुळे हा त्रास होतो. अचूक कारण समजल्यास योग्य उपचार निवडता येतात. ही माहिती केवळ शैक्षणिक आहे.",
    },
  },
  neck: {
    slug: "neck-cervical",
    scripts: {
      en: "Neck and cervical pain often brings stiffness, or tingling that travels down the shoulder and arm. Common conditions include cervical radiculopathy, spondylosis, whiplash, and thoracic outlet syndrome. Usually, a worn disc, small facet joint, or narrowed nerve opening irritates the C3 to C8 nerve roots. A gentle clinical exam helps pinpoint the source safely. This information is educational, and not a medical diagnosis.",
      hi: "गर्दन का दर्द अक्सर जकड़न लाता है, या कभी-कभी कंधे और हाथ में झुनझुनी के रूप में महसूस होता है। इसके आम कारणों में सर्वाइकल स्पोंडिलोसिस, नस दबना, व्हिपलैश और थोरेसिक आउटलेट सिंड्रोम शामिल हैं। आमतौर पर डिस्क में बदलाव, जोड़ों की सूजन या C3 से C8 नसों पर दबाव इसकी वजह बनते हैं। सही जांच से बिना घबराए उचित उपचार संभव है। यह जानकारी केवल शैक्षणिक है।",
      gu: "ગરદનનો દુખાવો ઘણીવાર જકડાઈ જવાનો અનુભવ આપે છે, અથવા ખભા અને હાથમાં ઝણઝણાટી લાવે છે. તેના સામાન્ય કારણોમાં સર્વાઇકલ સ્પોન્ડિલોસિસ, નસ દબાવી, વ્હિપલેશ અને થોરેસિક આઉટલેટ સિન્ડ્રોમ છે. સામાન્ય રીતે ડિસ્કનો ઘસારો, સાંધાનો સોજો કે C3 થી C8 નસો પર દબાણ આ તકલીફ કરે છે. યોગ્ય ક્લિનિકલ તપાસથી સુરક્ષિત ઉપાય મળી શકે છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
      mr: "मानेचे दुखणे अनेकदा ताठरपणा आणते, किंवा खांद्यापासून हातापर्यंत मुंग्या येण्यासारखे जाणवते. याच्या सामान्य कारणांमध्ये सर्व्हायकल स्पॉन्डिलोसिस, नस दबणे, व्हिप्लॅश आणि थोरॅसिक आऊटलेट सिंड्रोम यांचा समावेश होतो. बहुतेकदा डिस्कमधील बदल, सांध्यांची सूज किंवा C3 ते C8 नसांवरील दाब याला कारणीभूत असतो. योग्य तपासणीतून सुरक्षित उपचार ठरवता येतात. ही माहिती केवळ शैक्षणिक आहे.",
    },
  },
  shoulder: {
    slug: "shoulder",
    scripts: {
      en: "Shoulder pain can make simple movements like reaching overhead or sleeping on your side uncomfortable. Common causes include rotator cuff tendinopathy, frozen shoulder, impingement, and AC joint wear. These develop when tendons rub under the bone, or the joint capsule becomes inflamed around the suprascapular and axillary nerves. Identifying the exact movement trigger guides gentle recovery. This information is educational, and not a medical diagnosis.",
      hi: "कंधे के दर्द में हाथ ऊपर उठाना या करवट लेकर सोना भी मुश्किल हो सकता है। इसके सामान्य कारणों में रोटेटर कफ की समस्या, फ्रोजन शोल्डर, इम्पिंजमेंट और जोड़ का घिसना शामिल हैं। जब कंधे के टेंडन में रगड़ होती है या जोड़ के चारों ओर सूजन आती है, तो सुप्रास्कैपुलर और एक्सिलरी नसें प्रभावित हो सकती हैं। सही कारण की पहचान से आराम पाना आसान होता है। यह जानकारी केवल शैक्षणिक है।",
      gu: "ખભાનો દુખાવો હાથ ઊંચો કરવો કે પડખે સૂવું પણ મુશ્કેલ બનાવી શકે છે. તેના સામાન્ય કારણોમાં રોટેટર કફની તકલીફ, ફ્રોઝન શોલ્ડર, ઇમ્પિન્જમેન્ટ અને સાંધાનો ઘસારો છે. જ્યારે ટેન્ડનમાં ઘર્ષણ થાય કે સાંધાની આસપાસ સોજો આવે ત્યારે સુપ્રાસ્કેપ્યુલર અને એક્ઝિલરી નસો પર અસર થાય છે. યોગ્ય નિદાનથી ધીરજપૂર્વક રાહત મેળવી શકાય છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
      mr: "खांद्याच्या दुखण्यामुळे हात वर करणे किंवा कुशीवर झोपणेही त्रासदायक ठरू शकते. याच्या सामान्य कारणांमध्ये रोटेटर कफची समस्या, फ्रोजन शोल्डर, इम्पिंजमेंट आणि सांध्याची झीज यांचा समावेश होतो. टेंडनवर ताण येणे किंवा सांध्याभोवती सूज आल्यास सुप्रास्कॅप्युलर आणि अ‍ॅक्सिलरी नसांवर परिणाम होऊ शकतो. अचूक कारण समजल्यास योग्य उपचार करता येतात. ही माहिती केवळ शैक्षणिक आहे.",
    },
  },
  arm: {
    slug: "arm-elbow",
    scripts: {
      en: "Aching around the arm or elbow often shows up when gripping, lifting, or bending the joint. Common conditions include tennis elbow, golfer's elbow, cubital tunnel syndrome, and biceps tendon strain. Usually, small repetitive tendon tears or irritation along the radial, ulnar, or median nerves cause this discomfort. Addressing the strain early helps protect strength. This information is educational, and not a medical diagnosis.",
      hi: "बांह या कोहनी का दर्द अक्सर कोई चीज़ पकड़ने, उठाने या कोहनी मोड़ने पर महसूस होता है। इसके आम कारणों में टेनिस एल्बो, गोल्फर एल्बो, क्यूबिटल टनल सिंड्रोम और बाइसेप्स टेंडन खिंचाव शामिल हैं। बार-बार के काम से टेंडन में सूक्ष्म चोट या रेडियल, अलनर और मीडियन नसों में दबाव से यह दर्द होता है। समय पर ध्यान देने से ताकत बनी रहती है। यह जानकारी केवल शैक्षणिक है।",
      gu: "હાથ કે કોણીનો દુખાવો ઘણીવાર વસ્તુ પકડતી વખતે, ઊંચકતી વખતે કે કોણી વાળતી વખતે જણાય છે. તેના સામાન્ય કારણોમાં ટેનિસ એલ્બો, ગોલ્ફર એલ્બો, ક્યુબિટલ ટનલ સિન્ડ્રોમ અને ટેન્ડનનો તાણ છે. વારંવારના ઉપયોગથી ટેન્ડનમાં સૂક્ષ્મ ઈજા કે રેડિયल, અલ્નર અને મીડિયન નસો દબાવાથી આ તકલીફ થાય છે. સમયસર કાળજી લેવાથી હાથની શક્તિ જળવાઈ રહે છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
      mr: "हात किंवा कोपरातील वेदना वस्तू पकडताना, उचलताना किंवा कोपर वाकवताना जाणवतात. याच्या सामान्य कारणांमध्ये टेनिस एल्बो, गोल्फर एल्बो, क्यूबिटल टनेल सिंड्रोम आणि टेंडनचा ताण यांचा समावेश होतो. वारंवार कामामुळे टेंडनला सूक्ष्म इजा किंवा रेडियल, अल्नर आणि मीडियन नसांवर दाब आल्याने हा त्रास होतो. वेळेवर काळजी घेतल्यास ताकद टिकून राहते. ही माहिती केवळ शैक्षणिक आहे.",
    },
  },
  hand: {
    slug: "hand-wrist",
    scripts: {
      en: "Wrist and hand symptoms like numbness, tingling, or finger catching can disrupt everyday tasks. Common causes include carpal tunnel syndrome, De Quervain's tenosynovitis, trigger finger, and palmar fascia thickening. Often, pressure on the median nerve at the wrist or inflammation around the tendon sheaths is responsible, alongside ulnar and radial nerve pathways. This information is educational, and not a medical diagnosis.",
      hi: "कलाई और हाथ में सुन्नपन, झुनझुनी या उंगलियों का अटकना रोज़ के कामों में बाधा डालता है। इसके सामान्य कारणों में कार्पल टनल सिंड्रोम, डी क्वेरवेन टेनोसिनोवाइटिस और ट्रिगर फिंगर शामिल हैं। अक्सर कलाई में मीडियन नर्व पर दबाव या टेंडन के आवरण में सूजन इसकी वजह बनती है। अलनर और रेडियल नसों की जांच से सही कारण समझ आता है। यह जानकारी केवल शैक्षणिक है।",
      gu: "કાંડા અને હાથમાં ખાલી ચડવી, ઝણઝણાટી થવી કે આંગળી અટકી જવી રોજિંદા કામમાં અડચણ લાવે છે. તેના સામાન્ય કારણોમાં કાર્પલ ટનલ સિન્ડ્રોમ, ડી ક્વેર્વેન ટેનોસિનોવાઇટिस અને ટ્રિગર ફિંગરનો સમાવેશ થાય છે. ઘણીવાર કાંડામાં મીડિયન નર્વ પર દબાણ અથવા ટેન્ડનની આસપાસ સોજો આનું કારણ બને છે. યોગ્ય તપાસથી સારવાર સરળ બને છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
      mr: "मनगट आणि हातामध्ये बधिरपणा, मुंग्या येणे किंवा बोट अडकणे दैनंदिन कामात अडथळा आणते. याच्या सामान्य कारणांमध्ये कार्पल टनेल सिंड्रोम, डी क्वेर्वेन टेनोसिनोव्हायटिस आणि ट्रिगर फिंगर यांचा समावेश होतो. बहुतेकदा मनगटातील मीडियन नर्व्हवर दाब किंवा टेंडनच्या आवरणाची सूज याला कारणीभूत असते. योग्य तपासणीतून नेमका मार्ग सापडतो. ही माहिती केवळ शैक्षणिक आहे.",
    },
  },
  chest: {
    slug: "chest-thoracic",
    scripts: {
      en: "Chest wall and upper back discomfort should always be evaluated carefully first to rule out heart or lung causes. Musculoskeletal causes include costochondritis, thoracic radiculopathy, precordial catch, and intercostal neuralgia. These stem from rib cartilage inflammation, thoracic disc irritation, or sensitive intercostal nerves from T1 to T12. Prompt medical assessment ensures safety first. This information is educational, and not a medical diagnosis.",
      hi: "छाती और ऊपरी पीठ के दर्द में सबसे पहले हृदय और फेफड़ों से जुड़े कारणों की सुरक्षित जांच ज़रूरी होती है। मांसपेशियों और नसों से जुड़े कारणों में कॉस्टोकॉन्ड्राइटिस, थोरेसिक रेडिकुलोपैथी और इंटरकोस्टल न्यूराल्जिया शामिल हैं। यह पसलियों के जोड़ की सूजन या T1 से T12 इंटरकोस्टल नसों की संवेदनशीलता से हो सकता है। समय पर डॉक्टर की सलाह लेना सबसे सुरक्षित है। यह जानकारी केवल शैक्षणिक है।",
      gu: "છાતી અને પીઠના ઉપરના ભાગના દુખાવામાં સૌથી પહેલા હૃદય અને ફેફસાંની સલામતી તપાસવી ખૂબ જરૂરી છે. સ્નાયુ અને નસના કારણોમાં કોસ્ટોકોન્ડ્રાઇટિસ, થોરેસિક રેડિક્યુલોપેથી અને ઇન્ટરકોસ્ટલ ન્યુરાલ્જિયાનો સમાવેશ થાય છે. તે પાંસળીના સાંધાના સોજા અથવા T1 થી T12 ઇન્ટરકોસ્ટલ નસોની બળતરાથી થઈ શકે છે. સમયસર ડોક્ટરની સલાહ લેવી સુરक्षित છે. આ માહિતી માત્ર શૈक्षणिक છે.",
      mr: "छाती आणि पाठीच्या वरच्या भागातील दुखण्यात सर्वप्रथम हृदय व फुफ्फुसांची सुरक्षित तपासणी करणे आवश्यक असते. स्नायू आणि नसांच्या कारणांमध्ये कॉस्टोकॉन्ड्रायटिस, थोरॅसिक रॅडिक्युलोपॅथी आणि इंटरकोस्टल न्यूराल्जिया यांचा समावेश होतो. बरगड्यांच्या सांध्यांची सूज किंवा T1 ते T12 इंटरकोस्टल नसांच्या त्रासामुळे हे दुखणे उद्भवू शकते. वैद्यकीय सल्ला घेणे नेहमी सुरक्षित ठरते. ही माहिती केवळ शैक्षणिक आहे.",
    },
  },
  back: {
    slug: "lumbar-thoracic-spine",
    scripts: {
      en: "Lower back and spine pain can stay localized or radiate down the leg. Common causes include sciatica, lumbar spinal stenosis, facet joint syndrome, disc herniation, sacroiliac dysfunction, and spondylolisthesis. This happens when discs, thickened ligaments, or facet joints irritate lumbar L1 to L5, sacral, or sciatic nerves. Understanding which structure hurts guides targeted, non-surgical care. This information is educational, and not a medical diagnosis.",
      hi: "कमर और रीढ़ का दर्द एक जगह रह सकता है या पैर तक नीचे जा सकता है। इसके सामान्य कारणों में साइटिका, लम्बर स्पाइनल स्टेनोसिस, फैसेट जॉइंट सिंड्रोम, स्लिप डिस्क और सैक्रोइलियक जोड़ की समस्या शामिल हैं। यह डिस्क, जोड़ों या लिगामेंट के दबाव से L1 से L5, सेक्रल और साइटिक नसों में जलन के कारण होता है। सही पहचान से बिना सर्जरी सटीक इलाज संभव है। यह जानकारी केवल शैक्षणिक है।",
      gu: "કમર અને કરોડરજ્જુનો દુખાવો એક જગ્યાએ રહી શકે છે અથવા પગ સુધી નીચે જઈ શકે છે. તેના સામાન્ય કારણોમાં સાયટિકા, લમ્બર સ્પાઇનલ સ્ટેનોસિસ, ફેસેટ જોઇન્ટ સિન્ડ્રોમ, સ્લિપ ડિસ્ક અને સેક્રોઇલિયાક સાંધાની તકલીફ છે. ડિસ્ક કે સાંધાના દબાણથી L1 થી L5, સેક્રલ અને સાયટિક નસમાં બળતરા થાય છે. યોગ્ય તપાસથી સર્જરી વગર સચોટ સારવાર મળી શકે છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
      mr: "कंबर आणि मणक्याचे दुखणे एकाच ठिकाणी राहू शकते किंवा पायापर्यंत पसरू शकते. याच्या सामान्य कारणांमध्ये सायटिका, लंबर स्पाइनल स्टेनोसिस, फॅसेट जॉइंट सिंड्रोम, स्लिप डिस्क आणि सॅक्रोइलियाक सांध्याचा त्रास यांचा समावेश होतो. डिस्क किंवा सांध्यांच्या दाबामुळे L1 ते L5, सॅक्रल आणि सायटिक नसांवर परिणाम होतो. अचूक निदानाने शस्त्रक्रियेविना योग्य उपचार ठरवता येतात. ही माहिती केवळ शैक्षणिक आहे.",
    },
  },
  hip: {
    slug: "hip-pelvis",
    scripts: {
      en: "Hip and pelvic pain is often felt in the groin, outer thigh, or deep in the buttock. Common conditions include hip osteoarthritis, greater trochanteric pain syndrome, labral tears, and piriformis syndrome. These involve joint cartilage wear, gluteal tendon irritation, or piriformis muscle pressure on the sciatic, femoral, and obturator nerves. Careful evaluation helps distinguish hip pain from spine pain. This information is educational, and not a medical diagnosis.",
      hi: "कूल्हे और पेल्विस का दर्द अक्सर जांघ के ऊपरी हिस्से, कमर के किनारे या गहराई में महसूस होता है। इसके आम कारणों में हिप ऑस्टियोआर्थराइटिस, ट्रोकेन्टेरिक पेन सिंड्रोम, लेब्रल टियर और पिरिफॉर्मिस सिंड्रोम शामिल हैं। इसमें जोड़ों के कार्टिलेज का घिसना, टेंडन की सूजन या पिरिफॉर्मिस मांसपेशी द्वारा साइटिक और फेमोरल नसों पर दबाव शामिल है। सही जांच से रीढ़ और कूल्हे के दर्द का अंतर स्पष्ट होता है। यह जानकारी केवल शैक्षणिक है।",
      gu: "થાપા અને પેલ્વિસનો દુખાવો ઘણીવાર સાથળના ઉપરના ભાગમાં કે થાપાની બાજુમાં અનુભવાય છે. તેના સામાન્ય કારણોમાં હિપ ઓસ્ટિઓઆર્થરાઇટિસ, ટ્રોકેન્ટેરિક પેઇન સિન્ડ્રોમ, લેબ્રલ ટિયર અને પિરિફોર્મિસ સિન્ડ્રોમ છે. તેમાં કાર્ટિલેજનો ઘસારો, ટેન્ડનનો સોજો કે પિરિફોર્મિસ સ્નાયુ દ્વારા સાયટિક અને ફેમોરલ નસો પર દબાણ હોઈ શકે છે. યોગ્ય તપાસથી દુખાવાનું સાચું મૂળ જાણી શકાય છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
      mr: "खुबा आणि पेल्विसमधील वेदना अनेकदा मांडीच्या वरच्या भागात किंवा बाजूला जाणवतात. याच्या सामान्य कारणांमध्ये हिप ऑस्टियोआर्थरायटिस, ट्रोकँटेरिक पेन सिंड्रोम, लॅब्रल टियर आणि पिरिफॉर्मिस सिंड्रोम यांचा समावेश होतो. यात कार्टिलेजची झीज, टेंडनची सूज किंवा पिरिफॉर्मिस स्नायूमुळे सायटिक आणि फेमोरल नसांवरील दाब समाविष्ट असतो. योग्य तपासणीतून अचूक कारण समजते. ही माहिती केवळ शैक्षणिक आहे.",
    },
  },
  knee: {
    slug: "knee",
    scripts: {
      en: "Knee pain can make walking, climbing stairs, or standing up from a chair difficult. Common causes include knee osteoarthritis, patellofemoral pain, meniscal tears, ACL injuries, and IT band syndrome. These often develop from cartilage wear, kneecap tracking issues, ligament strain, or irritation around the femoral and peroneal nerves. Early, structured care helps preserve mobility. This information is educational, and not a medical diagnosis.",
      hi: "घुटने का दर्द चलने, सीढ़ियां चढ़ने या कुर्सी से उठने को मुश्किल बना सकता है। इसके सामान्य कारणों में घुटने का ऑस्टियोआर्थराइटिस, पटेला दर्द, मेनिस्कस टियर, एसीएल चोट और आईटी बैंड सिंड्रोम शामिल हैं। अक्सर कार्टिलेज के घिसने, लिगामेंट खिंचाव या फेमोरल और पेरोनियल नसों के आसपास संवेदनशीलता से यह होता है। सही समय पर उपचार से चलना-फिरना आसान रहता है। यह जानकारी केवल शैक्षणिक है।",
      gu: "ઘૂંટણનો દુખાવો ચાલવું, દાદર ચડવા કે ખુરશી પરથી ઊભા થવું મુશ્કેલ બનાવી શકે છે. તેના સામાન્ય કારણોમાં ઘૂંટણનો ઓસ્ટિઓઆર્થરાઇટિસ, પટેલોફેમોરલ દુખાવો, મેનિस्कસ ટિયર, એસીએલ ઈજા અને આઈટી બેન્ડ સિન્ડ્રોમ છે. તે કાર્ટિલેજનો ઘસારો, લિગામેન્ટની ઈજા કે ફેમોરલ અને પેરોનિયલ નસોની આસપાસની સંવેદનશીલતાથી થાય છે. સમયસર કાળજીથી હલનચલન સરળ રહે છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
      mr: "गुडघ्याच्या दुखण्यामुळे चालणे, जिने चढणे किंवा खुर्चीवरून उठणे कठीण होऊ शकते. याच्या सामान्य कारणांमध्ये गुडघ्याचा ऑस्टियोआर्थरायटिस, पॅटेलोफेमोरल वेदना, मेनिस्कस टियर, एसीएल इजा आणि आयटी बँड सिंड्रोम यांचा समावेश होतो. कार्टिलेजची झीज, लिगामेंटचा ताण किंवा फेमोरल आणि पेरोनियल नसांभोवतीच्या संवेदनशीलतेमुळे हे होते. वेळेवर काळजी घेतल्यास हालचाल सुलभ राहते. ही माहिती केवळ शैक्षणिक आहे.",
    },
  },
  leg: {
    slug: "leg-shin",
    scripts: {
      en: "Pain, heaviness, or burning in the lower leg and shin can stem from muscles, bones, nerves, or circulation. Common conditions include shin splints, exertional compartment syndrome, peripheral neuropathy, and deep vein thrombosis. These involve tibial stress, raised muscle pressure, or changes in the tibial, peroneal, and saphenous nerves. Sudden swelling or warmth always warrants prompt medical review. This information is educational, and not a medical diagnosis.",
      hi: "टांग और पिंडली में दर्द, भारीपन या जलन मांसपेशियों, हड्डियों, नसों या रक्त प्रवाह से जुड़ी हो सकती है। इसके आम कारणों में शिन स्प्लिंट्स, कम्पार्टमेंट सिंड्रोम, पेरिफेरल न्यूरोपैथी और डीप वेन थ्रोम्बोसिस शामिल हैं। इसमें टिबियल स्ट्रेस, मांसपेशियों में दबाव या टिबियल और पेरोनियल नसों की कमजोरी हो सकती है। अचानक सूजन आने पर तुरंत डॉक्टर को दिखाना ज़रूरी है। यह जानकारी केवल शैक्षणिक है।",
      gu: "પગ અને પિંડીમાં દુખાવો, ભારેપણું કે બળતરા સ્નાયુઓ, હાડકાં, નસો કે રક્ત પરિભ્રમણ સાથે જોડાયેલ હોઈ શકે છે. તેના સામાન્ય કારણોમાં શિન સ્પ્લિન્ટ્સ, કમ્પાર્ટમેન્ટ સિન્ડ્રોમ, પેરિફેરલ ન્યુરોપથી અને ડીપ વેઇન થ્રોમ્બોસિસ છે. અચાનક સોજો કે ગરમાવો જણાય તો તરત જ તબીબી તપાસ કરાવવી જરૂરી છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
      mr: "पाय आणि पोटरीतील वेदना, जडपणा किंवा जळजळ स्नायू, हाडे, नसा किंवा रक्ताभिसरणाशी संबंधित असू शकते. याच्या सामान्य कारणांमध्ये शिन स्प्लिंट्स, कंपार्टमेंट सिंड्रोम, पेरिफेरल न्युरोपॅथी आणि डीप व्हेन थ्रोम्बोसिस यांचा समावेश होतो. अचानक सूज किंवा उष्णता जाणवल्यास त्वरित वैद्यकीय तपासणी करणे महत्त्वाचे आहे. ही माहिती केवळ शैक्षणिक आहे.",
    },
  },
  foot: {
    slug: "foot-ankle",
    scripts: {
      en: "Foot and ankle pain affects every step you take, especially first thing in the morning. Common conditions include plantar fasciitis, ankle sprains, tarsal tunnel syndrome, Morton's neuroma, and Achilles tendinopathy. Usually, small plantar fascia tears, tendon wear, or compression of the tibial and plantar nerves cause these symptoms. Gentle biomechanical and nerve care can restore comfort. This information is educational, and not a medical diagnosis.",
      hi: "पैर और टखने का दर्द हर कदम पर महसूस होता है, खासकर सुबह उठते समय। इसके सामान्य कारणों में प्लांटर फासिआइटिस, टखने की मोच, टार्सल टनल सिंड्रोम, मॉर्टन न्यूरोमा और एचिलीस टेंडिनोपैथी शामिल हैं। अक्सर प्लांटर फासिआ में खिंचाव, टेंडन की कमजोरी या टिबियल और प्लांटर नसों के दबने से यह दर्द होता है। सही देखभाल से चलने में आराम मिलता है। यह जानकारी केवल शैक्षणिक है।",
      gu: "પગ અને ઘૂંટીનો દુખાવો દરેક પગલે અનુભવાય છે, ખાસ કરીને સવારે ઊઠતાની સાથે. તેના સામાન્ય કારણોમાં પ્લાન્ટર ફાસિઆઇટિસ, ઘૂંટીની મચકોડ, ટાર્સલ ટનલ સિન્ડ્રોમ, મોર્ટન ન્યુરોમા અને એચિલિસ ટેન્ડિનોપથી છે. સામાન્ય રીતે પ્લાન્ટર ફાસિઆનો તાણ અથવા ટિબિયલ અને પ્લાન્ટર નસો દબાવાથી આ તકલીફ થાય છે. યોગ્ય સારવારથી ચાલવામાં આરામ મળે છે. આ માહિતી માત્ર શૈક્ષણિક છે.",
      mr: "पाऊल आणि घोट्याचे दुखणे प्रत्येक पावलावर जाणवते, विशेषतः सकाळी उठल्यावर. याच्या सामान्य कारणांमध्ये प्लांटर फॅसिआयटिस, घोट्याची मुरगळ, टार्सल टनेल सिंड्रोम, मॉर्टन न्युरोमा आणि अ‍ॅकिलीस टेंडिनोपॅथी यांचा समावेश होतो. बहुतेकदा प्लांटर फॅसिआवरील ताण किंवा टिबियल व प्लांटर नसा दबल्याने हा त्रास होतो. योग्य काळजीने चालणे सुसह्य होते. ही माहिती केवळ शैक्षणिक आहे.",
    },
  },
};

export function getBodyRegionNarration(
  regionId: string,
  locale: Locale
): { slug: string; text: string } {
  const entry = BODY_MAP_NARRATION[regionId];
  if (!entry) {
    return { slug: regionId, text: "" };
  }
  return {
    slug: entry.slug,
    text: entry.scripts[locale] || entry.scripts.en || "",
  };
}
