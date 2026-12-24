import { TestCase } from '../types';

const makePA = (
  id: string,
  feature: string,
  featureHi: string,
  steps: string,
  stepsHi: string,
  expectedResult: string,
  expectedResultHi: string,
  priority: TestCase['priority'] = 'High'
): TestCase => ({
  id,
  section: '17. Restaurant Partner App',
  feature,
  featureHi,
  steps,
  stepsHi,
  expectedResult,
  expectedResultHi,
  status: 'Not Tested Yet',
  reason: '',
  priority,
  testedBy: '',
  testDate: '',
  recheckStatus: 'Not Applicable',
  notes: '',
  lotName: '',
});

export const TEST_CASES_APP_PARTNER: TestCase[] = [
  makePA(
    'PA-001',
    'Login using valid restaurant credentials',
    'मान्य रेस्टोरेंट विवरण से लॉगिन',
    '1. Open Restaurant Partner App.\n2. Enter valid restaurant email/phone and password and tap Login.',
    '1. रेस्टोरेंट पार्टनर ऐप खोलें।\n2. मान्य ईमेल/फ़ोन और पासवर्ड डालकर लॉगिन करें।',
    'Restaurant dashboard opens successfully.',
    'रेस्टोरेंट डैशबोर्ड सफलतापूर्वक खुलता है।',
    'Critical'
  ),
  makePA(
    'PA-002',
    'Login using incorrect credentials',
    'गलत विवरण से लॉगिन जाँच',
    '1. Open Restaurant Partner App.\n2. Enter wrong password or unregistered email/phone and tap Login.',
    '1. रेस्टोरेंट पार्टनर ऐप खोलें।\n2. गलत पासवर्ड या अपंजीकृत ईमेल/फ़ोन डालकर लॉगिन करें।',
    'Appropriate validation error appears.',
    'सही चेतावनी / एरर संदेश दिखता है।',
    'High'
  ),
  makePA(
    'PA-003',
    'Login using a seller account upgraded from retailer to restaurant',
    'रिटेलर से रेस्टोरेंट में अपग्रेड अकाउंट से लॉगिन',
    '1. Log in with a seller account that was upgraded from retailer to restaurant.',
    '1. ऐसे सेलर अकाउंट से लॉगिन करें जिसे रिटेलर से रेस्टोरेंट में अपग्रेड किया गया है।',
    'Restaurant dashboard and existing restaurant data load correctly.',
    'रेस्टोरेंट डैशबोर्ड और मौजूदा रेस्टोरेंट डेटा सही लोड होता है।',
    'High'
  ),
  makePA(
    'PA-004',
    'Close and reopen the app after login',
    'लॉगिन के बाद ऐप बंद कर दोबारा खोलना',
    '1. Log into Partner App.\n2. Force close the app and reopen it.',
    '1. पार्टनर ऐप में लॉगिन करें।\n2. ऐप को पूरी तरह बंद करके फिर से खोलें।',
    'Valid login session is retained.',
    'लॉगिन सेशन बना रहता है।',
    'High'
  ),
  makePA(
    'PA-005',
    'Check dashboard revenue, orders and booking statistics',
    'डैशबोर्ड कमाई, ऑर्डर और बुकिंग आँकड़े जाँचें',
    '1. Open Dashboard in Partner App.\n2. Compare revenue, orders, and booking counts with backend/web.',
    '1. पार्टनर ऐप में डैशबोर्ड खोलें।\n2. कमाई, ऑर्डर और बुकिंग की गिनती वेब/बैकएंड से मिलाएँ।',
    'Values match backend records.',
    'सभी आँकड़े बैकएंड रिकॉर्ड से मेल खाते हैं।',
    'High'
  ),
  makePA(
    'PA-006',
    'Change dashboard date filters',
    'डैशबोर्ड तारीख फ़िल्टर बदलें',
    '1. Switch date filters (Today, Week, Month, Custom) on Partner App dashboard.',
    '1. पार्टनर ऐप डैशबोर्ड पर तारीख फ़िल्टर (Today, Week, Month) बदलें।',
    'Statistics update for the selected period.',
    'चुनी गई अवधि के अनुसार आँकड़े अपडेट होते हैं।',
    'Medium'
  ),
  makePA(
    'PA-007',
    'Open each restaurant sidebar menu',
    'हर रेस्टोरेंट साइडबार मेन्यू खोलें',
    '1. Open the navigation drawer/menu.\n2. Tap each restaurant menu item one by one.',
    '1. नेविगेशन मेन्यू खोलें।\n2. एक-एक करके हर रेस्टोरेंट मेन्यू विकल्प खोलें।',
    'Corresponding restaurant screen loads correctly.',
    'संबंधित रेस्टोरेंट स्क्रीन सही लोड होती है।',
    'Medium'
  ),
  makePA(
    'PA-008',
    'Create a dish with all required information',
    'सभी ज़रूरी जानकारी के साथ डिश बनाएँ',
    '1. Open Add Dish in Partner App.\n2. Fill all required fields and tap Save.',
    '1. पार्टनर ऐप में Add Dish खोलें।\n2. सभी ज़रूरी फ़ील्ड भरकर Save दबाएँ।',
    'Dish is saved successfully.',
    'डिश सफलतापूर्वक सेव हो जाती है।',
    'Critical'
  ),
  makePA(
    'PA-009',
    'Submit a dish with missing mandatory fields',
    'ज़रूरी फ़ील्ड खाली छोड़कर डिश सबमिट करना',
    '1. Open Add Dish.\n2. Leave required fields (name, price, category) empty and tap Save.',
    '1. Add Dish खोलें।\n2. ज़रूरी फ़ील्ड खाली छोड़कर Save दबाएँ।',
    'Relevant validation errors appear.',
    'सही वैलिडेशन एरर संदेश दिखते हैं।',
    'High'
  ),
  makePA(
    'PA-010',
    'Upload dish images using camera and gallery',
    'कैमरा और गैलरी से डिश फ़ोटो अपलोड करना',
    '1. Upload a dish photo using device Camera.\n2. Upload another using Gallery.',
    '1. डिवाइस कैमरे से डिश फ़ोटो अपलोड करें।\n2. गैलरी से दूसरी फ़ोटो अपलोड करें।',
    'Images upload and display correctly.',
    'फ़ोटो अपलोड होती हैं और सही दिखाई देती हैं।',
    'High'
  ),
  makePA(
    'PA-011',
    'Enter negative or invalid dish prices',
    'नेगेटिव या गलत डिश कीमत डालना',
    '1. Enter negative or invalid price values in Add/Edit Dish.\n2. Tap Save.',
    '1. Add/Edit Dish में नेगेटिव या गलत कीमत डालें।\n2. Save दबाएँ।',
    'Invalid prices are rejected.',
    'गलत कीमतें अस्वीकार हो जाती हैं।',
    'High'
  ),
  makePA(
    'PA-012',
    'Enter an offer price greater than the original price',
    'मूल कीमत से अधिक ऑफ़र कीमत डालना',
    '1. Set Selling/Offer Price higher than MRP/Original Price.\n2. Try saving.',
    '1. ऑफ़र कीमत को मूल कीमत (MRP) से ज़्यादा डालें।\n2. सेव करने का प्रयास करें।',
    'Appropriate validation appears.',
    'सही वैलिडेशन चेतावनी दिखती है।',
    'High'
  ),
  makePA(
    'PA-013',
    'Create multiple variants such as Half and Full',
    'Half और Full जैसे कई वेरिएंट बनाना',
    '1. Enable variants in Add/Edit Dish.\n2. Add Half and Full with separate prices and save.',
    '1. Add/Edit Dish में वेरिएंट चालू करें।\n2. अलग-अलग कीमत के साथ Half और Full जोड़कर सेव करें।',
    'Variants are saved with individual charges.',
    'वेरिएंट अपनी अलग कीमतों के साथ सेव होते हैं।',
    'High'
  ),
  makePA(
    'PA-014',
    'Change the variant heading to Weight or Serving Size',
    'वेरिएंट शीर्षक को Weight या Serving Size बदलना',
    '1. Change variant heading label to Weight or Serving Size and save.',
    '1. वेरिएंट शीर्षक को Weight या Serving Size में बदलकर सेव करें।',
    'Custom heading appears on customer-facing platforms.',
    'कस्टम शीर्षक ग्राहक ऐप और वेबसाइट पर दिखता है।',
    'Medium'
  ),
  makePA(
    'PA-015',
    'Create a dish without variants',
    'बिना वेरिएंट के डिश बनाना',
    '1. Create and save a dish with base price only (no variants).',
    '1. बिना वेरिएंट के केवल बेस कीमत वाली डिश बनाएँ और सेव करें।',
    'Customers can order using the base price.',
    'ग्राहक बेस कीमत पर ऑर्डर कर सकते हैं।',
    'High'
  ),
  makePA(
    'PA-016',
    'Set a default variant and disable another variant',
    'डिफ़ॉल्ट वेरिएंट सेट करना और दूसरा बंद करना',
    '1. Mark one variant as Default and disable another variant.\n2. Save and check customer view.',
    '1. एक वेरिएंट को Default सेट करें और दूसरे को बंद (Disable) करें।\n2. सेव करके ग्राहक व्यू जाँचें।',
    'Default selection and availability are reflected correctly.',
    'डिफ़ॉल्ट चयन और उपलब्धता सही दिखती है।',
    'High'
  ),
  makePA(
    'PA-017',
    'Configure required and optional add-ons',
    'ज़रूरी और वैकल्पिक ऐड-ऑन सेट करना',
    '1. Add required and optional add-ons with prices to a dish and save.',
    '1. किसी डिश में कीमत के साथ ज़रूरी और वैकल्पिक ऐड-ऑन जोड़कर सेव करें।',
    'Add-on rules and prices are saved correctly.',
    'ऐड-ऑन नियम और कीमतें सही सेव होती हैं।',
    'High'
  ),
  makePA(
    'PA-018',
    'Configure serving weight, quantity, unit and number of persons',
    'सर्विंग वज़न, मात्रा, इकाई और व्यक्तियों की संख्या सेट करना',
    '1. Enter serving weight, quantity, unit, and serves count for a dish and save.',
    '1. डिश के लिए सर्विंग वज़न, मात्रा, इकाई और कितने लोगों के लिए है यह भरकर सेव करें।',
    'Correct serving information appears on the storefront.',
    'सही सर्विंग जानकारी स्टोरफ्रंट पर दिखती है।',
    'Medium'
  ),
  makePA(
    'PA-019',
    'Configure ingredients, allergens, dietary type and preparation time',
    'सामग्री, एलर्जी, डाइट प्रकार और तैयारी समय सेट करना',
    '1. Fill ingredients, allergens, Veg/Non-Veg/Egg, and prep time and save.',
    '1. सामग्री, एलर्जी, डाइट प्रकार और तैयारी का समय भरकर सेव करें।',
    'Information is visible in customer dish details.',
    'ग्राहक डिश विवरण में यह जानकारी दिखती है।',
    'Medium'
  ),
  makePA(
    'PA-020',
    'Edit an existing dish',
    'मौजूदा डिश संपादित करना',
    '1. Edit name, price, or description of an existing dish in Partner App and save.',
    '1. पार्टनर ऐप में किसी मौजूदा डिश का नाम, कीमत या विवरण बदलकर सेव करें।',
    'Updated information appears across platforms.',
    'अपडेट की गई जानकारी सभी प्लेटफ़ॉर्म पर दिखती है।',
    'High'
  ),
  makePA(
    'PA-021',
    'Mark a dish out of stock',
    'डिश को आउट ऑफ़ स्टॉक करना',
    '1. Toggle a dish to Out of Stock in Partner App.',
    '1. पार्टनर ऐप में किसी डिश को Out of Stock करें।',
    'Customers cannot order that dish.',
    'ग्राहक उस डिश को ऑर्डर नहीं कर सकते।',
    'Critical'
  ),
  makePA(
    'PA-022',
    'Pause or delete a dish',
    'डिश पॉज़ या डिलीट करना',
    '1. Pause a dish, verify on storefront.\n2. Delete a test dish and confirm.',
    '1. डिश को पॉज़ करें और स्टोरफ्रंट जाँचें।\n2. टेस्ट डिश डिलीट करें।',
    'Dish availability updates correctly.',
    'डिश की उपलब्धता सही अपडेट होती है।',
    'High'
  ),
  makePA(
    'PA-023',
    'Search and filter dishes by category, availability and dietary type',
    'कैटेगरी, उपलब्धता और डाइट से डिश खोजना/फ़िल्टर करना',
    '1. Use search bar and category, availability, and Veg/Non-Veg filters in Partner App menu.',
    '1. पार्टनर ऐप मेन्यू में सर्च और कैटेगरी, उपलब्धता तथा डाइट फ़िल्टर उपयोग करें।',
    'Correct dishes are displayed.',
    'केवल सही मेल खाने वाली डिश दिखती हैं।',
    'Medium'
  ),
  makePA(
    'PA-024',
    'Import dishes using valid and invalid Excel files, where enabled',
    'मान्य और अमान्य Excel फ़ाइल से डिश इम्पोर्ट करना',
    '1. Import dishes using a valid Excel template.\n2. Try importing an invalid Excel file.',
    '1. मान्य Excel फ़ाइल से डिश इम्पोर्ट करें।\n2. अमान्य Excel फ़ाइल से इम्पोर्ट करने का प्रयास करें।',
    'Valid rows import successfully and invalid rows produce clear errors.',
    'मान्य पंक्तियाँ इम्पोर्ट होती हैं और गलत पंक्तियों पर स्पष्ट एरर दिखता है।',
    'Medium'
  ),
  makePA(
    'PA-025',
    'Create a combo with two or more dishes',
    'दो या अधिक डिश के साथ कॉम्बो बनाना',
    '1. Open Combos in Partner App.\n2. Select 2+ dishes, set name & price, and save.',
    '1. पार्टनर ऐप में Combos खोलें।\n2. 2+ डिश चुनें, नाम व कीमत डालकर सेव करें।',
    'Combo is created successfully.',
    'कॉम्बो सफलतापूर्वक बन जाता है।',
    'High'
  ),
  makePA(
    'PA-026',
    'Configure combo pricing, serving size and quantity',
    'कॉम्बो कीमत, सर्विंग साइज और मात्रा सेट करना',
    '1. Set combo price, serving size, and item quantities and save.',
    '1. कॉम्बो की कीमत, सर्विंग साइज और आइटम मात्रा सेट कर सेव करें।',
    'Correct combination details are saved.',
    'सही कॉम्बिनेशन विवरण सेव होता है।',
    'High'
  ),
  makePA(
    'PA-027',
    'Mark an included dish unavailable',
    'कॉम्बो में शामिल डिश को अनुपलब्ध करना',
    '1. Mark one dish inside an active combo as Out of Stock.\n2. Check combo on customer app/web.',
    '1. सक्रिय कॉम्बो की एक डिश को Out of Stock करें।\n2. ग्राहक ऐप/वेब पर कॉम्बो जाँचें।',
    'Combo ordering follows configured availability rules.',
    'कॉम्बो ऑर्डरिंग सेट किए गए उपलब्धता नियमों का पालन करती है।',
    'High'
  ),
  makePA(
    'PA-028',
    'Edit, pause or delete an existing combo',
    'मौजूदा कॉम्बो संपादित, पॉज़ या डिलीट करना',
    '1. Edit a combo price, pause it, and delete a test combo.',
    '1. कॉम्बो की कीमत बदलें, पॉज़ करें और टेस्ट कॉम्बो डिलीट करें।',
    'Changes reflect on the customer app and website.',
    'बदलाव ग्राहक ऐप और वेबसाइट पर दिखते हैं।',
    'High'
  ),
  makePA(
    'PA-029',
    'Receive a new customer food order',
    'नया ग्राहक फ़ूड ऑर्डर प्राप्त करना',
    '1. Place an order with variants and add-ons from Customer App.\n2. View it in Partner App Orders.',
    '1. ग्राहक ऐप से वेरिएंट और ऐड-ऑन के साथ ऑर्डर करें।\n2. पार्टनर ऐप Orders में देखें।',
    'Order appears with correct dishes, variants and modifiers.',
    'ऑर्डर सही डिश, वेरिएंट और ऐड-ऑन के साथ दिखता है।',
    'Critical'
  ),
  makePA(
    'PA-030',
    'Accept or reject a food order',
    'फ़ूड ऑर्डर स्वीकार या अस्वीकार करना',
    '1. Accept a pending order (and test rejecting another with a reason).',
    '1. पेंडिंग ऑर्डर स्वीकार करें (और दूसरे को कारण सहित अस्वीकार करें)।',
    'Customer receives the corresponding updated status.',
    'ग्राहक को संबंधित अपडेट की गई स्थिति मिलती है।',
    'Critical'
  ),
  makePA(
    'PA-031',
    'Update order status to Preparing and Ready for Pickup',
    'ऑर्डर को Preparing और Ready for Pickup पर अपडेट करना',
    '1. Move accepted order to Preparing and then Ready for Pickup.',
    '1. स्वीकार किए ऑर्डर को Preparing और फिर Ready for Pickup करें।',
    'Status updates reach customer and assigned delivery staff.',
    'स्थिति अपडेट ग्राहक और डिलीवरी स्टाफ तक पहुँचते हैं।',
    'Critical'
  ),
  makePA(
    'PA-032',
    'Complete a customer takeaway order',
    'ग्राहक टेकअवे ऑर्डर पूरा करना',
    '1. Receive a Takeaway order.\n2. Complete pickup with applicable verification.',
    '1. टेकअवे ऑर्डर प्राप्त करें।\n2. आवश्यक सत्यापन के साथ पिकअप पूरा करें।',
    'Order is marked picked up with the applicable verification.',
    'सत्यापन के साथ ऑर्डर Picked Up चिह्नित होता है।',
    'High'
  ),
  makePA(
    'PA-033',
    'Assign an order to restaurant delivery staff',
    'रेस्टोरेंट डिलीवरी स्टाफ को ऑर्डर असाइन करना',
    '1. Assign a Ready order to restaurant DLV staff in Partner App.',
    '1. पार्टनर ऐप में Ready ऑर्डर को रेस्टोरेंट DLV स्टाफ को असाइन करें।',
    'Order appears in the assigned staff member’s Delivery App.',
    'असाइन किए गए स्टाफ के डिलीवरी ऐप में ऑर्डर दिखता है।',
    'Critical'
  ),
  makePA(
    'PA-034',
    'Request BuyyBox delivery for an eligible order',
    'योग्य ऑर्डर के लिए BuyyBox डिलीवरी अनुरोध',
    '1. Request BuyyBox Hero delivery on a Ready order.',
    '1. Ready ऑर्डर पर BuyyBox Hero डिलीवरी का अनुरोध करें।',
    'Eligible BuyyBox Heroes receive the delivery opportunity.',
    'योग्य BuyyBox Heroes को डिलीवरी अनुरोध मिलता है।',
    'Critical'
  ),
  makePA(
    'PA-035',
    'Verify correct and incorrect pickup OTPs',
    'सही और गलत पिकअप OTP जाँच',
    '1. Enter an incorrect pickup OTP, then enter the correct pickup OTP.',
    '1. पहले गलत पिकअप OTP डालें, फिर सही पिकअप OTP डालें।',
    'Correct OTP permits pickup and incorrect OTP is rejected.',
    'सही OTP से पिकअप होता है और गलत OTP अस्वीकार होता है।',
    'Critical'
  ),
  makePA(
    'PA-036',
    'Process eligible cancellation, return and refund requests',
    'रद्द करने, रिटर्न और रिफंड अनुरोध प्रोसेस करना',
    '1. Process an eligible cancellation, return, or refund request in Partner App.',
    '1. पार्टनर ऐप में योग्य कैंसलेशन, रिटर्न या रिफंड अनुरोध प्रोसेस करें।',
    'Order, refund and pickup records update consistently.',
    'ऑर्डर, रिफंड और पिकअप रिकॉर्ड लगातार सही अपडेट होते हैं।',
    'High'
  ),
  makePA(
    'PA-037',
    'Print KOT or invoice using supported functionality',
    'KOT या इनवॉइस प्रिंट करना',
    '1. Open an order and tap Print KOT / Print Invoice.',
    '1. कोई ऑर्डर खोलें और Print KOT / Print Invoice दबाएँ।',
    'Correct item, quantity, pricing and tax information appears.',
    'सही आइटम, मात्रा, कीमत और टैक्स जानकारी दिखती है।',
    'Medium'
  ),
  makePA(
    'PA-038',
    'Enable or disable dine-in service',
    'डाइन-इन सेवा चालू या बंद करना',
    '1. Toggle Dine-In service ON and OFF in Partner App settings.',
    '1. पार्टनर ऐप सेटिंग्स में Dine-In सेवा ON और OFF करें।',
    'Booking availability and dashboard menu update accordingly.',
    'बुकिंग उपलब्धता और डैशबोर्ड मेन्यू उसी अनुसार अपडेट होते हैं।',
    'High'
  ),
  makePA(
    'PA-039',
    'Enter seating capacity above 10,000 and save with dine-in enabled',
    '10,000 से अधिक सीटिंग क्षमता डालकर सेव करना',
    '1. Enable Dine-In.\n2. Enter seating capacity > 10,000 and tap Save.',
    '1. Dine-In चालू करें।\n2. सीटिंग क्षमता 10,000 से अधिक डालकर Save दबाएँ।',
    'Validation error appears.',
    'वैलिडेशन एरर संदेश दिखता है।',
    'High'
  ),
  makePA(
    'PA-040',
    'Enter an invalid seating capacity, disable dine-in and save',
    'गलत सीटिंग क्षमता के बाद डाइन-इन बंद कर सेव करना',
    '1. Enter an invalid seating capacity.\n2. Disable Dine-In and tap Save.',
    '1. गलत सीटिंग क्षमता डालें।\n2. Dine-In बंद करके Save दबाएँ।',
    'Seating capacity resets to zero and settings save successfully.',
    'सीटिंग क्षमता 0 पर रीसेट होती है और सेटिंग्स सेव हो जाती हैं।',
    'High'
  ),
  makePA(
    'PA-041',
    'Configure reservation duration, advance booking and cancellation notice',
    'बुकिंग अवधि, एडवांस बुकिंग और रद्द समय सीमा सेट करना',
    '1. Set reservation slot duration, advance days, and cancellation notice and save.',
    '1. बुकिंग अवधि, एडवांस दिन और रद्द समय सीमा सेट कर सेव करें।',
    'Customer booking rules reflect the saved settings.',
    'ग्राहक बुकिंग नियम सेव की गई सेटिंग्स के अनुसार काम करते हैं।',
    'High'
  ),
  makePA(
    'PA-042',
    'Configure estimated dining cost and guest count',
    'अनुमानित डाइनिंग खर्च और मेहमान संख्या सेट करना',
    '1. Set estimated dining cost and guest count in Partner App and save.',
    '1. पार्टनर ऐप में अनुमानित डाइनिंग खर्च और मेहमान संख्या सेट कर सेव करें।',
    'Correct estimate appears in the booking interface.',
    'बुकिंग इंटरफ़ेस में सही अनुमानित खर्च दिखता है।',
    'High'
  ),
  makePA(
    'PA-043',
    'Accept or decline a reservation',
    'बुकिंग स्वीकार या अस्वीकार करना',
    '1. Accept or decline an incoming dine-in booking in Partner App.',
    '1. पार्टनर ऐप में आने वाली डाइन-इन बुकिंग को स्वीकार या अस्वीकार करें।',
    'Customer receives the updated booking status.',
    'ग्राहक को अपडेट की गई बुकिंग स्थिति मिलती है।',
    'Critical'
  ),
  makePA(
    'PA-044',
    'Complete, cancel or mark a reservation as no-show',
    'बुकिंग पूर्ण, रद्द या नो-शो चिह्नित करना',
    '1. Mark bookings as Completed, Cancelled, and No-Show in Partner App.',
    '1. पार्टनर ऐप में बुकिंग को Completed, Cancelled और No-Show चिह्नित करें।',
    'Booking status and occupancy update correctly.',
    'बुकिंग स्थिति और सीट उपलब्धता सही अपडेट होती है।',
    'High'
  ),
  makePA(
    'PA-045',
    'Create percentage, flat discount and other supported coupons',
    'प्रतिशत, फ्लैट छूट और अन्य कूपन बनाना',
    '1. Create % discount and flat ₹ off coupons in Partner App.',
    '1. पार्टनर ऐप में % छूट और फ्लैट ₹ छूट कूपन बनाएँ।',
    'Eligible customers receive the correct discount.',
    'योग्य ग्राहकों को सही छूट मिलती है।',
    'High'
  ),
  makePA(
    'PA-046',
    'Configure delivery coverage and delivery charges',
    'डिलीवरी क्षेत्र और डिलीवरी शुल्क सेट करना',
    '1. Set deliverable pincodes/radius and delivery charges in Partner App.',
    '1. पार्टनर ऐप में डिलीवरी पिनकोड/दायरा और शुल्क सेट करें।',
    'Customer availability and delivery charges update correctly.',
    'ग्राहक उपलब्धता और डिलीवरी शुल्क सही अपडेट होते हैं।',
    'Critical'
  ),
  makePA(
    'PA-047',
    'Configure home delivery, takeaway and accepted payment methods',
    'होम डिलीवरी, टेकअवे और भुगतान विकल्प सेट करना',
    '1. Toggle Home Delivery, Takeaway, COD, and Online Payment options and save.',
    '1. Home Delivery, Takeaway, COD और Online Payment विकल्प सेट कर सेव करें।',
    'Checkout displays the enabled options.',
    'चेकआउट पर केवल चालू किए गए विकल्प दिखते हैं।',
    'Critical'
  ),
  makePA(
    'PA-048',
    'Update restaurant logo, banner, operating hours and contact information',
    'रेस्टोरेंट लोगो, बैनर, समय और संपर्क अपडेट करना',
    '1. Update logo, banner, kitchen hours, and phone/WhatsApp in Partner App.',
    '1. पार्टनर ऐप में लोगो, बैनर, किचन समय और संपर्क जानकारी अपडेट करें।',
    'Customer storefront reflects saved settings.',
    'ग्राहक स्टोरफ्रंट पर सेव की गई सेटिंग्स दिखती हैं।',
    'High'
  ),
  makePA(
    'PA-049',
    'Configure order and reservation notification sounds',
    'ऑर्डर और बुकिंग नोटिफ़िकेशन साउंड सेट करना',
    '1. Configure order & booking alert sounds and test foreground/background alerts.',
    '1. ऑर्डर और बुकिंग अलर्ट साउंड सेट करें और फ़ोरग्राउंड/बैकग्राउंड अलर्ट जाँचें।',
    'Selected sounds play for corresponding events, including supported background notifications.',
    'संबंधित इवेंट पर चुने गए साउंड बजते हैं, बैकग्राउंड नोटिफ़िकेशन सहित।',
    'High'
  ),
  makePA(
    'PA-050',
    'Check subscription, wallet, reviews, followers and customer queries',
    'सब्सक्रिप्शन, वॉलेट, समीक्षाएँ, फ़ॉलोअर्स और ग्राहक सवाल जाँचें',
    '1. Open Subscription, Wallet, Reviews, Followers, and Customer Queries in Partner App.',
    '1. पार्टनर ऐप में Subscription, Wallet, Reviews, Followers और Customer Queries खोलें।',
    'Correct restaurant-specific information appears and supported actions work.',
    'रेस्टोरेंट की सही जानकारी दिखती है और सभी एक्शन काम करते हैं।',
    'Medium'
  ),
];

