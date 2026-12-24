import { TestCase } from '../types';

const makeCA = (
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
  section: '18. BuyyBox Customer App',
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

export const TEST_CASES_APP_CUSTOMER: TestCase[] = [
  makeCA(
    'CA-001',
    'Switch from Shopping to Food',
    'शॉपिंग से फ़ूड मार्केटप्लेस पर स्विच करना',
    '1. Open BuyyBox Customer App.\n2. Switch from Shopping to Food tab/section.',
    '1. BuyyBox ग्राहक ऐप खोलें।\n2. Shopping से Food सेक्शन पर स्विच करें।',
    'Food marketplace opens with restaurant content.',
    'रेस्टोरेंट सामग्री के साथ फ़ूड मार्केटप्लेस खुलता है।',
    'Critical'
  ),
  makeCA(
    'CA-002',
    'Allow location permission',
    'लोकेशन अनुमति देना',
    '1. Grant device location permission when prompted in Customer App.',
    '1. ग्राहक ऐप में पूछने पर लोकेशन अनुमति (Allow) दें।',
    'Nearby restaurants are displayed correctly.',
    'आस-पास के रेस्टोरेंट सही दिखाई देते हैं।',
    'Critical'
  ),
  makeCA(
    'CA-003',
    'Deny location permission and select location manually',
    'लोकेशन अनुमति न देकर मैनुअल पता चुनना',
    '1. Deny location permission.\n2. Enter pincode or select area manually.',
    '1. लोकेशन अनुमति अस्वीकार करें।\n2. मैनुअल रूप से पिनकोड या क्षेत्र चुनें।',
    'Restaurant discovery works with the selected location.',
    'चुनी गई लोकेशन के अनुसार रेस्टोरेंट दिखते हैं।',
    'High'
  ),
  makeCA(
    'CA-004',
    'Change customer location',
    'ग्राहक लोकेशन बदलना',
    '1. Change location/pincode at the top of Food screen.',
    '1. फ़ूड स्क्रीन के ऊपर लोकेशन/पिनकोड बदलें।',
    'Restaurant availability updates accordingly.',
    'रेस्टोरेंट उपलब्धता उसी अनुसार अपडेट होती है।',
    'High'
  ),
  makeCA(
    'CA-005',
    'Search by restaurant name',
    'रेस्टोरेंट के नाम से खोजना',
    '1. Type a restaurant name in Customer App Food search.',
    '1. ग्राहक ऐप फ़ूड सर्च में रेस्टोरेंट का नाम लिखें।',
    'Relevant restaurants are displayed.',
    'संबंधित रेस्टोरेंट दिखाई देते हैं।',
    'High'
  ),
  makeCA(
    'CA-006',
    'Search by dish name or cuisine',
    'डिश या क्विज़ीन के नाम से खोजना',
    '1. Search for a dish name or cuisine in Customer App.',
    '1. ग्राहक ऐप में डिश का नाम या क्विज़ीन खोजें।',
    'Relevant results are displayed.',
    'सही परिणाम दिखाई देते हैं।',
    'High'
  ),
  makeCA(
    'CA-007',
    'Browse food categories',
    'फ़ूड कैटेगरी ब्राउज़ करना',
    '1. Tap different food categories (Biryani, Pizza, North Indian, etc.).',
    '1. अलग-अलग फ़ूड कैटेगरी (Biryani, Pizza आदि) पर टैप करें।',
    'Appropriate dishes and restaurants appear.',
    'संबंधित डिश और रेस्टोरेंट दिखते हैं।',
    'High'
  ),
  makeCA(
    'CA-008',
    'Check a retailer upgraded to a restaurant',
    'रिटेलर से रेस्टोरेंट में अपग्रेड दुकान जाँचें',
    '1. Search for a merchant upgraded from retailer to restaurant.',
    '1. रिटेलर से रेस्टोरेंट में अपग्रेड किए गए मर्चेंट को खोजें।',
    'Merchant appears in the Food marketplace according to its current category.',
    'मर्चेंट अपनी वर्तमान कैटेगरी के अनुसार फ़ूड मार्केटप्लेस में दिखता है।',
    'Medium'
  ),
  makeCA(
    'CA-009',
    'Open a restaurant outside delivery coverage',
    'डिलीवरी क्षेत्र से बाहर का रेस्टोरेंट खोलना',
    '1. Set a non-deliverable pincode and open a restaurant.',
    '1. नॉन-डिलीवरेबल पिनकोड सेट करें और कोई रेस्टोरेंट खोलें।',
    'Appropriate location availability message appears.',
    'सही लोकेशन उपलब्धता चेतावनी दिखती है।',
    'High'
  ),
  makeCA(
    'CA-010',
    'Open a closed restaurant',
    'बंद रेस्टोरेंट खोलना',
    '1. Open a restaurant whose kitchen is Closed/Paused.',
    '1. ऐसा रेस्टोरेंट खोलें जिसका किचन बंद/पॉज़ है।',
    'Menu browsing and ordering follow restaurant availability rules.',
    'मेन्यू देखना और ऑर्डर करना रेस्टोरेंट उपलब्धता नियमों का पालन करता है।',
    'High'
  ),
  makeCA(
    'CA-011',
    'Open a restaurant storefront',
    'रेस्टोरेंट स्टोरफ्रंट खोलना',
    '1. Tap any restaurant card to open its storefront.',
    '1. किसी भी रेस्टोरेंट कार्ड पर टैप करके स्टोरफ्रंट खोलें।',
    'Correct logo, name, menu and address appear.',
    'सही लोगो, नाम, मेन्यू और पता दिखता है।',
    'Critical'
  ),
  makeCA(
    'CA-012',
    'Follow and unfollow or save a restaurant',
    'रेस्टोरेंट फ़ॉलो/अनफ़ॉलो या सेव करना',
    '1. Tap Follow/Bookmark on a restaurant, then unfollow/remove.',
    '1. रेस्टोरेंट पर Follow/Bookmark दबाएँ, फिर अनफ़ॉलो करें।',
    'Customer preference is saved correctly.',
    'ग्राहक की पसंद सही सेव होती है।',
    'Low'
  ),
  makeCA(
    'CA-013',
    'Search within restaurant menu',
    'रेस्टोरेंट मेन्यू के अंदर खोजना',
    '1. Use the in-store search bar inside a restaurant.',
    '1. रेस्टोरेंट के अंदर इन-स्टोर सर्च बार का उपयोग करें।',
    'Matching dishes appear within that restaurant.',
    'उस रेस्टोरेंट की मेल खाने वाली डिश दिखती हैं।',
    'High'
  ),
  makeCA(
    'CA-014',
    'Apply vegetarian and non-vegetarian filters',
    'शाकाहारी और मांसाहारी फ़िल्टर लगाना',
    '1. Toggle Veg and Non-Veg filters on restaurant menu.',
    '1. रेस्टोरेंट मेन्यू पर Veg और Non-Veg फ़िल्टर टॉगल करें।',
    'Correct dishes are displayed.',
    'केवल चुने गए प्रकार की डिश दिखती हैं।',
    'High'
  ),
  makeCA(
    'CA-015',
    'Open dish details',
    'डिश विवरण खोलना',
    '1. Tap on a dish to open its detail sheet/popup.',
    '1. विवरण देखने के लिए किसी डिश पर टैप करें।',
    'Image, description, price and dietary information appear.',
    'फ़ोटो, विवरण, कीमत और डाइट जानकारी दिखती है।',
    'High'
  ),
  makeCA(
    'CA-016',
    'Check serving quantity, weight and preparation time',
    'सर्विंग मात्रा, वज़न और तैयारी समय जाँचें',
    '1. Check serving size, weight, and prep time in dish details.',
    '1. डिश विवरण में सर्विंग साइज, वज़न और तैयारी का समय जाँचें।',
    'Information matches restaurant configuration.',
    'जानकारी रेस्टोरेंट सेटिंग्स से मेल खाती है।',
    'Medium'
  ),
  makeCA(
    'CA-017',
    'Select Half, Full or another dish variant',
    'Half, Full या अन्य डिश वेरिएंट चुनना',
    '1. Tap different variants (Half/Full) on a dish.',
    '1. डिश पर अलग-अलग वेरिएंट (Half/Full) चुनें।',
    'Price updates according to selected variant.',
    'चुने गए वेरिएंट के अनुसार कीमत अपडेट होती है।',
    'Critical'
  ),
  makeCA(
    'CA-018',
    'Open a dish with a customized variant heading',
    'कस्टम वेरिएंट शीर्षक वाली डिश खोलना',
    '1. Open a dish whose variant heading was customized (e.g. Weight / Serving Size).',
    '1. ऐसी डिश खोलें जिसका वेरिएंट शीर्षक कस्टम (जैसे Weight / Serving Size) सेट है।',
    'Weight, Serving Size or configured heading appears correctly.',
    'सेट किया गया कस्टम शीर्षक सही दिखाई देता है।',
    'Medium'
  ),
  makeCA(
    'CA-019',
    'Open a dish without variants',
    'बिना वेरिएंट वाली डिश खोलना',
    '1. Open and add a dish that has no variants.',
    '1. बिना वेरिएंट वाली डिश खोलें और कार्ट में जोड़ें।',
    'Dish can be ordered at the base price.',
    'डिश को बेस कीमत पर ऑर्डर किया जा सकता है।',
    'High'
  ),
  makeCA(
    'CA-020',
    'Attempt to select an unavailable variant',
    'अनुपलब्ध वेरिएंट चुनने की कोशिश',
    '1. Try selecting a disabled/unavailable variant on a dish.',
    '1. डिश पर बंद/अनुपलब्ध वेरिएंट चुनने का प्रयास करें।',
    'Unavailable option cannot be ordered.',
    'अनुपलब्ध विकल्प ऑर्डर नहीं किया जा सकता।',
    'High'
  ),
  makeCA(
    'CA-021',
    'Select required and optional add-ons',
    'ज़रूरी और वैकल्पिक ऐड-ऑन चुनना',
    '1. Select required and optional add-ons and add dish to cart.',
    '1. ज़रूरी और वैकल्पिक ऐड-ऑन चुनकर डिश कार्ट में जोड़ें।',
    'Selected add-ons appear with correct pricing.',
    'चुने गए ऐड-ऑन सही कीमत के साथ दिखते हैं।',
    'High'
  ),
  makeCA(
    'CA-022',
    'Submit special preparation instructions',
    'विशेष खाना बनाने के निर्देश भेजना',
    '1. Enter cooking/preparation instructions and place order.',
    '1. खाना बनाने के विशेष निर्देश लिखें और ऑर्डर करें।',
    'Instructions reach the restaurant order.',
    'निर्देश रेस्टोरेंट ऑर्डर तक पहुँचते हैं।',
    'Medium'
  ),
  makeCA(
    'CA-023',
    'Open a meal combo and check included dishes',
    'मील कॉम्बो खोलकर शामिल डिश जाँचें',
    '1. Tap a Meal Combo card to view included dishes.',
    '1. शामिल डिश देखने के लिए Meal Combo कार्ड पर टैप करें।',
    'Correct combo items, quantity and price appear.',
    'सही कॉम्बो आइटम, मात्रा और कीमत दिखती है।',
    'High'
  ),
  makeCA(
    'CA-024',
    'Add a configured dish to the cart',
    'चुने गए वेरिएंट व ऐड-ऑन के साथ डिश कार्ट में जोड़ना',
    '1. Add a dish with variant and add-ons to cart and open Cart.',
    '1. वेरिएंट और ऐड-ऑन के साथ डिश कार्ट में जोड़ें और कार्ट खोलें।',
    'Selected variant, add-ons and quantity are retained.',
    'चुने गए वेरिएंट, ऐड-ऑन और मात्रा कार्ट में बने रहते हैं।',
    'Critical'
  ),
  makeCA(
    'CA-025',
    'Increase, decrease and remove cart quantities',
    'कार्ट में मात्रा बढ़ाना, घटाना और हटाना',
    '1. Increase, decrease, and remove items in Cart.',
    '1. कार्ट में आइटम की मात्रा बढ़ाएँ, घटाएँ और हटाएँ।',
    'Cart total recalculates correctly.',
    'कार्ट की कुल राशि सही गणना होती है।',
    'Critical'
  ),
  makeCA(
    'CA-026',
    'Add a dish from another restaurant',
    'दूसरे रेस्टोरेंट की डिश कार्ट में जोड़ना',
    '1. With items from Restaurant A in cart, try adding a dish from Restaurant B.',
    '1. कार्ट में रेस्टोरेंट A के आइटम होने पर रेस्टोरेंट B की डिश जोड़ें।',
    'Restaurant cart conflict is handled with appropriate customer confirmation.',
    'ग्राहक पुष्टि के साथ रेस्टोरेंट कार्ट कन्फ्लिक्ट सही संभाला जाता है।',
    'High'
  ),
  makeCA(
    'CA-027',
    'Close and reopen the app with items in the cart',
    'कार्ट में आइटम रहते हुए ऐप बंद कर दोबारा खोलना',
    '1. Add items to cart, close app completely, and reopen.',
    '1. कार्ट में आइटम जोड़कर ऐप बंद करें और फिर खोलें।',
    'Cart state is restored correctly.',
    'कार्ट की स्थिति वापस सही लोड होती है।',
    'High'
  ),
  makeCA(
    'CA-028',
    'Apply a valid, expired or ineligible coupon',
    'मान्य, एक्सपायर्ड या अयोग्य कूपन लागू करना',
    '1. Try applying a valid coupon, an expired coupon, and an ineligible coupon.',
    '1. मान्य, एक्सपायर्ड और अयोग्य कूपन लागू करने का प्रयास करें।',
    'Correct discount or validation message appears.',
    'सही छूट या चेतावनी संदेश दिखता है।',
    'High'
  ),
  makeCA(
    'CA-029',
    'Change delivery address during checkout',
    'चेकआउट के दौरान डिलीवरी पता बदलना',
    '1. Switch delivery address on the checkout screen.',
    '1. चेकआउट स्क्रीन पर डिलीवरी पता बदलें।',
    'Serviceability and charges are recalculated.',
    'डिलीवरी उपलब्धता और शुल्क फिर से गणना होते हैं।',
    'High'
  ),
  makeCA(
    'CA-030',
    'Select takeaway instead of home delivery',
    'होम डिलीवरी की जगह टेकअवे चुनना',
    '1. Select Takeaway option at checkout.',
    '1. चेकआउट पर Takeaway विकल्प चुनें।',
    'Pickup checkout applies the appropriate charges and information.',
    'पिकअप चेकआउट पर सही शुल्क और जानकारी लागू होती है।',
    'High'
  ),
  makeCA(
    'CA-031',
    'Attempt checkout using a disabled fulfilment method',
    'बंद किए गए ऑर्डर प्रकार से चेकआउट प्रयास',
    '1. Check checkout when Delivery or Takeaway is disabled by the restaurant.',
    '1. जब रेस्टोरेंट ने Delivery या Takeaway बंद किया हो तब चेकआउट जाँचें।',
    'Unavailable method cannot be selected.',
    'असक्रिय विकल्प चुना नहीं जा सकता।',
    'High'
  ),
  makeCA(
    'CA-032',
    'Check GST, packaging, delivery and discount breakdown',
    'GST, पैकेजिंग, डिलीवरी और छूट विवरण जाँचें',
    '1. Inspect every fee line and final payable amount at checkout.',
    '1. चेकआउट पर हर शुल्क लाइन और अंतिम देय राशि जाँचें।',
    'Final payable amount matches the server quotation.',
    'अंतिम देय राशि सर्वर कोटेशन से मेल खाती है।',
    'Critical'
  ),
  makeCA(
    'CA-033',
    'Place a Cash on Delivery order',
    'कैश ऑन डिलीवरी (COD) ऑर्डर करना',
    '1. Select Cash on Delivery and tap Place Order.',
    '1. Cash on Delivery चुनकर Place Order दबाएँ।',
    'Order is created with the correct payment status.',
    'सही भुगतान स्थिति के साथ ऑर्डर बन जाता है।',
    'Critical'
  ),
  makeCA(
    'CA-034',
    'Complete a successful online payment',
    'सफल ऑनलाइन भुगतान करना',
    '1. Select Online Payment and complete test payment.',
    '1. Online Payment चुनें और टेस्ट भुगतान पूरा करें।',
    'Single confirmed order is created with correct payment reference.',
    'सही भुगतान संदर्भ के साथ एक कन्फ़र्म ऑर्डर बनता है।',
    'Critical'
  ),
  makeCA(
    'CA-035',
    'Cancel or fail an online payment',
    'ऑनलाइन भुगतान रद्द या असफल होना',
    '1. Cancel or fail the payment gateway step.',
    '1. पेमेंट गेटवे स्टेप को रद्द या असफल करें।',
    'Payment remains unsuccessful and recovery is available.',
    'भुगतान असफल रहता है और दोबारा कोशिश का विकल्प मिलता है।',
    'High'
  ),
  makeCA(
    'CA-036',
    'Tap payment or Place Order repeatedly',
    'Place Order या भुगतान बटन बार-बार दबाना',
    '1. Rapidly tap Place Order / Pay multiple times.',
    '1. Place Order / Pay बटन पर जल्दी-जल्दी कई बार टैप करें।',
    'Duplicate orders and charges are prevented.',
    'डुप्लिकेट ऑर्डर और दोहरा शुल्क नहीं कटता।',
    'Critical'
  ),
  makeCA(
    'CA-037',
    'Change dish price or stock from Partner App during checkout',
    'चेकआउट के समय पार्टनर ऐप से कीमत या स्टॉक बदलना',
    '1. Keep item in Customer App checkout.\n2. Change its price or mark Out of Stock in Partner App and proceed.',
    '1. ग्राहक ऐप चेकआउट पर आइटम रखें।\n2. पार्टनर ऐप से कीमत बदलें या Out of Stock करें और आगे बढ़ें।',
    'Customer receives updated pricing or availability before order confirmation.',
    'ऑर्डर कन्फ़र्म होने से पहले ग्राहक को अपडेट कीमत या उपलब्धता दिखती है।',
    'High'
  ),
  makeCA(
    'CA-038',
    'Track a placed restaurant order',
    'प्लेस किए गए ऑर्डर को ट्रैक करना',
    '1. Open My Orders -> Track Order in Customer App.',
    '1. ग्राहक ऐप में My Orders -> Track Order खोलें।',
    'Latest order status and available rider tracking are displayed.',
    'ताज़ा ऑर्डर स्थिति और उपलब्ध राइडर ट्रैकिंग दिखती है।',
    'Critical'
  ),
  makeCA(
    'CA-039',
    'View delivery verification OTP, where required',
    'डिलीवरी सत्यापन OTP देखना',
    '1. Open an Out for Delivery order requiring delivery OTP.',
    '1. डिलीवरी OTP वाले Out for Delivery ऑर्डर को खोलें।',
    'Correct OTP is associated with the corresponding order.',
    'संबंधित ऑर्डर के लिए सही OTP दिखाई देता है।',
    'High'
  ),
  makeCA(
    'CA-040',
    'Request cancellation, return or refund',
    'ऑर्डर रद्द, रिटर्न या रिफंड अनुरोध करना',
    '1. Submit a cancellation, return, or refund request on an eligible order.',
    '1. योग्य ऑर्डर पर रद्द, रिटर्न या रिफंड अनुरोध भेजें।',
    'Applicable eligibility rules and status updates are displayed.',
    'लागू पात्रता नियम और स्थिति अपडेट दिखते हैं।',
    'High'
  ),
  makeCA(
    'CA-041',
    'Download invoice and submit an eligible restaurant or dish review',
    'इनवॉइस डाउनलोड करना और समीक्षा देना',
    '1. Download invoice on a delivered order.\n2. Submit a star rating and review.',
    '1. डिलीवर ऑर्डर का इनवॉइस डाउनलोड करें।\n2. स्टार रेटिंग और समीक्षा सबमिट करें।',
    'Correct invoice and review records are created.',
    'सही इनवॉइस और समीक्षा रिकॉर्ड बनते हैं।',
    'Medium'
  ),
  makeCA(
    'CA-042',
    'Discover restaurants offering dine-in',
    'डाइन-इन सुविधा वाले रेस्टोरेंट खोजना',
    '1. Open Dine In in Customer App for your location.',
    '1. ग्राहक ऐप में अपनी लोकेशन के लिए Dine In खोलें।',
    'Eligible dine-in restaurants appear for the selected location.',
    'चुनी गई लोकेशन के योग्य डाइन-इन रेस्टोरेंट दिखते हैं।',
    'High'
  ),
  makeCA(
    'CA-043',
    'Select date, time slot and guest count',
    'तारीख, समय स्लॉट और मेहमान संख्या चुनना',
    '1. Pick a reservation date, guest count, and time slot in Customer App.',
    '1. ग्राहक ऐप में बुकिंग की तारीख, मेहमान संख्या और समय स्लॉट चुनें।',
    'Available slots appear and capacity rules are enforced.',
    'उपलब्ध स्लॉट दिखते हैं और सीट क्षमता नियम लागू होते हैं।',
    'High'
  ),
  makeCA(
    'CA-044',
    'Submit a reservation and check applicable fees',
    'बुकिंग सबमिट करना और लागू शुल्क जाँचें',
    '1. Submit a dine-in booking and verify any applicable reservation/payment fee.',
    '1. डाइन-इन बुकिंग सबमिट करें और लागू शुल्क/भुगतान जाँचें।',
    'Booking is created with accurate reservation and payment information, where supported.',
    'सटीक बुकिंग और भुगतान जानकारी के साथ बुकिंग बन जाती है।',
    'Critical'
  ),
  makeCA(
    'CA-045',
    'Reschedule or cancel a booking',
    'बुकिंग रीशेड्यूल या रद्द करना',
    '1. Open a booking in Customer App and try rescheduling or cancelling.',
    '1. ग्राहक ऐप में बुकिंग खोलें और रीशेड्यूल या रद्द करने का प्रयास करें।',
    'Applicable booking restrictions are enforced and updated status appears.',
    'लागू नियम काम करते हैं और अपडेट स्थिति दिखती है।',
    'High'
  ),
];

