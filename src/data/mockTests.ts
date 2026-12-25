import type { MockTest, ExamTrackId, QuizQuestion } from '../types/bharatprep';

export const EXAM_TRACKS: { id: ExamTrackId; label: string }[] = [
  { id: 'all', label: 'All Exams' },
  { id: 'upsc', label: 'UPSC CSE' },
  { id: 'ssc', label: 'SSC & Banking' },
  { id: 'jee', label: 'JEE & NEET' },
  { id: 'state', label: 'State PSC' },
];

export const MOCK_TESTS: MockTest[] = [
  {
    id: 'daily-polity',
    title: 'Daily Current Affairs & Polity Sprint',
    shortTitle: 'Daily Polity & CA Sprint',
    exam: 'upsc',
    examLabel: 'UPSC · STATE PSC',
    summary:
      'Bilingual test covering Union Budget highlights, Article 280 Finance Commission, and ISRO missions.',
    durationMinutes: 20,
    questionCountDisplay: 8,
    marksCorrect: 2,
    marksWrong: 0.66,
    bilingualLabel: 'EN / हिंदी',
    metaLine: '8 Qs · 20 mins · +2 / -0.66',
    featured: true,
    questions: [
      {
        id: 'dp-1',
        tag: 'INDIAN POLITY · PYQ 2023',
        avgTimeSec: 42,
        correctIndex: 0,
        en: {
          intro: 'Consider the following statements regarding the Finance Commission of India:',
          statements: [
            'It is a quasi-judicial body constituted under Article 280 of the Constitution.',
            'Its recommendations are strictly binding on the Union Government.',
          ],
          ask: 'Which of the statements given above is/are correct?',
          options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
          explanation:
            'The Finance Commission is a constitutional and quasi-judicial body under Article 280. However, its recommendations are strictly advisory in nature and are not binding on the Union Government.',
        },
        hi: {
          intro: 'भारत के वित्त आयोग के संबंध में निम्नलिखित कथनों पर विचार कीजिए:',
          statements: [
            'यह संविधान के अनुच्छेद 280 के तहत गठित एक अर्ध-न्यायिक निकाय है।',
            'इसकी सिफारिशें केंद्र सरकार पर पूरी तरह बाध्यकारी होती हैं।',
          ],
          ask: 'उपर्युक्त में से कौन-सा/से कथन सही है/हैं?',
          options: ['केवल 1', 'केवल 2', '1 और 2 दोनों', 'न तो 1, न ही 2'],
          explanation:
            'वित्त आयोग अनुच्छेद 280 के अंतर्गत गठित एक संवैधानिक एवं अर्ध-न्यायिक निकाय है। परंतु इसकी सिफारिशें केवल सलाहकारी प्रकृति की होती हैं और केंद्र सरकार पर बाध्यकारी नहीं होतीं।',
        },
      },
      {
        id: 'dp-2',
        tag: 'UNION BUDGET · ECONOMY',
        avgTimeSec: 38,
        correctIndex: 1,
        en: {
          intro:
            'Which constitutional article requires the Government of India to lay the Annual Financial Statement (Union Budget) before both Houses of Parliament?',
          options: ['Article 110', 'Article 112', 'Article 114', 'Article 117'],
          explanation:
            'Article 112 mandates the President to lay the Annual Financial Statement of estimated receipts and expenditure before both Houses of Parliament. Article 110 defines Money Bills.',
        },
        hi: {
          intro:
            'संविधान का कौन-सा अनुच्छेद भारत सरकार को संसद के दोनों सदनों के समक्ष वार्षिक वित्तीय विवरण (केंद्रीय बजट) प्रस्तुत करने का निर्देश देता है?',
          options: ['अनुच्छेद 110', 'अनुच्छेद 112', 'अनुच्छेद 114', 'अनुच्छेद 117'],
          explanation:
            'अनुच्छेद 112 के अंतर्गत राष्ट्रपति प्रत्येक वित्तीय वर्ष में संसद के दोनों सदनों के समक्ष वार्षिक वित्तीय विवरण रखवाते हैं। अनुच्छेद 110 धन विधेयक को परिभाषित करता है।',
        },
      },
      {
        id: 'dp-3',
        tag: 'ISRO · SCIENCE & TECH',
        avgTimeSec: 35,
        correctIndex: 2,
        en: {
          intro:
            'Where is the Aditya-L1 solar observatory mission stationed to continuously observe the Sun without occultation?',
          options: [
            'Geostationary Transfer Orbit',
            'Earth-Moon Lagrange Point L2',
            'Sun-Earth Lagrange Point L1',
            'Polar Sun-Synchronous Orbit',
          ],
          explanation:
            'Aditya-L1 orbits around Lagrange Point 1 (L1) of the Sun-Earth system, roughly 1.5 million km from Earth, providing an uninterrupted view of the Sun.',
        },
        hi: {
          intro:
            'सूर्य का बिना किसी ग्रहण के निरंतर अवलोकन करने के लिए आदित्य-L1 सौर वेधशाला मिशन को कहाँ स्थापित किया गया है?',
          options: [
            'भू-स्थिर अंतरण कक्षा (GTO)',
            'पृथ्वी-चंद्रमा लैग्रेंज बिंदु L2',
            'सूर्य-पृथ्वी लैग्रेंज बिंदु L1',
            'ध्रुवीय सूर्य-तुल्यकालिक कक्षा',
          ],
          explanation:
            'आदित्य-L1 को पृथ्वी से लगभग 15 लाख किमी दूर सूर्य-पृथ्वी प्रणाली के लैग्रेंज बिंदु L1 के चारों ओर प्रभामंडल कक्षा में स्थापित किया गया है।',
        },
      },
      {
        id: 'dp-4',
        tag: 'INDIAN POLITY · FUNDAMENTAL RIGHTS',
        avgTimeSec: 40,
        correctIndex: 3,
        en: {
          intro:
            'Under the Constitution of India, which writ is issued by a higher court to a public official asking them to perform an official duty that they have failed to perform?',
          options: ['Habeas Corpus', 'Quo Warranto', 'Certiorari', 'Mandamus'],
          explanation:
            'Mandamus literally means "we command". It is issued by a court to a public official or body directing them to perform a statutory public duty they have refused or neglected.',
        },
        hi: {
          intro:
            'भारत के संविधान के तहत, किसी सार्वजनिक अधिकारी को अपना आधिकारिक कर्तव्य निभाने का आदेश देने के लिए उच्च न्यायालय द्वारा कौन-सी रिट जारी की जाती है?',
          options: ['बंदी प्रत्यक्षीकरण', 'अधिकार पृच्छा', 'उत्प्रेषण', 'परमादेश'],
          explanation:
            'परमादेश (Mandamus) का शाब्दिक अर्थ है "हम आदेश देते हैं"। यह किसी लोक प्राधिकारी को उसके वैधानिक कर्तव्य के पालन हेतु जारी किया जाता है।',
        },
      },
      {
        id: 'dp-5',
        tag: 'CURRENT AFFAIRS · POLITY',
        avgTimeSec: 45,
        correctIndex: 0,
        en: {
          intro: 'Consider the following statements regarding the 16th Finance Commission:',
          statements: [
            'It was constituted under the chairmanship of Dr. Arvind Panagariya.',
            'Its award period covers the five years from April 1, 2025 to March 31, 2030.',
          ],
          ask: 'Which of the statements given above is/are correct?',
          options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
          explanation:
            'The 16th Finance Commission is chaired by Dr. Arvind Panagariya. Its recommendations apply for the five-year period commencing April 1, 2026 (up to March 31, 2031).',
        },
        hi: {
          intro: '16वें वित्त आयोग के संबंध में निम्नलिखित कथनों पर विचार कीजिए:',
          statements: [
            'इसका गठन डॉ. अरविंद पनगढ़िया की अध्यक्षता में किया गया था।',
            'इसकी सिफारिशों की अवधि 1 अप्रैल 2025 से 31 मार्च 2030 तक पाँच वर्षों की है।',
          ],
          ask: 'उपर्युक्त में से कौन-सा/से कथन सही है/हैं?',
          options: ['केवल 1', 'केवल 2', '1 और 2 दोनों', 'न तो 1, न ही 2'],
          explanation:
            '16वें वित्त आयोग के अध्यक्ष डॉ. अरविंद पनगढ़िया हैं। इसकी सिफारिशें 1 अप्रैल 2026 से 31 मार्च 2031 तक पाँच वर्षों के लिए लागू हैं।',
        },
      },
      {
        id: 'dp-6',
        tag: 'INDIAN POLITY · PARLIAMENT',
        avgTimeSec: 36,
        correctIndex: 2,
        en: {
          intro:
            'Who presides over a joint sitting of the two Houses of Parliament summoned under Article 108 of the Constitution?',
          options: [
            'President of India',
            'Chairman of the Rajya Sabha',
            'Speaker of the Lok Sabha',
            'Chief Justice of India',
          ],
          explanation:
            'Under Article 118(4), the Speaker of the Lok Sabha presides over a joint sitting of Parliament, and in their absence, the Deputy Speaker of the Lok Sabha presides.',
        },
        hi: {
          intro:
            'संविधान के अनुच्छेद 108 के तहत बुलाए गए संसद के दोनों सदनों की संयुक्त बैठक की अध्यक्षता कौन करता है?',
          options: [
            'भारत के राष्ट्रपति',
            'राज्यसभा के सभापति',
            'लोकसभा अध्यक्ष',
            'भारत के मुख्य न्यायाधीश',
          ],
          explanation:
            'अनुच्छेद 118(4) के अनुसार संसद के दोनों सदनों की संयुक्त बैठक की अध्यक्षता लोकसभा अध्यक्ष करते हैं।',
        },
      },
      {
        id: 'dp-7',
        tag: 'SPACE · ISRO MISSIONS',
        avgTimeSec: 33,
        correctIndex: 1,
        en: {
          intro:
            'The landing site of Chandrayaan-3\'s Vikram lander near the lunar south pole was officially named:',
          options: ['Tiranga Point', 'Shiv Shakti Point', 'Jawahar Point', 'Pragyan Point'],
          explanation:
            'The Chandrayaan-3 touchdown site was named "Shiv Shakti Point" (while Chandrayaan-2\'s impact site was named "Tiranga Point"), and August 23 is celebrated as National Space Day.',
        },
        hi: {
          intro:
            'चंद्रमा के दक्षिणी ध्रुव के पास चंद्रयान-3 के विक्रम लैंडर के उतरने के स्थान को आधिकारिक तौर पर क्या नाम दिया गया?',
          options: ['तिरंगा पॉइंट', 'शिव शक्ति पॉइंट', 'जवाहर पॉइंट', 'प्रज्ञान पॉइंट'],
          explanation:
            'चंद्रयान-3 के लैंडिंग स्थल को "शिव शक्ति पॉइंट" नाम दिया गया, जबकि चंद्रयान-2 के स्थान को "तिरंगा पॉइंट" कहा जाता है।',
        },
      },
      {
        id: 'dp-8',
        tag: 'CONSTITUTION · AMENDMENTS',
        avgTimeSec: 41,
        correctIndex: 0,
        en: {
          intro:
            'Which Constitutional Amendment Act introduced the Goods and Services Tax (GST) Council under Article 279A?',
          options: ['101st Amendment Act', '102nd Amendment Act', '103rd Amendment Act', '104th Amendment Act'],
          explanation:
            'The 101st Constitutional Amendment Act, 2016 introduced GST and empowered the President to constitute the GST Council under Article 279A.',
        },
        hi: {
          intro:
            'किस संविधान संशोधन अधिनियम ने अनुच्छेद 279A के अंतर्गत वस्तु एवं सेवा कर (GST) परिषद की स्थापना की?',
          options: [
            '101वाँ संशोधन अधिनियम',
            '102वाँ संशोधन अधिनियम',
            '103वाँ संशोधन अधिनियम',
            '104वाँ संशोधन अधिनियम',
          ],
          explanation:
            '101वें संविधान संशोधन अधिनियम, 2016 द्वारा GST लागू किया गया और अनुच्छेद 279A के तहत GST परिषद का प्रावधान जोड़ा गया।',
        },
      },
    ],
  },
  {
    id: 'ssc-cgl-14',
    title: 'SSC CGL Tier-1 Full Mock #14',
    shortTitle: 'SSC CGL Mock #14',
    exam: 'ssc',
    examLabel: 'SSC · BANKING',
    summary:
      'Quantitative aptitude, logical reasoning, general awareness, and English comprehension set modeled on Tier-1 pattern.',
    durationMinutes: 30,
    questionCountDisplay: 6,
    marksCorrect: 2,
    marksWrong: 0.5,
    bilingualLabel: 'EN / हिंदी',
    metaLine: '6 Qs · 30 mins · Bilingual',
    questions: [
      {
        id: 'ssc-1',
        tag: 'QUANT · PERCENTAGE',
        avgTimeSec: 48,
        correctIndex: 1,
        en: {
          intro:
            'A student scores 32% marks and fails by 18 marks. Another scores 42% marks and gets 12 marks more than the passing marks. What are the maximum marks?',
          options: ['250', '300', '320', '400'],
          explanation:
            'Difference in percentage = 42% − 32% = 10%. Difference in marks = 12 − (−18) = 30. Hence 10% = 30, so 100% = 300 maximum marks.',
        },
        hi: {
          intro:
            'एक छात्र 32% अंक प्राप्त करता है और 18 अंकों से अनुत्तीर्ण हो जाता है। दूसरा छात्र 42% अंक प्राप्त करता है और उत्तीर्ण अंकों से 12 अंक अधिक लाता है। पूर्णांक कितने हैं?',
          options: ['250', '300', '320', '400'],
          explanation:
            'प्रतिशत का अंतर = 42% − 32% = 10%। अंकों का अंतर = 18 + 12 = 30। अतः 10% = 30, इसलिए पूर्णांक = 300।',
        },
      },
      {
        id: 'ssc-2',
        tag: 'REASONING · NUMBER SERIES',
        avgTimeSec: 36,
        correctIndex: 2,
        en: {
          intro: 'Find the missing term in the series: 7, 14, 28, 56, ?, 224',
          options: ['96', '104', '112', '128'],
          explanation: 'Each successive term is doubled (×2). 56 × 2 = 112, and 112 × 2 = 224.',
        },
        hi: {
          intro: 'श्रृंखला में लुप्त संख्या ज्ञात कीजिए: 7, 14, 28, 56, ?, 224',
          options: ['96', '104', '112', '128'],
          explanation: 'प्रत्येक पद पिछली संख्या का दोगुना (×2) है। 56 × 2 = 112।',
        },
      },
      {
        id: 'ssc-3',
        tag: 'GENERAL AWARENESS · HISTORY',
        avgTimeSec: 28,
        correctIndex: 0,
        en: {
          intro: 'Who founded the Brahmo Samaj in Calcutta in 1828?',
          options: ['Raja Ram Mohan Roy', 'Swami Dayananda Saraswati', 'Jyotirao Phule', 'Ishwar Chandra Vidyasagar'],
          explanation:
            'Raja Ram Mohan Roy founded the Brahmo Sabha (later Brahmo Samaj) in August 1828 to promote monotheism and social reform.',
        },
        hi: {
          intro: '1828 में कलकत्ता में ब्रह्म समाज की स्थापना किसने की थी?',
          options: ['राजा राममोहन राय', 'स्वामी दयानंद सरस्वती', 'ज्योतिराव फुले', 'ईश्वर चंद्र विद्यासागर'],
          explanation: 'राजा राममोहन राय ने 1828 में सामाजिक और धार्मिक सुधार हेतु ब्रह्म समाज की स्थापना की थी।',
        },
      },
      {
        id: 'ssc-4',
        tag: 'QUANT · TIME & WORK',
        avgTimeSec: 52,
        correctIndex: 3,
        en: {
          intro:
            'Pipe A can fill a tank in 12 hours and Pipe B can fill it in 18 hours. If both are opened together, how long will they take to fill the tank?',
          options: ['6.0 hours', '6.5 hours', '7.0 hours', '7.2 hours'],
          explanation:
            'Combined rate = 1/12 + 1/18 = 5/36 tank/hour. Total time = 36/5 = 7.2 hours (7 hours 12 minutes).',
        },
        hi: {
          intro:
            'पाइप A एक टंकी को 12 घंटे में और पाइप B उसे 18 घंटे में भर सकता है। यदि दोनों पाइप एक साथ खोल दिए जाएँ, तो टंकी कितने समय में भर जाएगी?',
          options: ['6.0 घंटे', '6.5 घंटे', '7.0 घंटे', '7.2 घंटे'],
          explanation:
            'दोनों की संयुक्त दर = 1/12 + 1/18 = 5/36। अतः कुल समय = 36/5 = 7.2 घंटे।',
        },
      },
      {
        id: 'ssc-5',
        tag: 'STATIC GK · GEOGRAPHY',
        avgTimeSec: 30,
        correctIndex: 1,
        en: {
          intro: 'Which river is known as the "Dakshin Ganga" (Ganga of the South)?',
          options: ['Krishna', 'Godavari', 'Kaveri', 'Mahanadi'],
          explanation:
            'The Godavari is the longest peninsular river in India (~1,465 km) and is called the Dakshin Ganga due to its length and cultural significance.',
        },
        hi: {
          intro: 'किस नदी को "दक्षिण गंगा" के नाम से जाना जाता है?',
          options: ['कृष्णा', 'गोदावरी', 'कावेरी', 'महानदी'],
          explanation: 'गोदावरी प्रायद्वीपीय भारत की सबसे लंबी नदी (~1,465 किमी) है जिसे दक्षिण गंगा कहा जाता है।',
        },
      },
      {
        id: 'ssc-6',
        tag: 'QUANT · PROFIT & LOSS',
        avgTimeSec: 46,
        correctIndex: 2,
        en: {
          intro:
            'An article is sold for ₹540 at a loss of 10%. At what price should it be sold to gain 20%?',
          options: ['₹648', '₹680', '₹720', '₹750'],
          explanation: '90% of CP = ₹540 → CP = ₹600. For 20% gain, SP = 1.2 × 600 = ₹720.',
        },
        hi: {
          intro:
            'एक वस्तु को 10% की हानि पर ₹540 में बेचा जाता है। 20% लाभ प्राप्त करने के लिए उसे किस मूल्य पर बेचना चाहिए?',
          options: ['₹648', '₹680', '₹720', '₹750'],
          explanation: 'क्रय मूल्य का 90% = ₹540 ⇒ क्रय मूल्य = ₹600। 20% लाभ पर विक्रय मूल्य = ₹720।',
        },
      },
    ],
  },
  {
    id: 'jee-physics-25',
    title: 'JEE Main 2025 Shift-1 Physics PYQ',
    shortTitle: 'JEE Physics PYQ',
    exam: 'jee',
    examLabel: 'JEE · NEET',
    summary:
      'High-weightage numerical and conceptual questions from Optics, Modern Physics, Electrostatics, and Mechanics.',
    durationMinutes: 45,
    questionCountDisplay: 6,
    marksCorrect: 4,
    marksWrong: 1,
    bilingualLabel: 'EN / हिंदी',
    metaLine: '6 Qs · 45 mins · +4 / -1',
    questions: [
      {
        id: 'jee-1',
        tag: 'OPTICS · PYQ 2025',
        avgTimeSec: 65,
        correctIndex: 1,
        en: {
          intro:
            'In Young\'s double-slit experiment, if the separation between slits is halved and the screen distance is doubled, the fringe width becomes:',
          options: ['2 times', '4 times', 'Half', 'Unchanged'],
          explanation:
            'Fringe width β = λD / d. Replacing D → 2D and d → d/2 yields β\' = λ(2D)/(d/2) = 4(λD/d) = 4β.',
        },
        hi: {
          intro:
            'यंग के द्वि-स्लिट प्रयोग में यदि स्लिटों के बीच की दूरी आधी कर दी जाए और पर्दे की दूरी दोगुनी कर दी जाए, तो फ्रिंज की चौड़ाई हो जाएगी:',
          options: ['2 गुना', '4 गुना', 'आधी', 'अपरिवर्तित'],
          explanation:
            'फ्रिंज चौड़ाई β = λD / d। D को 2D और d को d/2 करने पर नई चौड़ाई β\' = 4β हो जाती है।',
        },
      },
      {
        id: 'jee-2',
        tag: 'MODERN PHYSICS · PYQ',
        avgTimeSec: 55,
        correctIndex: 0,
        en: {
          intro:
            'The de Broglie wavelength λ of a particle of mass m moving with kinetic energy K is proportional to:',
          options: ['1 / √K', '√K', '1 / K', 'K'],
          explanation: 'Since momentum p = √(2mK) and λ = h/p = h/√(2mK), wavelength λ ∝ 1/√K.',
        },
        hi: {
          intro:
            'गतिज ऊर्जा K से गतिशील m द्रव्यमान के कण की डी-ब्रॉग्ली तरंगदैर्ध्य λ किसके अनुक्रमानुपाती होती है?',
          options: ['1 / √K', '√K', '1 / K', 'K'],
          explanation: 'संवेग p = √(2mK) और λ = h/p = h/√(2mK) होता है, अतः λ ∝ 1/√K।',
        },
      },
      {
        id: 'jee-3',
        tag: 'ELECTROSTATICS · PYQ',
        avgTimeSec: 60,
        correctIndex: 2,
        en: {
          intro:
            'The electric field inside a hollow uniformly charged conducting sphere of radius R at distance r < R from the center is:',
          options: ['kQ / R²', 'kQ / r²', 'Zero', 'kQr / R³'],
          explanation:
            'By Gauss\'s Law, the enclosed charge inside any Gaussian surface of radius r < R within a hollow conductor is zero, so E = 0.',
        },
        hi: {
          intro:
            'R त्रिज्या वाले एकसमान आवेशित खोखले चालक गोले के अंदर केंद्र से r < R दूरी पर विद्युत क्षेत्र होता है:',
          options: ['kQ / R²', 'kQ / r²', 'शून्य', 'kQr / R³'],
          explanation: 'गॉस नियम के अनुसार खोखले चालक के भीतर परिबद्ध आवेश शून्य होता है, इसलिए विद्युत क्षेत्र शून्य होता है।',
        },
      },
      {
        id: 'jee-4',
        tag: 'THERMODYNAMICS · PYQ',
        avgTimeSec: 50,
        correctIndex: 3,
        en: {
          intro:
            'For an ideal gas undergoing an isothermal expansion at temperature T, the change in internal energy ΔU is:',
          options: ['Positive', 'Negative', 'Equal to nRT', 'Zero'],
          explanation:
            'Internal energy of an ideal gas depends solely on temperature. In an isothermal process ΔT = 0, therefore ΔU = 0.',
        },
        hi: {
          intro:
            'ताप T पर समतापी प्रसार से गुजर रही एक आदर्श गैस के लिए आंतरिक ऊर्जा में परिवर्तन ΔU क्या होगा?',
          options: ['धनात्मक', 'ऋणात्मक', 'nRT के बराबर', 'शून्य'],
          explanation: 'आदर्श गैस की आंतरिक ऊर्जा केवल ताप पर निर्भर करती है। समतापी प्रक्रिया में ΔT = 0, अतः ΔU = 0।',
        },
      },
      {
        id: 'jee-5',
        tag: 'MECHANICS · ROTATION',
        avgTimeSec: 58,
        correctIndex: 1,
        en: {
          intro:
            'The moment of inertia of a solid uniform sphere of mass M and radius R about its diameter is:',
          options: ['(2/3) MR²', '(2/5) MR²', '(1/2) MR²', '(3/5) MR²'],
          explanation:
            'For a solid sphere about its diameter, I = (2/5)MR². (A hollow spherical shell has I = (2/3)MR².)',
        },
        hi: {
          intro:
            'M द्रव्यमान और R त्रिज्या वाले एक ठोस एकसमान गोले का उसके व्यास के परितः जड़त्व आघूर्ण होता है:',
          options: ['(2/3) MR²', '(2/5) MR²', '(1/2) MR²', '(3/5) MR²'],
          explanation: 'ठोस गोले के व्यास के परितः जड़त्व आघूर्ण I = (2/5)MR² होता है।',
        },
      },
      {
        id: 'jee-6',
        tag: 'SEMICONDUCTORS · LOGIC',
        avgTimeSec: 40,
        correctIndex: 0,
        en: {
          intro:
            'In a forward-biased p-n junction diode, the width of the depletion layer:',
          options: ['Decreases', 'Increases', 'Remains constant', 'Becomes infinite'],
          explanation:
            'Forward bias opposes the built-in potential barrier, lowering it and narrowing the depletion region so majority carriers diffuse easily.',
        },
        hi: {
          intro: 'अग्र बायसित p-n संधि डायोड में अवक्षय परत (depletion layer) की चौड़ाई:',
          options: ['घटती है', 'बढ़ती है', 'स्थिर रहती है', 'अनंत हो जाती है'],
          explanation: 'अग्र बायस विभव प्राचीर को कम करता है, जिससे अवक्षय परत की चौड़ाई घट जाती है।',
        },
      },
    ],
  },
  {
    id: 'state-gk-1',
    title: 'UPPSC & BPSC State GK Paper-I',
    shortTitle: 'State GK Paper-I',
    exam: 'state',
    examLabel: 'STATE PSC',
    summary:
      'Focused revision on regional history, geography, heritage sites, and Panchayati Raj institutions for UPPSC & BPSC.',
    durationMinutes: 40,
    questionCountDisplay: 6,
    marksCorrect: 2,
    marksWrong: 0.66,
    bilingualLabel: 'Hindi & EN',
    metaLine: '6 Qs · 40 mins · Hindi & EN',
    questions: [
      {
        id: 'st-1',
        tag: 'BIHAR HISTORY · BPSC',
        avgTimeSec: 34,
        correctIndex: 2,
        en: {
          intro: 'Where did Mahatma Gandhi launch his first Satyagraha movement in India in 1917?',
          options: ['Kheda', 'Ahmedabad', 'Champaran', 'Bardoli'],
          explanation:
            'In April 1917, Mahatma Gandhi launched the Champaran Satyagraha in Bihar against the oppressive tinkathia indigo cultivation system.',
        },
        hi: {
          intro: '1917 में महात्मा गांधी ने भारत में अपना पहला सत्याग्रह आंदोलन कहाँ प्रारंभ किया था?',
          options: ['खेड़ा', 'अहमदाबाद', 'चंपारण', 'बारदोली'],
          explanation: 'अप्रैल 1917 में बिहार के चंपारण में तिनकठिया नील प्रणाली के विरुद्ध गांधी जी ने प्रथम सत्याग्रह शुरू किया।',
        },
      },
      {
        id: 'st-2',
        tag: 'UP GEOGRAPHY · UPPSC',
        avgTimeSec: 32,
        correctIndex: 0,
        en: {
          intro: 'Which is the only district in Uttar Pradesh that shares its border with four Indian states?',
          options: ['Sonbhadra', 'Saharanpur', 'Lalitpur', 'Balia'],
          explanation:
            'Sonbhadra borders Madhya Pradesh, Chhattisgarh, Jharkhand, and Bihar—making it the only district in India touching four states.',
        },
        hi: {
          intro: 'उत्तर प्रदेश का कौन-सा एकमात्र जिला चार राज्यों की सीमा को स्पर्श करता है?',
          options: ['सोनभद्र', 'सहारनपुर', 'ललितपुर', 'बलिया'],
          explanation: 'सोनभद्र जिला मध्य प्रदेश, छत्तीसगढ़, झारखंड और बिहार की सीमाओं को स्पर्श करता है।',
        },
      },
      {
        id: 'st-3',
        tag: 'POLITY · PANCHAYATI RAJ',
        avgTimeSec: 40,
        correctIndex: 1,
        en: {
          intro: 'Which Constitutional Amendment granted constitutional status to Panchayati Raj Institutions?',
          options: ['71st Amendment', '73rd Amendment', '74th Amendment', '86th Amendment'],
          explanation:
            'The 73rd Amendment Act, 1992 added Part IX and the Eleventh Schedule, giving constitutional status to rural local self-government.',
        },
        hi: {
          intro: 'किस संविधान संशोधन द्वारा पंचायती राज संस्थाओं को संवैधानिक दर्जा प्रदान किया गया?',
          options: ['71वाँ संशोधन', '73वाँ संशोधन', '74वाँ संशोधन', '86वाँ संशोधन'],
          explanation: '73वें संविधान संशोधन अधिनियम, 1992 द्वारा भाग IX और ग्यारहवीं अनुसूची जोड़ी गई।',
        },
      },
      {
        id: 'st-4',
        tag: 'ANCIENT HISTORY · HERITAGE',
        avgTimeSec: 30,
        correctIndex: 3,
        en: {
          intro: 'The ancient Buddhist university of Nalanda was established during the reign of which Gupta ruler?',
          options: ['Chandragupta I', 'Samudragupta', 'Skandagupta', 'Kumaragupta I'],
          explanation: 'Nalanda Mahavihara was founded in the 5th century CE under the patronage of Kumaragupta I.',
        },
        hi: {
          intro: 'प्राचीन नालंदा विश्वविद्यालय की स्थापना किस गुप्त शासक के शासनकाल में हुई थी?',
          options: ['चंद्रगुप्त प्रथम', 'समुद्रगुप्त', 'स्कंदगुप्त', 'कुमारगुप्त प्रथम'],
          explanation: 'नालंदा महाविहार की स्थापना 5वीं शताब्दी में गुप्त सम्राट कुमारगुप्त प्रथम के समय हुई थी।',
        },
      },
      {
        id: 'st-5',
        tag: 'UP HERITAGE · UPPSC',
        avgTimeSec: 35,
        correctIndex: 1,
        en: {
          intro: 'At which place did Gautama Buddha deliver his very first sermon (Dharmachakra Pravartana)?',
          options: ['Bodh Gaya', 'Sarnath', 'Kushinagar', 'Shravasti'],
          explanation: 'After attaining enlightenment at Bodh Gaya, Buddha gave his first sermon to five ascetics at Deer Park in Sarnath, near Varanasi.',
        },
        hi: {
          intro: 'गौतम बुद्ध ने अपना प्रथम उपदेश (धर्मचक्र प्रवर्तन) किस स्थान पर दिया था?',
          options: ['बोधगया', 'सारनाथ', 'कुशीनगर', 'श्रावस्ती'],
          explanation: 'गौतम बुद्ध ने वाराणसी के समीप सारनाथ (ऋषिपत्तनम) में अपने पाँच शिष्यों को प्रथम उपदेश दिया था।',
        },
      },
      {
        id: 'st-6',
        tag: 'GEOGRAPHY · RIVERS',
        avgTimeSec: 38,
        correctIndex: 0,
        en: {
          intro: 'The Son river joins the Ganga near which city in Bihar?',
          options: ['Patna', 'Bhagalpur', 'Buxar', 'Munger'],
          explanation: 'Originating near Amarkantak, the Son river flows north-east and meets the Ganga near Danapur/Patna.',
        },
        hi: {
          intro: 'सोन नदी बिहार के किस शहर के पास गंगा नदी में मिलती है?',
          options: ['पटना', 'भागलपुर', 'बक्सर', 'मुंगेर'],
          explanation: 'अमरकंटक से निकलने वाली सोन नदी पटना (दानापुर) के समीप गंगा में मिलती है।',
        },
      },
    ],
  },
  {
    id: 'upsc-csat-1',
    title: 'UPSC Prelims CSAT Reasoning Set',
    shortTitle: 'CSAT Reasoning Set',
    exam: 'upsc',
    examLabel: 'UPSC CSE',
    summary:
      'Practice number system, logical deduction, seating arrangements, and data sufficiency under Prelims CSAT marking.',
    durationMinutes: 50,
    questionCountDisplay: 6,
    marksCorrect: 2.5,
    marksWrong: 0.83,
    bilingualLabel: 'EN / हिंदी',
    metaLine: '6 Qs · 50 mins · +2.5 / -0.83',
    questions: [
      {
        id: 'csat-1',
        tag: 'CSAT · NUMBER SYSTEM',
        avgTimeSec: 60,
        correctIndex: 2,
        en: {
          intro: 'What is the unit digit of the product 7¹⁰⁵ × 3⁶⁷?',
          options: ['1', '3', '9', '7'],
          explanation:
            'Cyclicity of 7 and 3 is 4. 105 mod 4 = 1 → unit digit of 7¹⁰⁵ is 7. 67 mod 4 = 3 → unit digit of 3⁶⁷ is 7 (3³ = 27). Product unit digit: 7 × 7 = 49 → 9.',
        },
        hi: {
          intro: 'गुणनफल 7¹⁰⁵ × 3⁶⁷ का इकाई अंक क्या होगा?',
          options: ['1', '3', '9', '7'],
          explanation:
            '7 और 3 की चक्रीयता 4 होती है। 7¹⁰⁵ का इकाई अंक = 7¹ = 7 और 3⁶⁷ का इकाई अंक = 3³ = 7। अतः 7 × 7 = 49 ⇒ इकाई अंक 9।',
        },
      },
      {
        id: 'csat-2',
        tag: 'CSAT · LOGICAL REASONING',
        avgTimeSec: 55,
        correctIndex: 0,
        en: {
          intro: 'Consider the following statements:',
          statements: ['All rivers are mountains.', 'No mountain is an ocean.'],
          ask: 'Which conclusion logically follows?',
          options: ['No river is an ocean', 'Some oceans are rivers', 'All mountains are rivers', 'None of the above'],
          explanation:
            'Since the entire set of rivers lies inside mountains, and mountains have no overlap with oceans, no river can be an ocean.',
        },
        hi: {
          intro: 'निम्नलिखित कथनों पर विचार कीजिए:',
          statements: ['सभी नदियाँ पर्वत हैं।', 'कोई पर्वत महासागर नहीं है।'],
          ask: 'कौन-सा निष्कर्ष तार्किक रूप से अनुसरण करता है?',
          options: ['कोई नदी महासागर नहीं है', 'कुछ महासागर नदियाँ हैं', 'सभी पर्वत नदियाँ हैं', 'इनमें से कोई नहीं'],
          explanation: 'चूँकि सभी नदियाँ पर्वतों के अंतर्गत आती हैं और कोई पर्वत महासागर नहीं है, इसलिए कोई नदी महासागर नहीं हो सकती।',
        },
      },
      {
        id: 'csat-3',
        tag: 'CSAT · CLOCKS',
        avgTimeSec: 50,
        correctIndex: 1,
        en: {
          intro: 'What is the smaller angle between the hour and minute hands of a clock at 3:30?',
          options: ['60°', '75°', '80°', '90°'],
          explanation:
            'Angle = |30H − (11/2)M| = |30(3) − 5.5(30)| = |90 − 165| = 75°.',
        },
        hi: {
          intro: '3:30 बजे घड़ी की घंटे और मिनट की सुइयों के बीच छोटा कोण कितना होगा?',
          options: ['60°', '75°', '80°', '90°'],
          explanation: 'कोण = |30H − 5.5M| = |90 − 165| = 75°।',
        },
      },
      {
        id: 'csat-4',
        tag: 'CSAT · PERMUTATION',
        avgTimeSec: 58,
        correctIndex: 3,
        en: {
          intro: 'In how many distinct ways can the letters of the word "DELHI" be arranged?',
          options: ['24', '60', '96', '120'],
          explanation: 'DELHI has 5 distinct letters. Total arrangements = 5! = 5 × 4 × 3 × 2 × 1 = 120.',
        },
        hi: {
          intro: 'शब्द "DELHI" के अक्षरों को कितने अलग-अलग तरीकों से व्यवस्थित किया जा सकता है?',
          options: ['24', '60', '96', '120'],
          explanation: 'DELHI में 5 भिन्न अक्षर हैं। कुल क्रमचय = 5! = 120।',
        },
      },
      {
        id: 'csat-5',
        tag: 'CSAT · AVERAGE SPEED',
        avgTimeSec: 54,
        correctIndex: 0,
        en: {
          intro:
            'A train travels from A to B at 60 km/h and returns from B to A at 40 km/h. What is its average speed for the entire round trip?',
          options: ['48 km/h', '50 km/h', '52 km/h', '45 km/h'],
          explanation: 'Average speed for equal distances = 2xy / (x + y) = (2 × 60 × 40) / 100 = 48 km/h.',
        },
        hi: {
          intro:
            'एक ट्रेन A से B तक 60 किमी/घंटा से जाती है और B से A तक 40 किमी/घंटा से लौटती है। पूरी यात्रा की औसत गति क्या है?',
          options: ['48 किमी/घंटा', '50 किमी/घंटा', '52 किमी/घंटा', '45 किमी/घंटा'],
          explanation: 'समान दूरी के लिए औसत गति = 2xy / (x + y) = (2 × 60 × 40) / 100 = 48 किमी/घंटा।',
        },
      },
      {
        id: 'csat-6',
        tag: 'CSAT · DIRECTION SENSE',
        avgTimeSec: 42,
        correctIndex: 2,
        en: {
          intro:
            'A person walks 4 km North, then turns East and walks 3 km. How far is the person from the starting point?',
          options: ['7 km', '6 km', '5 km', '4.5 km'],
          explanation: 'By Pythagoras theorem: distance = √(4² + 3²) = √25 = 5 km.',
        },
        hi: {
          intro:
            'एक व्यक्ति 4 किमी उत्तर चलता है, फिर पूर्व मुड़कर 3 किमी चलता है। वह प्रारंभिक बिंदु से कितनी दूरी पर है?',
          options: ['7 किमी', '6 किमी', '5 किमी', '4.5 किमी'],
          explanation: 'पाइथागोरस प्रमेय से: दूरी = √(4² + 3²) = √25 = 5 किमी।',
        },
      },
    ],
  },
];

export function findQuestionById(
  questionId: string
): { question: QuizQuestion; test: MockTest } | null {
  for (const test of MOCK_TESTS) {
    const q = test.questions.find((item) => item.id === questionId);
    if (q) {
      return { question: q, test };
    }
  }
  return null;
}
