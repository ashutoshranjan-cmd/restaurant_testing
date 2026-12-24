import { TestCase } from '../types';

const makeDA = (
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
  section: '19. BuyyBox Delivery App',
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

const makeE2E = (
  id: string,
  feature: string,
  featureHi: string,
  steps: string,
  stepsHi: string,
  expectedResult: string,
  expectedResultHi: string,
  priority: TestCase['priority'] = 'Critical'
): TestCase => ({
  id,
  section: '20. Cross-Platform Integration',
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

export const TEST_CASES_APP_DELIVERY_AND_E2E: TestCase[] = [
  // 19. BuyyBox Delivery App (27 cases)
  makeDA(
    'DA-001',
    'Login using a valid restaurant DLV ID',
    'मान्य रेस्टोरेंट DLV ID से लॉगिन',
    '1. Open Delivery App.\n2. Log in with a valid restaurant delivery staff (DLV) ID.',
    '1. डिलीवरी ऐप खोलें।\n2. मान्य रेस्टोरेंट डिलीवरी स्टाफ (DLV) ID से लॉगिन करें।',
    'Assigned restaurant delivery dashboard opens.',
    'असाइन किया गया रेस्टोरेंट डिलीवरी डैशबोर्ड खुलता है।',
    'Critical'
  ),
  makeDA(
    'DA-002',
    'Login using a valid BBG ID',
    'मान्य BBG ID से लॉगिन',
    '1. Open Delivery App.\n2. Log in with a valid BuyyBox Hero (BBG) ID.',
    '1. डिलीवरी ऐप खोलें।\n2. मान्य BuyyBox Hero (BBG) ID से लॉगिन करें।',
    'BuyyBox Hero delivery dashboard opens.',
    'BuyyBox Hero डिलीवरी डैशबोर्ड खुलता है।',
    'Critical'
  ),
  makeDA(
    'DA-003',
    'Login using invalid or deactivated credentials',
    'अमान्य या निष्क्रिय अकाउंट से लॉगिन जाँच',
    '1. Try logging in with wrong password or a deactivated DLV/BBG ID.',
    '1. गलत पासवर्ड या बंद किए गए DLV/BBG ID से लॉगिन का प्रयास करें।',
    'Access is rejected correctly.',
    'पहुँच सही तरीके से अस्वीकार होती है।',
    'High'
  ),
  makeDA(
    'DA-004',
    'Check orders using two different restaurant staff accounts',
    'दो अलग-अलग स्टाफ अकाउंट में ऑर्डर जाँचें',
    '1. Log in as Staff A and Staff B separately in Delivery App.',
    '1. डिलीवरी ऐप में स्टाफ A और स्टाफ B से अलग-अलग लॉगिन करें।',
    'Each account sees its authorized orders.',
    'प्रत्येक अकाउंट को केवल अपने अधिकृत ऑर्डर दिखते हैं।',
    'High'
  ),
  makeDA(
    'DA-005',
    'Assign a food order from the Partner App to DLV staff',
    'पार्टनर ऐप से DLV स्टाफ को ऑर्डर असाइन करना',
    '1. Assign an order to DLV staff from Partner App.\n2. Check Delivery App.',
    '1. पार्टनर ऐप से DLV स्टाफ को ऑर्डर असाइन करें।\n2. डिलीवरी ऐप जाँचें।',
    'Assigned order appears in the Delivery App.',
    'असाइन किया गया ऑर्डर डिलीवरी ऐप में दिखता है।',
    'Critical'
  ),
  makeDA(
    'DA-006',
    'Set BuyyBox Hero online and offline',
    'BuyyBox Hero को ऑनलाइन और ऑफलाइन करना',
    '1. Toggle Online/Offline duty switch in BBG Delivery App.',
    '1. BBG डिलीवरी ऐप में Online/Offline ड्यूटी स्विच टॉगल करें।',
    'Delivery offer eligibility updates according to duty status.',
    'ड्यूटी स्थिति के अनुसार डिलीवरी ऑफ़र पात्रता अपडेट होती है।',
    'High'
  ),
  makeDA(
    'DA-007',
    'Request BuyyBox delivery from an eligible restaurant',
    'योग्य रेस्टोरेंट से BuyyBox डिलीवरी अनुरोध',
    '1. Request BuyyBox Hero delivery from Partner App.\n2. Check nearby online Heroes.',
    '1. पार्टनर ऐप से BuyyBox Hero डिलीवरी का अनुरोध करें।\n2. आस-पास के ऑनलाइन Heroes पर जाँचें।',
    'Delivery offer appears for eligible nearby Heroes.',
    'योग्य नजदीकी Heroes को डिलीवरी ऑफ़र दिखता है।',
    'Critical'
  ),
  makeDA(
    'DA-008',
    'Attempt to accept an order that is still preparing',
    'तैयार हो रहे ऑर्डर को स्वीकार करने की कोशिश',
    '1. Check pickup/accept behavior while order status is still Preparing.',
    '1. जब ऑर्डर अभी Preparing में हो तब पिकअप/एक्सेप्ट व्यवहार जाँचें।',
    'Pickup eligibility rules are enforced.',
    'पिकअप पात्रता नियम सही लागू होते हैं।',
    'High'
  ),
  makeDA(
    'DA-009',
    'Two Heroes attempt to accept the same delivery',
    'दो Heroes द्वारा एक ही डिलीवरी स्वीकार करना',
    '1. Have two Heroes tap Accept on the same delivery offer at the same time.',
    '1. दो Heroes से एक ही समय पर एक ही डिलीवरी ऑफ़र पर Accept दबाएँ।',
    'Only one successful assignment is created.',
    'केवल एक ही राइडर को डिलीवरी असाइन होती है।',
    'Critical'
  ),
  makeDA(
    'DA-010',
    'Open restaurant pickup details',
    'रेस्टोरेंट पिकअप विवरण खोलना',
    '1. Open an accepted delivery in Delivery App.',
    '1. डिलीवरी ऐप में स्वीकार की गई डिलीवरी खोलें।',
    'Correct restaurant address, order items and quantities appear.',
    'सही रेस्टोरेंट पता, ऑर्डर आइटम और मात्रा दिखती है।',
    'High'
  ),
  makeDA(
    'DA-011',
    'Open navigation to restaurant',
    'रेस्टोरेंट के लिए नेविगेशन खोलना',
    '1. Tap Navigate / Map on the pickup screen.',
    '1. पिकअप स्क्रीन पर Navigate / Map दबाएँ।',
    'Correct pickup destination is used.',
    'सही पिकअप लोकेशन मैप में खुलती है।',
    'Medium'
  ),
  makeDA(
    'DA-012',
    'Confirm pickup as DLV staff',
    'DLV स्टाफ के रूप में पिकअप कन्फ़र्म करना',
    '1. Confirm pickup in Delivery App using a restaurant DLV account.',
    '1. रेस्टोरेंट DLV अकाउंट से डिलीवरी ऐप में पिकअप कन्फ़र्म करें।',
    'Pickup succeeds under the restaurant staff verification rules.',
    'रेस्टोरेंट स्टाफ सत्यापन नियमों के तहत पिकअप सफल होता है।',
    'High'
  ),
  makeDA(
    'DA-013',
    'Complete BuyyBox Hero pickup verification',
    'BuyyBox Hero पिकअप सत्यापन पूरा करना',
    '1. Enter/verify the fleet pickup code with the restaurant.',
    '1. रेस्टोरेंट के साथ फ़्लीट पिकअप कोड सत्यापित करें।',
    'Restaurant verifies the applicable fleet pickup code.',
    'रेस्टोरेंट लागू फ़्लीट पिकअप कोड सत्यापित करता है।',
    'Critical'
  ),
  makeDA(
    'DA-014',
    'Enter an incorrect or expired pickup code',
    'गलत या एक्सपायर्ड पिकअप कोड डालना',
    '1. Enter a wrong or expired pickup code during pickup verification.',
    '1. पिकअप सत्यापन के दौरान गलत या एक्सपायर्ड कोड डालें।',
    'Pickup verification is rejected.',
    'पिकअप सत्यापन अस्वीकार हो जाता है।',
    'High'
  ),
  makeDA(
    'DA-015',
    'Complete successful pickup',
    'सफल पिकअप पूरा करना',
    '1. Complete pickup verification and check order status across all apps.',
    '1. पिकअप पूरा करें और सभी ऐप पर ऑर्डर स्थिति जाँचें।',
    'Order status changes to Out for Delivery across platforms.',
    'सभी प्लेटफ़ॉर्म पर ऑर्डर स्थिति Out for Delivery हो जाती है।',
    'Critical'
  ),
  makeDA(
    'DA-016',
    'Navigate to customer address',
    'ग्राहक के पते पर नेविगेट करना',
    '1. Tap Navigate to Customer after pickup.',
    '1. पिकअप के बाद Navigate to Customer पर टैप करें।',
    'Correct delivery location is displayed.',
    'ग्राहक की सही डिलीवरी लोकेशन दिखती है।',
    'High'
  ),
  makeDA(
    'DA-017',
    'Contact customer or restaurant',
    'ग्राहक या रेस्टोरेंट से संपर्क करना',
    '1. Use the Call/Contact button for customer or restaurant in Delivery App.',
    '1. डिलीवरी ऐप में ग्राहक या रेस्टोरेंट के लिए Call/Contact बटन उपयोग करें।',
    'Configured contact functionality and privacy controls work.',
    'संपर्क सुविधा और गोपनीयता नियंत्रण सही काम करते हैं।',
    'Medium'
  ),
  makeDA(
    'DA-018',
    'Complete delivery using a valid customer OTP',
    'मान्य ग्राहक OTP से डिलीवरी पूरी करना',
    '1. Enter the valid customer delivery OTP and confirm delivery.',
    '1. मान्य ग्राहक डिलीवरी OTP डालकर डिलीवरी कन्फ़र्म करें।',
    'Order is marked delivered successfully.',
    'ऑर्डर सफलतापूर्वक Delivered चिह्नित होता है।',
    'Critical'
  ),
  makeDA(
    'DA-019',
    'Enter incorrect or expired delivery OTP',
    'गलत या एक्सपायर्ड डिलीवरी OTP डालना',
    '1. Enter an invalid delivery OTP and try completing delivery.',
    '1. गलत डिलीवरी OTP डालकर डिलीवरी पूरी करने का प्रयास करें।',
    'Delivery verification is rejected.',
    'डिलीवरी सत्यापन अस्वीकार हो जाता है।',
    'High'
  ),
  makeDA(
    'DA-020',
    'Deliver a Cash on Delivery order',
    'कैश ऑन डिलीवरी (COD) ऑर्डर डिलीवर करना',
    '1. Deliver a COD order and verify collectible amount.',
    '1. COD ऑर्डर डिलीवर करें और वसूली योग्य राशि जाँचें।',
    'Correct collectible amount appears and collection is recorded.',
    'सही वसूली राशि दिखती है और कलेक्शन रिकॉर्ड होता है।',
    'Critical'
  ),
  makeDA(
    'DA-021',
    'Deliver a prepaid order',
    'प्रीपेड ऑर्डर डिलीवर करना',
    '1. Deliver an online-paid order in Delivery App.',
    '1. डिलीवरी ऐप में ऑनलाइन भुगतान वाला ऑर्डर डिलीवर करें।',
    'Correct prepaid status appears without additional collection.',
    'बिना अतिरिक्त वसूली के सही प्रीपेड स्थिति दिखती है।',
    'High'
  ),
  makeDA(
    'DA-022',
    'Upload delivery proof where required',
    'आवश्यक होने पर डिलीवरी प्रूफ़ अपलोड करना',
    '1. Capture/upload delivery proof photo where required and complete delivery.',
    '1. जहाँ ज़रूरी हो वहाँ डिलीवरी प्रूफ़ फ़ोटो अपलोड कर डिलीवरी पूरी करें।',
    'Valid proof is saved with the delivery record.',
    'डिलीवरी रिकॉर्ड के साथ वैध प्रूफ़ सेव होता है।',
    'Medium'
  ),
  makeDA(
    'DA-023',
    'Attempt delivery confirmation repeatedly',
    'डिलीवरी कन्फ़र्मेशन बटन बार-बार दबाना',
    '1. Rapidly tap Confirm Delivery multiple times.',
    '1. Confirm Delivery पर जल्दी-जल्दी कई बार टैप करें।',
    'A single delivery completion record is created.',
    'केवल एक ही डिलीवरी पूर्ण रिकॉर्ड बनता है।',
    'High'
  ),
  makeDA(
    'DA-024',
    'Simulate customer unavailable, incorrect address or failed delivery',
    'ग्राहक अनुपलब्ध, गलत पता या असफल डिलीवरी जाँच',
    '1. Trigger failed delivery / customer unavailable flow and select reason.',
    '1. ग्राहक अनुपलब्ध / असफल डिलीवरी फ़्लो चलाएँ और कारण चुनें।',
    'Available exception handling records the correct status and reason.',
    'सही स्थिति और कारण के साथ अपवाद रिकॉर्ड होता है।',
    'High'
  ),
  makeDA(
    'DA-025',
    'Receive and complete an eligible restaurant return pickup',
    'योग्य रेस्टोरेंट रिटर्न पिकअप प्राप्त और पूरा करना',
    '1. Receive a return pickup task and complete return delivery to restaurant.',
    '1. रिटर्न पिकअप कार्य प्राप्त करें और रेस्टोरेंट को रिटर्न पूरा करें।',
    'Return status updates through the applicable restaurant receipt workflow.',
    'रेस्टोरेंट रिसीप्ट वर्कफ़्लो के अनुसार रिटर्न स्थिति अपडेट होती है।',
    'Medium'
  ),
  makeDA(
    'DA-026',
    'Check completed deliveries, history and applicable earnings',
    'पूरी की गई डिलीवरी, इतिहास और कमाई जाँचें',
    '1. Open Delivery History & Earnings in Delivery App.',
    '1. डिलीवरी ऐप में Delivery History और Earnings खोलें।',
    "Records match the rider's actual deliveries.",
    'रिकॉर्ड राइडर की वास्तविक डिलीवरी से मेल खाते हैं।',
    'High'
  ),
  makeDA(
    'DA-027',
    'Lose internet or location permission during delivery and reconnect',
    'डिलीवरी के दौरान इंटरनेट या लोकेशन बंद होकर दोबारा जुड़ना',
    '1. Turn off internet/location mid-delivery, then turn back on.',
    '1. डिलीवरी के बीच इंटरनेट/लोकेशन बंद करें और फिर चालू करें।',
    'App handles the interruption and restores the order state correctly.',
    'ऐप रुकावट को संभालता है और ऑर्डर स्थिति सही बहाल करता है।',
    'High'
  ),

  // 20. Cross-Platform Integration (10 cases)
  makeE2E(
    'E2E-001',
    'Create a dish on the Partner App',
    'पार्टनर ऐप पर डिश बनाना (सभी जगह सिंक)',
    '1. Create a new dish in Partner App.\n2. Check Food website, Customer App, and restaurant subdomain.',
    '1. पार्टनर ऐप में नई डिश बनाएँ।\n2. फ़ूड वेबसाइट, ग्राहक ऐप और रेस्टोरेंट सबडोमेन जाँचें।',
    'Dish appears on the Food website, customer app and restaurant subdomain.',
    'डिश फ़ूड वेबसाइट, ग्राहक ऐप और रेस्टोरेंट सबडोमेन पर दिखती है।',
    'Critical'
  ),
  makeE2E(
    'E2E-002',
    'Edit dish variants and their prices on the restaurant website',
    'वेबसाइट पर डिश वेरिएंट और कीमत संपादित करना',
    '1. Edit dish variants and prices on the restaurant web dashboard.\n2. Check Customer App, Partner App, and subdomain.',
    '1. रेस्टोरेंट वेब डैशबोर्ड पर वेरिएंट और कीमत बदलें।\n2. ग्राहक ऐप, पार्टनर ऐप और सबडोमेन जाँचें।',
    'Updated variants and prices appear throughout the apps and subdomain.',
    'अपडेट किए गए वेरिएंट और कीमतें सभी ऐप और सबडोमेन पर दिखती हैं।',
    'Critical'
  ),
  makeE2E(
    'E2E-003',
    'Upgrade a retailer account to restaurant',
    'रिटेलर अकाउंट को रेस्टोरेंट में अपग्रेड करना',
    '1. Upgrade a retailer account to restaurant.\n2. Check classification, dashboard, and storefront.',
    '1. रिटेलर अकाउंट को रेस्टोरेंट में अपग्रेड करें।\n2. वर्गीकरण, डैशबोर्ड और स्टोरफ्रंट जाँचें।',
    'Restaurant classification, dashboard and storefront update consistently.',
    'रेस्टोरेंट वर्गीकरण, डैशबोर्ड और स्टोरफ्रंट हर जगह सही अपडेट होते हैं।',
    'High'
  ),
  makeE2E(
    'E2E-004',
    'Place a customer order and fulfil using restaurant DLV staff',
    'ग्राहक ऑर्डर को रेस्टोरेंट DLV स्टाफ से पूरा करना',
    '1. Place order in Customer App.\n2. Accept & assign DLV in Partner App.\n3. Complete delivery in Delivery App.',
    '1. ग्राहक ऐप से ऑर्डर करें।\n2. पार्टनर ऐप से स्वीकार कर DLV को असाइन करें।\n3. डिलीवरी ऐप से डिलीवरी पूरी करें।',
    'Complete order lifecycle synchronizes across all three apps.',
    'तीनों ऐप में पूरा ऑर्डर जीवनचक्र सही सिंक होता है।',
    'Critical'
  ),
  makeE2E(
    'E2E-005',
    'Place a customer order and fulfil using a BuyyBox Hero',
    'ग्राहक ऑर्डर को BuyyBox Hero से पूरा करना',
    '1. Place order in Customer App.\n2. Request BuyyBox Hero in Partner App.\n3. Verify pickup & delivery in BBG Delivery App.',
    '1. ग्राहक ऐप से ऑर्डर करें।\n2. पार्टनर ऐप से BuyyBox Hero अनुरोध करें।\n3. BBG डिलीवरी ऐप में पिकअप व डिलीवरी पूरी करें।',
    'Assignment, pickup verification, tracking and delivery synchronize correctly.',
    'असाइनमेंट, पिकअप सत्यापन, ट्रैकिंग और डिलीवरी सही सिंक होते हैं।',
    'Critical'
  ),
  makeE2E(
    'E2E-006',
    'Place a takeaway order',
    'टेकअवे ऑर्डर पूरा करना',
    '1. Place a Takeaway order in Customer App.\n2. Complete pickup in Partner App without rider assignment.',
    '1. ग्राहक ऐप में Takeaway ऑर्डर करें।\n2. बिना राइडर असाइन किए पार्टनर ऐप से पिकअप पूरा करें।',
    'Restaurant receives the order and customer pickup completes successfully without rider assignment.',
    'रेस्टोरेंट को ऑर्डर मिलता है और बिना राइडर के ग्राहक पिकअप पूरा होता है।',
    'High'
  ),
  makeE2E(
    'E2E-007',
    'Book the last available dine-in seats simultaneously using two customer accounts',
    'दो ग्राहक अकाउंट से एक साथ आखिरी डाइन-इन सीट बुक करना',
    '1. Attempt simultaneous reservations from two customer accounts for the last available seats.',
    '1. आखिरी बची सीटों के लिए दो ग्राहक अकाउंट से एक साथ बुकिंग करने का प्रयास करें।',
    'Restaurant seating capacity is never exceeded.',
    'रेस्टोरेंट की सीटिंग क्षमता कभी पार नहीं होती।',
    'Critical'
  ),
  makeE2E(
    'E2E-008',
    'Disable dine-in after entering invalid seating capacity',
    'गलत सीटिंग क्षमता के बाद डाइन-इन बंद करना',
    '1. Enter invalid seating capacity, disable dine-in, and save.\n2. Check across web and apps.',
    '1. गलत सीटिंग क्षमता डालकर डाइन-इन बंद करें और सेव करें।\n2. वेब और ऐप पर जाँचें।',
    'Settings save and new reservations become unavailable across platforms.',
    'सेटिंग्स सेव होती हैं और सभी प्लेटफ़ॉर्म पर नई बुकिंग बंद हो जाती हैं।',
    'High'
  ),
  makeE2E(
    'E2E-009',
    'Cancel or refund an eligible food order',
    'योग्य फ़ूड ऑर्डर रद्द या रिफंड करना',
    '1. Cancel or refund an eligible food order.\n2. Check customer, restaurant, delivery, and payment records.',
    '1. योग्य फ़ूड ऑर्डर रद्द या रिफंड करें।\n2. ग्राहक, रेस्टोरेंट, डिलीवरी और भुगतान रिकॉर्ड जाँचें।',
    'Customer, restaurant, delivery and payment records remain consistent.',
    'ग्राहक, रेस्टोरेंट, डिलीवरी और भुगतान रिकॉर्ड हर जगह सुसंगत रहते हैं।',
    'Critical'
  ),
  makeE2E(
    'E2E-010',
    'Receive order or booking notifications while apps are foregrounded, backgrounded and screen-locked',
    'फ़ोरग्राउंड, बैकग्राउंड और लॉक स्क्रीन में अलर्ट जाँच',
    '1. Test order/booking notifications with apps open, in background, and with screen locked.\n2. Tap notification.',
    '1. ऐप खुले, बैकग्राउंड और स्क्रीन लॉक होने पर ऑर्डर/बुकिंग अलर्ट जाँचें।\n2. नोटिफ़िकेशन पर टैप करें।',
    'Supported notifications play correctly and open the relevant record when tapped.',
    'समर्थित नोटिफ़िकेशन सही बजते हैं और टैप करने पर संबंधित रिकॉर्ड खोलते हैं।',
    'Critical'
  ),
];

