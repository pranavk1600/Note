import type { Participant } from '../types';

export const mockParticipants: Participant[] = [
  // Pending Registrations
  {
    id: 'REG-2026-301',
    ownerName: 'दत्तात्रय बळीराम पाटील',
    village: 'वाडा',
    bullName: 'बकासूर + सोन्या',
    mobile: '+९१ ९४२०५ XXXXX',
    entryFee: '₹ ५००',
    screenshotUrl: 'gpay-simulated',
    status: 'Pending'
  },
  {
    id: 'REG-2026-302',
    ownerName: 'संभाजीराव कदम',
    village: 'लांडगेवाडी',
    bullName: 'सुंदर + राजा',
    mobile: '+९१ ९८६५० XXXXX',
    entryFee: '₹ ५००',
    screenshotUrl: 'phonepe-simulated',
    status: 'Pending'
  },
  {
    id: 'REG-2026-303',
    ownerName: 'रामकृष्ण बबनराव कुटे',
    village: 'ओझर',
    bullName: 'गजराज + बादल',
    mobile: '+९१ ९१२२० XXXXX',
    entryFee: '₹ ५००',
    screenshotUrl: 'gpay-simulated',
    status: 'Pending'
  },
  {
    id: 'REG-2026-304',
    ownerName: 'भास्कर जगन्नाथ कदम',
    village: 'पळसदेव',
    bullName: 'लाल्या + सर्ज्या',
    mobile: '+९१ ८८०४० XXXXX',
    entryFee: '₹ ५००',
    screenshotUrl: 'phonepe-simulated',
    status: 'Pending'
  },

  // Approved Registrations
  {
    id: 'REG-2026-101',
    ownerName: 'बाळासाहेब मारुती थोरात',
    village: 'धांदरफळ',
    bullName: 'सर्जा + ढवळ्या',
    mobile: '+९१ ९८६०० XXXXX',
    entryFee: '₹ ५००',
    screenshotUrl: 'gpay-simulated',
    status: 'Approved',
    approvalDate: '२२ जुलै २०२६'
  },
  {
    id: 'REG-2026-102',
    ownerName: 'दीपक निवृत्ती कराड',
    village: 'कारंडवाडी',
    bullName: 'हिरा + सोन्या',
    mobile: '+९१ ९१५४० XXXXX',
    entryFee: '₹ ५००',
    screenshotUrl: 'phonepe-simulated',
    status: 'Approved',
    approvalDate: '२२ जुलै २०२६'
  },
  {
    id: 'REG-2026-103',
    ownerName: 'विजय धोंडीबा जाधव',
    village: 'पाटण',
    bullName: 'बादल + राजा',
    mobile: '+९१ ९४२२० XXXXX',
    entryFee: '₹ ५००',
    screenshotUrl: 'gpay-simulated',
    status: 'Approved',
    approvalDate: '२१ जुलै २०२६'
  }
];
