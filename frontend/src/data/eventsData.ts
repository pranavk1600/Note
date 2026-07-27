export interface RaceEvent {
  id: string;
  name: string;
  groundName: string;
  village: string;
  taluka: string;
  district: string;
  date: string; // YYYY-MM-DD for date-parsing
  dateFormatted: string; // display in Marathi
  time: string;
  entryFee: string;
  upiId: string; // UPI ID for scanning/transfer
  prizeFirst: string;
  prizeSecond: string;
  prizeThird: string;
  prizeOther: string;
  organizerName: string;
  organizerPhone: string;
  status: 'Approved' | 'Pending' | 'Rejected' | 'Cancelled';
  rules: string[];
}

export const mockRaceEvents: RaceEvent[] = [
  // 1. Active & Approved Event
  {
    id: 'evt-2026-101',
    name: 'भैरवनाथ केसरी भव्य बैलगाडा शर्यत',
    groundName: 'भैरवनाथ क्रीडा घाट',
    village: 'लांडगेवाडी',
    taluka: 'आंबेगाव',
    district: 'पुणे',
    date: '2026-07-28',
    dateFormatted: '२८ जुलै २०२६',
    time: 'सकाळी ८:०० वाजता',
    entryFee: '₹ ५००',
    upiId: 'ramchandra-landge@upi',
    prizeFirst: '₹ १,११,१११ + आकर्षक चषक',
    prizeSecond: '₹ ७७,७७७ + चषक',
    prizeThird: '₹ ५१,१११ + चषक',
    prizeOther: 'चौथा क्रमांक: ₹ ३१,१११, पाचवा क्रमांक: ₹ २१,१११',
    organizerName: 'रामचंद्र सखाराम लांडगे',
    organizerPhone: '९८५४२ XXXXX',
    status: 'Approved',
    rules: [
      'अखिल भारतीय बैलगाडा संघटनेचे नियम बंधनकारक राहतील.',
      'बैलांना इजा करण्यास किंवा चाबूक मारण्यास सक्त बंदी आहे.',
      'बैलांचे डॉक्टर सर्टिफिकेट आवश्यक असेल.'
    ]
  },
  // 2. Active & Approved Event
  {
    id: 'evt-2026-102',
    name: 'काळूबाई चषक महा-संग्राम',
    groundName: 'काळूबाई क्रीडा मैदान घाट',
    village: 'ओझर',
    taluka: 'जुन्नर',
    district: 'पुणे',
    date: '2026-07-31',
    dateFormatted: '३१ जुलै २०२६',
    time: 'सकाळी ७:३० वाजता',
    entryFee: '₹ ५००',
    upiId: 'nivrutti-patil@upi',
    prizeFirst: '₹ १,५१,००० + सुवर्ण चषक',
    prizeSecond: '₹ ९१,००० + आकर्षक चषक',
    prizeThird: '₹ ७१,००० + चषक',
    prizeOther: '४ था व ५ वा क्रमांक: अनुक्रमे ₹ ४१,००० आणि ₹ ३१,०००',
    organizerName: 'निवृत्ती हरिभाऊ पाटील',
    organizerPhone: '९९२३० XXXXX',
    status: 'Approved',
    rules: [
      'फक्त नोंदणीकृत बैलगाड्यांनाच प्रवेश दिला जाईल.',
      'धावपट्टीवर शिस्त राखणे आवश्यक आहे.',
      'कोणत्याही वादप्रसंगी पंचांचा निर्णय अंतिम राहील.'
    ]
  },
  // 3. Expired Event (In the past)
  {
    id: 'evt-2026-091',
    name: 'मावळ केसरी बैलगाडा मैदान',
    groundName: 'तळेगाव क्रीडा घाट',
    village: 'तळेगाव',
    taluka: 'मावळ',
    district: 'पुणे',
    date: '2026-07-10',
    dateFormatted: '१० जुलै २०२६',
    time: 'सकाळी ८:०० वाजता',
    entryFee: '₹ ५००',
    upiId: 'maval-kesari@upi',
    prizeFirst: '₹ १,००,०००',
    prizeSecond: '₹ ७०,०००',
    prizeThird: '₹ ५०,०००',
    prizeOther: 'इतर बक्षिसे उपलब्ध',
    organizerName: 'सुनील शेळके',
    organizerPhone: '८८८८८ XXXXX',
    status: 'Approved',
    rules: ['जुने नियम']
  },
  // 4. Pending Event
  {
    id: 'evt-2026-092',
    name: 'जुन्नर केसरी भव्य शर्यत',
    groundName: 'विघ्नहर घाट',
    village: 'नारायणगाव',
    taluka: 'जुन्नर',
    district: 'पुणे',
    date: '2026-07-29',
    dateFormatted: '२९ जुलै २०२६',
    time: 'सकाळी ८:०० वाजता',
    entryFee: '₹ ५००',
    upiId: 'junnar-org@upi',
    prizeFirst: '₹ १,२१,०००',
    prizeSecond: '₹ ८१,०००',
    prizeThird: '₹ ५१,०००',
    prizeOther: 'इतर बक्षिसे',
    organizerName: 'दिलीप वळसे पाटील',
    organizerPhone: '९४२०० XXXXX',
    status: 'Pending',
    rules: ['नियम व अटी']
  },
  // 5. Cancelled Event
  {
    id: 'evt-2026-093',
    name: 'पारनेर चषक बैलगाडा शर्यत',
    groundName: 'सुपा मैदान',
    village: 'सुपा',
    taluka: 'पारनेर',
    district: 'अहमदनगर',
    date: '2026-07-30',
    dateFormatted: '३० जुलै २०२६',
    time: 'सकाळी ९:०० वाजता',
    entryFee: '₹ ५००',
    upiId: 'parner-org@upi',
    prizeFirst: '₹ ७५,०००',
    prizeSecond: '₹ ५०,०००',
    prizeThird: '₹ २५,०००',
    prizeOther: 'इतर बक्षिसे',
    organizerName: 'विजयराव आवटे',
    organizerPhone: '८८४२० XXXXX',
    status: 'Cancelled',
    rules: ['रद्द करण्यात आलेली शर्यत']
  }
];
