import type { CitizenProfile, DisplayOpportunity, FallbackOpportunity, Language, ScoredEntry } from '@/types';

export const FALLBACK_DATASET: FallbackOpportunity[] = [
  {
    id: 'mahadbt-postmatric',
    type: 'Government',
    keywords: ['student', 'engineering', 'education', 'scholarship', 'fee', 'tuition', 'college', '12th', 'diploma', 'शिष्यवृत्ती', 'छात्र', 'शिक्षा'],
    name: { en: 'MahaDBT – Post Matric Tuition Fee & Exam Fee Reimbursement', hi: 'महाडीबीटी – पोस्ट मैट्रिक शिक्षण शुल्क व परीक्षा शुल्क प्रतिपूर्ति', mr: 'महाडीबीटी – पदव्युत्तर शिक्षण शुल्क व परीक्षा शुल्क परतावा' },
    provider: { en: 'Govt. of Maharashtra, Dept. of Social Justice & Special Assistance', hi: 'महाराष्ट्र शासन, सामाजिक न्याय व विशेष सहाय्य विभाग', mr: 'महाराष्ट्र शासन, समाज कल्याण व विशेष सहाय्य विभाग' },
    whyYouQualify: {
      en: 'As a student from an eligible category with family income under the state limit, your tuition and exam fees are fully reimbursable.',
      hi: 'पात्र श्रेणी के छात्र होने और परिवार की आय राज्य सीमा से कम होने से आपका शुल्क पूरी तरह प्रतिपूर्तिशील है।',
      mr: 'पात्र श्रेणीतील विद्यार्थी असल्याने आणि कौटुंबिक उत्पन्न राज्य मर्यादेखाल असल्याने तुमची शुल्क पूर्णपणे परतावणीत होते.',
    },
    benefitAmount: { en: '100% tuition fee + exam fee reimbursement (per state rate card)', hi: '100% ट्यूशन शुल्क + परीक्षा शुल्क प्रतिपूर्ति', mr: '100% शिक्षण शुल्क + परीक्षा शुल्क परतावा' },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Domicile Certificate', 'Caste/Category Certificate', 'Income Certificate (Non-Creamy Layer)', 'College Fee Receipt', 'Previous Year Marksheet'],
      hi: ['आधार कार्ड', 'डोमिसाइल प्रमाणपत्र', 'जाति/श्रेणी प्रमाणपत्र', 'आय प्रमाणपत्र (नॉन-क्रीमी लेयर)', 'कॉलेज शुल्क रसीद', 'पिछली मार्कशीट'],
      mr: ['आधार कार्ड', 'रहिवासी दाखला', 'जाती/श्रेणी प्रमाणपत्र', 'उत्पन्न दाखला (नॉन-क्रीमी लेयर)', 'कॉलेज शुल्क पावती', 'मागील वर्षाची गुणपत्रिका'],
    },
    howToApply: {
      en: ['Register on mahadbt.maharashtra.gov.in with Aadhaar + mobile OTP', 'Fill the "Student" application and upload documents', 'College verification → fee reimbursed to bank account'],
      hi: ['mahadbt.maharashtra.gov.in पर आधार + मोबाइल OTP से रजिस्टर करें', '"Student" आवेदन भरें और दस्तावेज़ अपलोड करें', 'कॉलेज सत्यापन → शुल्क बैंक खाते में जमा'],
      mr: ['mahadbt.maharashtra.gov.in वर आधार + मोबाइल OTP नोंदणी करा', '"Student" अर्ज भरा आणि दस्तऐवज अपलोड करा', 'महाविद्यालय सत्यापन → शुल्क बँक खात्यात जमा'],
    },
  },
  {
    id: 'majhi-ladki-bahin',
    type: 'Government',
    keywords: ['woman', 'women', 'female', 'lady', 'mahila', 'income support', 'महिला', 'लडकी', 'स्त्री'],
    name: { en: 'Majhi Ladki Bahin Yojana', hi: 'माझी लाडकी बहिण योजना', mr: 'माझी लाडकी बहिण योजना' },
    provider: { en: 'Govt. of Maharashtra, Women & Child Development Dept.', hi: 'महाराष्ट्र शासन, महिला व बाल विकास विभाग', mr: 'महाराष्ट्र शासन, महिला व बाल विकास विभाग' },
    whyYouQualify: {
      en: 'Women aged 21–65 from families with income up to ₹2.5 lakh receive direct monthly income support.',
      hi: '₹2.5 लाख तक आय वाले परिवारों की 21–65 वर्ष की महिलाओं को सीधी मासिक आर्थिक सहायता मिलती है।',
      mr: '₹2.5 लाखांपर्यंत उत्पन्न असलेल्या कुटुंबांतील 21–65 वर्षे महिलांना थेट मासिक आर्थिक मदत मिळते.',
    },
    benefitAmount: { en: '₹1,500 per month (₹18,000/year) directly to bank account', hi: '₹1,500 प्रति माह (₹18,000/वर्ष) सीधे बैंक खाते में', mr: '₹1,500 दर महिन्याला (₹18,000/वर्षी) थेट बँक खात्यात' },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Domicile Certificate (15 yrs in Maharashtra)', 'Income Certificate', 'Bank Passbook (Aadhaar-linked)', 'Ration Card'],
      hi: ['आधार कार्ड', 'डोमिसाइल प्रमाणपत्र (15 वर्ष महाराष्ट्र)', 'आय प्रमाणपत्र', 'बैंक पासबुक (आधार लिंक्ड)', 'राशन कार्ड'],
      mr: ['आधार कार्ड', 'रहिवासी दाखला (15 वर्षे महाराष्ट्र)', 'उत्पन्न दाखला', 'बँक पासबुक (आधार-लिंक)', 'रेशन कार्ड'],
    },
    howToApply: {
      en: ['Visit ladakibahin.maharashtra.gov.in or your nearest Setu centre', 'Fill the form with Aadhaar + income details', 'Track approval; money arrives via DBT after e-KYC'],
      hi: ['ladakibahin.maharashtra.gov.in या नज़दीकी सेटु केंद्र जाएँ', 'आधार + आय विवरण के साथ फॉर्म भरें', 'e-KYC के बाद DBT से राशि आती है'],
      mr: ['ladakibahin.maharashtra.gov.in किंवा जवळच्या सेतू केंद्रात जा', 'आधार + उत्पन्न तपशीलांसह अर्ज भरा', 'e-KYC नंतर DBT द्वारे रक्कम येते'],
    },
  },
  {
    id: 'pm-kisan',
    type: 'Government',
    keywords: ['farmer', 'farming', 'agriculture', 'land', 'crop', 'kisan', 'किसान', 'शेतकरी', 'शेती'],
    name: { en: 'PM-KISAN + Namo Shetkari Mahasanman Nidhi', hi: 'पीएम-किसान + नमो शेतकरी महासन्मान निधि', mr: 'पीएम-किसान + नमो शेतकरी महासन्मान निधी' },
    provider: { en: 'Ministry of Agriculture (Centre) + Govt. of Maharashtra', hi: 'कृषि मंत्रालय (केंद्र) + महाराष्ट्र शासन', mr: 'कृषि मंत्रालय (केंद्र) + महाराष्ट्र शासन' },
    whyYouQualify: {
      en: 'Landholding farmer families get combined Central + State income support once enrolled with valid land records.',
      hi: 'वैध भूमि रिकॉर्ड के साथ पंजीकृत भूमिधारक किसान परिवारों को केंद्र + राज्य की संयुक्त आय सहायता मिलती है।',
      mr: 'वैध जमीन दाखल्यासह नोंदणीकृत जमीनधारक शेतकरी कुटुंबांना केंद्र + राज्य संयुक्त उत्पन्न मदत मिळते.',
    },
    benefitAmount: { en: '₹12,000/year total (₹6,000 PM-KISAN + ₹6,000 Namo Shetkari)', hi: 'कुल ₹12,000/वर्ष (₹6,000 PM-KISAN + ₹6,000 नमो शेतकरी)', mr: 'एकूण ₹12,000/वर्षी (₹6,000 PM-KISAN + ₹6,000 नमो शेतकरी)' },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Land Records (7/12 Extract)', 'Bank Passbook', 'PAN Card (for land above 2 ha)', 'Mobile linked to Aadhaar'],
      hi: ['आधार कार्ड', 'भूमि रिकॉर्ड (7/12 उतारा)', 'बैंक पासबुक', 'पैन कार्ड (2 हेक्टेयर से अधिक)', 'आधार से लिंक मोबाइल'],
      mr: ['आधार कार्ड', 'जमीन दाखला (7/12 उतारा)', 'बँक पासबुक', 'पॅन कार्ड (2 हेक्टरपेक्षा जास्त)', 'आधारशी लिंक मोबाइल'],
    },
    howToApply: {
      en: ['Register at pmkisan.gov.in or your local CSC / Agriculture Officer', 'Verify land records and e-KYC', '₹2,000 lands every 4 months per scheme, straight to bank'],
      hi: ['pmkisan.gov.in या स्थानीय CSC/कृषि अधिकारी से पंजीकरण करें', 'भूमि रिकॉर्ड और e-KYC सत्यापित करें', '₹2,000 हर 4 महीने प्रति योजना सीधे बैंक में'],
      mr: ['pmkisan.gov.in किंवा स्थानिक CSC/कृषी अधिकारी येथे नोंदणी करा', 'जमीन दाखले व e-KYC पडताळा', '₹2,000 दर 4 महिन्यांनी प्रत्येक योजनेतून थेट बँकेत'],
    },
  },
  {
    id: 'nsp-national-scholarship',
    type: 'Government',
    keywords: ['student', 'scholarship', '12th', 'college', 'merit', 'education', 'छात्र', 'शिष्यवृत्ती', 'शिक्षा'],
    name: { en: 'National Scholarship Portal – Central Sector Scheme', hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल – केंद्रीय क्षेत्र योजना', mr: 'राष्ट्रीय शिष्यवृत्ती पोर्टल – केंद्रीय क्षेत्र योजना' },
    provider: { en: 'Ministry of Education, Govt. of India', hi: 'शिक्षा मंत्रालय, भारत सरकार', mr: 'शिक्षण मंत्रालय, भारत सरकार' },
    whyYouQualify: {
      en: 'Students above the 80th percentile in Class 12 with family income under ₹8.5 lakh get merit scholarships.',
      hi: '12वीं में 80वें प्रतिशत से ऊपर और आय ₹8.5 लाख से कम वाले छात्रों को मेरिट छात्रवृत्ति मिलती है।',
      mr: '12वीत 80व्या टक्केवारीपेक्षा जास्त गुण आणि उत्पन्न ₹8.5 लाखांपेक्षा कमी असलेल्या विद्यार्थ्यांना मेरिट शिष्यवृत्ती मिळते.',
    },
    benefitAmount: { en: '₹10,000/year (UG 1st–2nd yr), ₹20,000/year (3rd–5th yr)', hi: '₹10,000/वर्ष (UG 1–2 साल), ₹20,000/वर्ष (3–5 साल)', mr: '₹10,000/वर्षी (UG 1–2 वर्ष), ₹20,000/वर्षी (3–5 वर्ष)' },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Income Certificate (< ₹8.5 lakh)', 'Class 12 Marksheet', 'Bonafide Certificate from College', 'Bank Passbook'],
      hi: ['आधार कार्ड', 'आय प्रमाणपत्र (< ₹8.5 लाख)', '12वीं मार्कशीट', 'कॉलेज बोनाफाइड प्रमाणपत्र', 'बैंक पासबुक'],
      mr: ['आधार कार्ड', 'उत्पन्न दाखला (< ₹8.5 लाख)', '12वी गुणपत्रिका', 'महाविद्यालय बोनाफाइड दाखला', 'बँक पासबुक'],
    },
    howToApply: {
      en: ['Register at scholarships.gov.in before the state deadline', 'Complete the application with institute verification', 'Renew every year with progress report'],
      hi: ['राज्य की समय-सीमा से पहले scholarships.gov.in पर पंजीकरण करें', 'संस्थान सत्यापन के साथ आवेदन पूरा करें', 'हर साल प्रगति रिपोर्ट के साथ नवीनीकरण करें'],
      mr: ['राज्य अंतिम मुदतीपूर्वी scholarships.gov.in वर नोंदणी करा', 'संस्था सत्यापनासह अर्ज पूर्ण करा', 'दरवर्षी प्रगती अहवालासह नूतनीकरण करा'],
    },
  },
  {
    id: 'reliance-foundation',
    type: 'Private CSR',
    keywords: ['student', 'engineering', 'college', 'merit', 'scholarship', 'education', 'उद्योजक', 'छात्र', 'शिष्यवृत्ती', 'शिक्षा'],
    name: { en: 'Reliance Foundation Undergraduate Scholarship', hi: 'रिलायंस फाउंडेशन अंडरग्रैजुएट छात्रवृत्ति', mr: 'रिलायन्स फाउंडेशन अंडरग्रॅज्युएट शिष्यवृत्ती' },
    provider: { en: 'Reliance Foundation (CSR)', hi: 'रिलायंस फाउंडेशन (सीएसआर)', mr: 'रिलायन्स फाउंडेशन (सीएसआर)' },
    whyYouQualify: {
      en: 'First-year undergraduate students with 85%+ marks and family income up to ₹15 lakh are prioritised.',
      hi: '85%+ अंकों और ₹15 लाख तक आय वाले प्रथम वर्ष के UG छात्रों को प्राथमिकता मिलती है।',
      mr: '85%+ गुण आणि ₹15 लाखांपर्यंत उत्पन्न असलेल्या प्रथम वर्ष UG विद्यार्थ्यांना प्राधान्य दिले जाते.',
    },
    benefitAmount: { en: 'Up to ₹2,00,000 over the degree course', hi: 'पूरे कोर्स के दौरान ₹2,00,000 तक', mr: 'संपूर्ण पदवी कोर्समध्ये ₹2,00,000 पर्यंत' },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Class 12 Marksheet', 'Income Proof (any one)', 'Bonafide Certificate', 'Passport Photo'],
      hi: ['आधार कार्ड', '12वीं मार्कशीट', 'आय प्रमाण (कोई एक)', 'बोनाफाइड प्रमाणपत्र', 'पासपोर्ट फोटो'],
      mr: ['आधार कार्ड', '12वी गुणपत्रिका', 'उत्पन्न पुरावा (एक)', 'बोनाफाइड दाखला', 'पासपोर्ट फोटो'],
    },
    howToApply: {
      en: ['Apply online at scholarship.reliancefoundation.org', 'Complete aptitude assessment + document upload', 'Selection call + interview; funds paid per year'],
      hi: ['scholarship.reliancefoundation.org पर ऑनलाइन आवेदन करें', 'एप्टीट्यूड टेस्ट + दस्तावेज़ अपलोड करें', 'सेलेक्शन कॉल + इंटरव्यू; प्रति वर्ष भुगतान'],
      mr: ['scholarship.reliancefoundation.org वर ऑनलाइन अर्ज करा', 'एप्टिट्यूड चाचणी + दस्तऐवज अपलोड करा', 'निवड कॉल + मुलाखत; दरवर्षी रक्कम'],
    },
  },
  {
    id: 'hdfc-parivartan',
    type: 'Private CSR',
    keywords: ['student', '12th', 'college', 'scholarship', 'education', 'income', 'छात्र', 'शिष्यवृत्ती', 'शिक्षा'],
    name: { en: 'HDFC Bank Parivartan ECS Scholarship', hi: 'एचडीएफसी बैंक परिवर्तन ईसीएस छात्रवृत्ति', mr: 'एचडीएफसी बँक परिवर्तन ईसीएस शिष्यवृत्ती' },
    provider: { en: 'HDFC Bank CSR – Parivartan', hi: 'एचडीएफसी बैंक सीएसआर – परिवर्तन', mr: 'एचडीएफसी बँक सीएसआर – परिवर्तन' },
    whyYouQualify: {
      en: 'Students from families with annual income under ₹6 lakh (crisis-affected households prioritised) studying in Class 6 to postgraduate.',
      hi: '₹6 लाख से कम आय वाले परिवारों के छात्र (संकट-प्रभावित परिवारों को प्राथमिकता) कक्षा 6 से PG तक।',
      mr: '₹6 लाखांपेक्षा कमी उत्पन्न कुटुंबांतील विद्यार्थी (संकटग्रस्त कुटुंबांना प्राधान्य) इयत्ता 6 ते पदव्युत्तर.',
    },
    benefitAmount: { en: '₹15,000–₹75,000 per year (school/college fees + allowances)', hi: '₹15,000–₹75,000 प्रति वर्ष (स्कूल/कॉलेज शुल्क + भत्ते)', mr: '₹15,000–₹75,000 दरवर्षी (शाळा/महाविद्यालय शुल्क + भत्ते)' },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Previous Class Marksheet', 'Income Certificate', 'Bonafide/Admission Proof', 'Bank Passbook'],
      hi: ['आधार कार्ड', 'पिछली कक्षा मार्कशीट', 'आय प्रमाणपत्र', 'बोनाफाइड/प्रवेश प्रमाण', 'बैंक पासबुक'],
      mr: ['आधार कार्ड', 'मागील इयत्ता गुणपत्रिका', 'उत्पन्न दाखला', 'बोनाफाइड/प्रवेश पुरावा', 'बँक पासबुक'],
    },
    howToApply: {
      en: ['Apply at buddy4study.com (HDFC Parivartan page)', 'Fill profile + upload documents', 'Shortlisted candidates get direct fee payment'],
      hi: ['buddy4study.com (HDFC Parivartan पेज) पर आवेदन करें', 'प्रोफ़ाइल भरें + दस्तावेज़ अपलोड करें', 'शॉर्टलिस्ट छात्रों को सीधे शुल्क भुगतान'],
      mr: ['buddy4study.com (HDFC Parivartan पृष्ठ) वर अर्ज करा', 'प्रोफाइल भरा + दस्तऐवज अपलोड करा', 'शॉर्टलिस्ट विद्यार्थ्यांना थेट शुल्क भुगतान'],
    },
  },
  {
    id: 'tata-trusts-grant',
    type: 'Private CSR',
    keywords: ['medical', 'health', 'hospital', 'education', 'grant', 'farmer', 'वैद्यकीय', 'आरोग्य', 'अनुदान', 'शिक्षा'],
    name: { en: 'Tata Trusts – Medical & Education Grants', hi: 'टाटा ट्रस्ट – चिकित्सा व शिक्षा अनुदान', mr: 'टाटा ट्रस्ट – वैद्यकीय व शिक्षण अनुदान' },
    provider: { en: 'Tata Trusts (CSR)', hi: 'टाटा ट्रस्ट (सीएसआर)', mr: 'टाटा ट्रस्ट (सीएसआर)' },
    whyYouQualify: {
      en: 'Individuals facing medical emergencies or education funding gaps with demonstrated financial need.',
      hi: 'चिकित्सा आपातकाल या शिक्षा वित्तपोषण की कमी, वित्तीय आवश्यकता सिद्ध करने पर।',
      mr: 'वैद्यकीय आपत्कालीन परिस्थिती किंवा शैक्षणिक निधीची कमी, आर्थिक गरज दर्शविल्यास.',
    },
    benefitAmount: { en: 'Case-by-case grant (₹50,000–₹5,00,000 depending on need)', hi: 'केस-दर-केस अनुदान (₹50,000–₹5,00,000)', mr: 'प्रकरणानुसार अनुदान (₹50,000–₹5,00,000)' },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Medical Estimate / Admission Letter', 'Income Proof', 'Hospital/Institute Letter', 'Bank Details'],
      hi: ['आधार कार्ड', 'चिकित्सा अनुमान / प्रवेश पत्र', 'आय प्रमाण', 'अस्पताल/संस्था पत्र', 'बैंक विवरण'],
      mr: ['आधार कार्ड', 'वैद्यकीय अंदाज / प्रवेश पत्र', 'उत्पन्न पुरावा', 'रुग्णालय/संस्था पत्र', 'बँक तपशील'],
    },
    howToApply: {
      en: ['Submit a request via tatatrusts.org "Individual Grants"', 'Attach medical/education estimate documents', 'Social worker review → funds paid to hospital/institute'],
      hi: ['tatatrusts.org "Individual Grants" से अनुरोध भेजें', 'चिकित्सा/शिक्षा अनुमान दस्तावेज़ जोड़ें', 'सोशल वर्कर समीक्षा → राशि अस्पताल/संस्था को'],
      mr: ['tatatrusts.org "Individual Grants" मार्फत विनंती सादर करा', 'वैद्यकीय/शैक्षणिक अंदाज दस्तऐवज जोडा', 'सोशल वर्कर तपासणी → रक्कम रुग्णालय/संस्थेला'],
    },
  },
  {
    id: 'infosys-stem-stars',
    type: 'Private CSR',
    keywords: ['student', 'engineering', 'stem', 'college', 'women', 'female', 'girl', 'science', 'tech', 'इंजिनियरिंग', 'विद्यार्थी', 'शिष्यवृत्ती'],
    name: { en: 'Infosys Foundation STEM Stars Scholarship', hi: 'इन्फोसिस फाउंडेशन स्टेम स्टार्स छात्रवृत्ति', mr: 'इन्फोसिस फाउंडेशन स्टेम स्टार्स शिष्यवृत्ती' },
    provider: { en: 'Infosys Foundation (CSR)', hi: 'इन्फोसिस फाउंडेशन (सीएसआर)', mr: 'इन्फोसिस फाउंडेशन (सीएसआर)' },
    whyYouQualify: {
      en: 'Girls/women enrolled in STEM courses (engineering, science) with family income under ₹8 lakh.',
      hi: 'STEM कोर्स (इंजीनियरिंग, विज्ञान) में पढ़ रही लड़कियाँ, पारिवारिक आय ₹8 लाख से कम।',
      mr: 'STEM कोर्स (इंजिनिअरिंग, विज्ञान) मध्ये शिकणाऱ्या मुली, कौटुंबिक उत्पन्न ₹8 लाखांपेक्षा कमी.',
    },
    benefitAmount: { en: 'Up to ₹1,00,000 per year towards course fees', hi: 'कोर्स शुल्क के लिए ₹1,00,000 प्रति वर्ष तक', mr: 'कोर्स शुल्कासाठी ₹1,00,000 दरवर्षी पर्यंत' },
    requiredDocuments: {
      en: ['Aadhaar Card', 'STEM Course Admission Proof', 'Income Certificate', 'Previous Marksheet', 'Bonafide Certificate'],
      hi: ['आधार कार्ड', 'STEM कोर्स प्रवेश प्रमाण', 'आय प्रमाणपत्र', 'पिछली मार्कशीट', 'बोनाफाइड प्रमाणपत्र'],
      mr: ['आधार कार्ड', 'STEM कोर्स प्रवेश पुरावा', 'उत्पन्न दाखला', 'मागील गुणपत्रिका', 'बोनाफाइड दाखला'],
    },
    howToApply: {
      en: ['Apply via buddy4study.com (Infosys STEM Stars)', 'Upload documents + write statement of purpose', 'Merit review → fees paid directly to college'],
      hi: ['buddy4study.com (Infosys STEM Stars) से आवेदन करें', 'दस्तावेज़ + उद्देश्य कथन अपलोड करें', 'मेरिट समीक्षा → शुल्क सीधे कॉलेज को'],
      mr: ['buddy4study.com (Infosys STEM Stars) मार्फत अर्ज करा', 'दस्तऐवज + उद्देश्य विधान अपलोड करा', 'मेरिट तपासणी → शुल्क थेट महाविद्यालयाला'],
    },
  },
  {
    id: 'cummins-pune-scholarship',
    type: 'Private CSR',
    keywords: ['student', 'pune', 'engineering', 'diploma', 'college', 'merit', 'पुणे', 'इंजिनियरिंग', 'विद्यार्थी', 'शिष्यवृत्ती'],
    name: { en: 'Cummins India – Scholarship for Engineering Students (Pune Region)', hi: 'कमिंस इंडिया – इंजीनियरिंग छात्रवृत्ति (पुणे क्षेत्र)', mr: 'कमिन्स इंडिया – इंजिनिअरिंग शिष्यवृत्ती (पुणे परिसर)' },
    provider: { en: 'Cummins India Foundation (CSR)', hi: 'कमिंस इंडिया फाउंडेशन (सीएसआर)', mr: 'कमिन्स इंडिया फाउंडेशन (सीएसआर)' },
    whyYouQualify: {
      en: 'Engineering/diploma students near Cummins plant regions (Pune, Phaltan) with family income under ₹6 lakh.',
      hi: 'कमिंस प्लांट क्षेत्र (पुणे, फलटण) के इंजीनियरिंग/डिप्लोमा छात्र, आय ₹6 लाख से कम।',
      mr: 'कमिन्स प्लांट परिसर (पुणे, फलटण) मधील इंजिनिअरिंग/डिप्लोमा विद्यार्थी, उत्पन्न ₹6 लाखांपेक्षा कमी.',
    },
    benefitAmount: { en: '₹50,000–₹1,00,000 per year (fees + books)', hi: '₹50,000–₹1,00,000 प्रति वर्ष (शुल्क + किताबें)', mr: '₹50,000–₹1,00,000 दरवर्षी (शुल्क + पुस्तके)' },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Engineering/Diploma Admission Proof', 'Income Certificate', 'Previous Marksheet', 'Fee Receipt'],
      hi: ['आधार कार्ड', 'इंजीनियरिंग/डिप्लोमा प्रवेश प्रमाण', 'आय प्रमाणपत्र', 'पिछली मार्कशीट', 'शुल्क रसीद'],
      mr: ['आधार कार्ड', 'इंजिनिअरिंग/डिप्लोमा प्रवेश पुरावा', 'उत्पन्न दाखला', 'मागील गुणपत्रिका', 'शुल्क पावती'],
    },
    howToApply: {
      en: ['Check notifications via your college or Cummins India Foundation portal', 'Submit academic + income documents', 'Merit + interview rounds; yearly renewal'],
      hi: ['कॉलेज या Cummins India Foundation पोर्टल से नोटिफिकेशन देखें', 'शैक्षणिक + आय दस्तावेज़ जमा करें', 'मेरिट + इंटरव्यू राउंड; वार्षिक नवीनीकरण'],
      mr: ['महाविद्यालय किंवा Cummins India Foundation पोर्टलवर सूचना पहा', 'शैक्षणिक + उत्पन्न दस्तऐवज सादर करा', 'मेरिट + मुलाखत फेरी; वार्षिक नूतनीकरण'],
    },
  },
  {
    id: 'mudra-standup',
    type: 'Government',
    keywords: ['business', 'entrepreneur', 'loan', 'small business', 'startup', 'women', 'व्यवसाय', 'कर्ज', 'उद्योजक', 'महिला'],
    name: { en: 'PM MUDRA Yojana + Stand-Up India', hi: 'पीएम मुद्रा योजना + स्टैंड-अप इंडिया', mr: 'पीएम मुद्रा योजना + स्टँड-अप इंडिया' },
    provider: { en: 'Ministry of Finance, Govt. of India', hi: 'वित्त मंत्रालय, भारत सरकार', mr: 'वित्त मंत्रालय, भारत सरकार' },
    whyYouQualify: {
      en: 'Entrepreneurs and small-business owners can get collateral-free business loans; women/SC/ST get Stand-Up India top-ups.',
      hi: 'उद्यमी और छोटे व्यापारियों को बिना गारंटी व्यापार ऋण; महिला/एससी/एसटी को स्टैंड-अप इंडिया लाभ।',
      mr: 'उद्योजक आणि लघु व्यवसायीांना तारणहीन व्यवसाय कर्ज; महिला/एससी/एसटीसाठी स्टँड-अप इंडिया लाभ.',
    },
    benefitAmount: { en: 'MUDRA: up to ₹10 lakh; Stand-Up India: ₹10 lakh–₹1 crore', hi: 'मुद्रा: ₹10 लाख तक; स्टैंड-अप इंडिया: ₹10 लाख–₹1 करोड़', mr: 'मुद्रा: ₹10 लाखांपर्यंत; स्टँड-अप इंडिया: ₹10 लाख–₹1 कोटी' },
    requiredDocuments: {
      en: ['Aadhaar + PAN', 'Business Plan / Project Report', 'Bank Statements (6 months)', 'Address Proof', 'Quotations for Equipment'],
      hi: ['आधार + पैन', 'व्यापार योजना / प्रोजेक्ट रिपोर्ट', 'बैंक स्टेटमेंट (6 महीने)', 'पता प्रमाण', 'मशीनरी कोटेशन'],
      mr: ['आधार + पॅन', 'व्यवसाय योजना / प्रोजेक्ट अहवाल', 'बँक स्टेटमेंट (6 महिने)', 'पत्ता पुरावा', 'यंत्रसामग्री कोटेशन'],
    },
    howToApply: {
      en: ['Apply at any bank or via udyamimitra.in / standupmitra.in', 'Submit project report + KYC', 'Loan sanctioned and disbursed to business account'],
      hi: ['किसी भी बैंक या udyamimitra.in / standupmitra.in से आवेदन करें', 'प्रोजेक्ट रिपोर्ट + KYC जमा करें', 'ऋण स्वीकृत होकर व्यापार खाते में'],
      mr: ['कोणत्याही बँकेत किंवा udyamimitra.in / standupmitra.in वर अर्ज करा', 'प्रोजेक्ट अहवाल + KYC सादर करा', 'कर्ज मंजूर होऊन व्यवसाय खात्यात जमा'],
    },
  },
  {
    id: 'ayushman-mjpjay',
    type: 'Government',
    keywords: ['health', 'medical', 'hospital', 'insurance', 'senior', 'आरोग्य', 'वैद्यकीय', 'पेशेवर'],
    name: { en: 'Ayushman Bharat PM-JAY / MJPJAY Health Cover', hi: 'आयुष्मान भारत PM-JAY / महात्मा ज्योतिबा फुले आरोग्य योजना', mr: 'आयुष्मान भारत PM-JAY / महात्मा ज्योतीबा फुले आरोग्य योजना' },
    provider: { en: 'Ministry of Health + Govt. of Maharashtra', hi: 'स्वास्थ्य मंत्रालय + महाराष्ट्र शासन', mr: 'आरोग्य मंत्रालय + महाराष्ट्र शासन' },
    whyYouQualify: {
      en: 'Eligible low-income families get cashless treatment at empanelled hospitals across Maharashtra.',
      hi: 'पात्र गरीब परिवारों को महाराष्ट्र के इमपैनल्ड अस्पतालों में कैशलेस इलाज मिलता है।',
      mr: 'पात्र उत्पन्न-मर्यादित कुटुंबांना महाराष्ट्रातील नोंदणीकृत रुग्णालयांमध्ये कॅशलेस उपचार मिळतो.',
    },
    benefitAmount: { en: '₹5 lakh per year cashless family health cover', hi: '₹5 लाख प्रति वर्ष कैशलेस पारिवारिक स्वास्थ्य कवर', mr: '₹5 लाख दरवर्षी कॅशलेस कौटुंबिक आरोग्य कव्हर' },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Ration Card', 'Income/SECC Eligibility Proof', 'Mobile Number linked to Aadhaar'],
      hi: ['आधार कार्ड', 'राशन कार्ड', 'आय/SECC पात्रता प्रमाण', 'आधार से लिंक मोबाइल'],
      mr: ['आधार कार्ड', 'रेशन कार्ड', 'उत्पन्न/SECC पात्रता पुरावा', 'आधारशी लिंक मोबाइल'],
    },
    howToApply: {
      en: ['Check family eligibility at pmjay.gov.in', 'Visit an Ayushman Mitra desk at a partner hospital', 'Cashless treatment approved on the spot'],
      hi: ['pmjay.gov.in पर परिवार की पात्रता जांचें', 'पार्टनर अस्पताल में आयुष्मान मित्र डेस्क जाएँ', 'कैशलेस इलाज तुरंत स्वीकृत'],
      mr: ['pmjay.gov.in वर कुटुंब पात्रता तपासा', 'भागीदार रुग्णालयात आयुष्मान मित्र डेस्क जा', 'कॅशलेस उपचार तत्काळ मंजूर'],
    },
  },
  {
    id: 'mavim-udyogini',
    type: 'Government',
    keywords: ['woman', 'women', 'entrepreneur', 'business', 'mahila', 'महिला', 'उद्योजक', 'व्यवसाय'],
    name: { en: 'MAVIM / Udyogini – Women Entrepreneur Subsidy', hi: 'माविम / उद्योगिनी – महिला उद्यमी सब्सिडी', mr: 'माविम / उद्योगिनी – महिला उद्योजक अनुदान' },
    provider: { en: 'Mahila Arthik Vikas Mahamandal (MAVIM), Govt. of Maharashtra', hi: 'महिला आर्थिक विकास महामंडल (माविम), महाराष्ट्र शासन', mr: 'महिला आर्थिक विकास महामंडळ (माविम), महाराष्ट्र शासन' },
    whyYouQualify: {
      en: 'Women aged 18–55 with family income under ₹3 lakh starting a micro-enterprise get subsidy plus training.',
      hi: '₹3 लाख से कम आय वाली 18–55 वर्ष की महिलाओं को माइक्रो-एंटरप्राइज़ के लिए सब्सिडी + प्रशिक्षण।',
      mr: '₹3 लाखांपेक्षा कमी उत्पन्न असलेल्या 18–55 वर्षे महिलांना सूक्ष्म उद्योगासाठी अनुदान + प्रशिक्षण.',
    },
    benefitAmount: { en: '20–30% margin money subsidy on loans up to ₹3 lakh', hi: '₹3 लाख तक के ऋण पर 20–30% मार्जिन मनी सब्सिडी', mr: '₹3 लाखांपर्यंत कर्जावर 20–30% मार्जिन मनी अनुदान' },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Income Certificate', 'Domicile Certificate', 'Business Plan', 'SHG Enrolment Proof'],
      hi: ['आधार कार्ड', 'आय प्रमाणपत्र', 'डोमिसाइल प्रमाणपत्र', 'व्यापार योजना', 'एसएचजी नामांकन प्रमाण'],
      mr: ['आधार कार्ड', 'उत्पन्न दाखला', 'रहिवासी दाखला', 'व्यवसाय योजना', 'एसएचजी नोंदणी पुरावा'],
    },
    howToApply: {
      en: ['Apply via mavimindia.com or District WCD Office', 'Join a Self-Help Group if not already a member', 'Subsidy released after training completion'],
      hi: ['mavimindia.com या जिला महिला व बाल विकास कार्यालय से आवेदन करें', 'एसएचजी सदस्यता लें (यदि नहीं है)', 'प्रशिक्षण पूरा होने पर सब्सिडी जारी'],
      mr: ['mavimindia.com किंवा जिल्हा महिला व बाल विकास कार्यालयात अर्ज करा', 'एसएचजी सदस्यता घ्या (नसल्यास)', 'प्रशिक्षण पूर्ण झाल्यावर अनुदान वितरण'],
    },
  },
];

function localizeScored(scored: ScoredEntry[], lang: Language): DisplayOpportunity[] {
  return scored.map(({ entry, score }) => ({
    name: entry.name[lang],
    type: entry.type,
    provider: entry.provider[lang],
    matchScore: `${score}% Match`,
    whyYouQualify: entry.whyYouQualify[lang],
    benefitAmount: entry.benefitAmount[lang],
    requiredDocuments: entry.requiredDocuments[lang],
    howToApply: entry.howToApply[lang],
  }));
}

/**
 * Deterministic offline engine: scores every dataset entry against the profile
 * (occupation keywords, income, category, gender, age, stated need) and returns
 * the top N matches in the selected language. Used when Groq is unavailable.
 */
export function matchOpportunities(profile: CitizenProfile, lang: Language, top = 4): DisplayOpportunity[] {
  const needText = `${profile.specificNeed}`.toLowerCase();
  const occupationKey = {
    'engineering-student': ['student', 'engineering', 'college', 'scholarship', 'education'],
    'twelfth-pass': ['student', '12th', 'scholarship', 'college'],
    farmer: ['farmer', 'agriculture', 'crop', 'land'],
    'small-business': ['business', 'entrepreneur', 'loan', 'startup'],
    salaried: ['health', 'insurance', 'business'],
    unemployed: ['health', 'business', 'grant'],
    senior: ['health', 'senior', 'pension'],
  }[profile.occupation] ?? [];

  const scored = FALLBACK_DATASET.map((entry) => {
    let score = 40;
    const text = `${entry.name.en} ${entry.keywords.join(' ')}`.toLowerCase();
    if (occupationKey.some((k) => entry.keywords.includes(k) || text.includes(k))) score += 30;
    if (needText && entry.keywords.some((k) => needText.includes(k.toLowerCase()))) score += 15;
    if (profile.income <= 300000 && (entry.type === 'Government' || /income|scholarship/i.test(entry.name.en))) score += 12;
    else if (profile.income <= 800000) score += 6;
    if (profile.gender === 'female' && /woman|women|female|girl|mahila|ladki|bahin|mahasanman/i.test(entry.name.en + entry.keywords.join(' '))) score += 12;
    if (profile.state === 'Maharashtra' && /maharashtra|maha|pune|namo|mjpjay|mavim|ladki/i.test(entry.provider.en + entry.name.en)) score += 6;
    if (profile.age >= 21 && profile.age <= 65) score += 2;
    return { entry, score: Math.min(97, score) };
  }).sort((a, b) => b.score - a.score);

  return localizeScored(scored.slice(0, top), lang);
}

export const LIVE_MODEL = 'openai (Pollinations)';

export function buildOpportunityPrompt(profile: CitizenProfile, lang: Language): string {
  const langName = { en: 'English', hi: 'Hindi (Devanagari)', mr: 'Marathi (Devanagari)' }[lang];
  return `You are SaralSetu AI, a civic-tech opportunity advisor for Indian citizens. Answer ONLY in ${langName}.
Citizen profile:
- Age: ${profile.age}
- Gender: ${profile.gender}
- State: ${profile.state}
- Category: ${profile.category}
- Occupation/Education: ${profile.occupation}
- Annual family income: INR ${profile.income}
- Specific need: ${profile.specificNeed || 'not stated'}

Return ONLY a valid JSON array (no markdown fences, no commentary) with EXACTLY 4 matching opportunities: a mix of Indian Central/Maharashtra Government schemes (e.g. MahaDBT, Majhi Ladki Bahin, PM-KISAN, Namo Shetkari, NSP) AND genuine Private/Corporate CSR scholarships & grants (e.g. Reliance Foundation Scholarship, HDFC Bank Parivartan ECS, Tata Trusts grants, Infosys Foundation STEM Stars, Cummins Scholarship for Pune students). All text fields must be fully in ${langName}.
Each object must have exactly these keys:
- "name": scheme or scholarship name
- "type": "Government" or "Private CSR"
- "provider": ministry/department OR corporate foundation name
- "matchScore": string like "97% Match"
- "whyYouQualify": 1 personalised sentence referencing their exact profile
- "benefitAmount": exact grant/stipend/fee reimbursement amount
- "requiredDocuments": array of 4-5 exact documents (e.g. Bonafide Certificate, Previous Marksheet, Income Certificate, Aadhaar, Bank Passbook, Fee Receipt)
- "howToApply": array of exactly 3 clear steps, naming real portals (mahadbt.maharashtra.gov.in, buddy4study.com, foundation portals)`;
}
