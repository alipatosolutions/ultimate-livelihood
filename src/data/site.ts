export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: 'Ultimate Livelihood',
  tagline: 'Your partner in livelihood & financial freedom',
  email: 'info@ultimatelivelihood.com',
  phone: '0927 524 0522',
  address: 'B9 L21 Red Palm Street, La Joya Paseo de Sta Rosa, Sta. Rosa City, Laguna',
};

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: '5x5 Plan', href: '#plan' },
  { label: 'Products', href: '#products' },
  { label: 'Package', href: '#package' },
  { label: 'Partners', href: '#partners' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Location', href: '#location' },
];

export const products = [
  {
    name: 'Dishwashing Liquid',
    cat: 'Kitchen Care',
    desc: 'Grease-cutting formula that leaves plates, glasses and pans squeaky clean while gentle on hands.',
    image: '/images/products/dishwashing-liquid.jpg',
  },
  {
    name: 'Liquid Detergent',
    cat: 'Laundry Care',
    desc: 'Concentrated liquid that dissolves fast, lifts tough stains and keeps colors bright wash after wash.',
    image: '/images/products/liquid-detergent.jpg',
  },
  {
    name: 'Detergent Powder',
    cat: 'Laundry Care',
    desc: 'High-foaming powder for hand or machine wash — powerful cleaning at an everyday price.',
    image: '/images/products/detergent-powder.jpg',
  },
  {
    name: 'Fabric Conditioner',
    cat: 'Fabric Care',
    desc: 'Softens fibers, reduces wrinkles and gives clothes a fresh, cozy feel.',
    image: '/images/products/fabric-conditioner.jpg',
  },
  {
    name: 'Bleaching Soap',
    cat: 'Whitening',
    desc: 'Restores the brightness of whites and removes stubborn yellowing and stains.',
    image: '/images/products/bleaching-soap.jpg',
  },
  {
    name: 'Fabric Scent',
    cat: 'Fragrance',
    desc: 'Long-lasting fragrance that keeps your laundry smelling fresh for days.',
    image: '/images/products/fabric-scent.jpg',
  },
  {
    name: 'Toilet Bowl Cleaner',
    cat: 'Bathroom Care',
    desc: 'Kills germs, removes rust and mineral stains, and leaves your bathroom sparkling.',
    image: '/images/products/toilet-bowl-cleaner.jpg',
  },
];

export interface PartnerCompany {
  id: number;
  name: string;
}

export const partnerCompanies: PartnerCompany[] = [
  { id: 1, name: 'LiveGood' },
  { id: 2, name: 'ClickNamics' },
  { id: 3, name: 'Lean & Green' },
  { id: 4, name: "Dragon's Project" },
  { id: 5, name: 'Elite Empire' },
  { id: 6, name: 'G-Force Comm.' },
  { id: 7, name: 'NexGenix Elite' },
  { id: 8, name: "First Class Int'l." },
  { id: 9, name: "Ascendra Int'l." },
  { id: 10, name: 'Victory Global' },
  { id: 11, name: 'AI_Connect' },
  { id: 12, name: 'UC Dropshipping' },
  { id: 13, name: 'KayaKo' },
  { id: 14, name: 'Oxy-Golden' },
];

export const faqs = [
  {
    q: 'What is the Ultimate Livelihood 5 x 5 Plan?',
    a: 'It is a matrix plan where you sell our household cleaning products and refer 5 good individuals. Each good referral earns you P700, and completing 5 referrals gives you a Complete Cycle.',
  },
  {
    q: 'How much is the entry fee and what do I get?',
    a: 'The entry fee is P5,000. In exchange, you receive Dishwashing Liquid worth P9,000 (at S.R.P. of P150 per liter) that you can sell for profit.',
  },
  {
    q: 'What do I receive after a Complete Cycle?',
    a: 'A Complete Cycle (5 good referrals) is rewarded with a FREE enrollment in a new partner company, plus $125 and P5,000.',
  },
  {
    q: 'Who are the 14 partner companies?',
    a: 'Our 14 partner companies under Ultimate Livelihood are LiveGood, ClickNamics, Lean & Green, Dragon\'s Project, Elite Empire, G-Force Comm., NexGenix Elite, First Class Int\'l., Ascendra Int\'l., Victory Global, AI_Connect, UC Dropshipping, KayaKo, and Oxy-Golden.',
  },
  {
    q: 'What happens after I complete a cycle?',
    a: 'The process repeats in the next company: sell products and refer 5 individuals again. You can cycle through all 14 partner companies.',
  },
  {
    q: 'What is the difference between S.R.P. and Distributor Price?',
    a: 'Members buy at the Distributor Price of P100 per liter and sell at the Suggested Retail Price of P150 per liter — that is P50 profit for every liter sold.',
  },
];
