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
  commission: number;
  currency: 'USD' | 'PHP';
}

export const partnerCompanies: PartnerCompany[] = [
  { id: 1, name: 'LiveGood', commission: 125, currency: 'USD' },
  { id: 2, name: 'ClickNamics', commission: 5000, currency: 'PHP' },
  { id: 3, name: 'Lean & Green', commission: 4900, currency: 'PHP' },
  { id: 4, name: "Dragon's Project", commission: 19600, currency: 'PHP' },
  { id: 5, name: 'Elite Empire', commission: 23000, currency: 'PHP' },
  { id: 6, name: 'G-Force Comm.', commission: 15450, currency: 'PHP' },
  { id: 7, name: 'NexGenix Elite', commission: 27500, currency: 'PHP' },
  { id: 8, name: "First Class Int'l.", commission: 25500, currency: 'PHP' },
  { id: 9, name: "Ascendra Int'l.", commission: 17500, currency: 'PHP' },
  { id: 10, name: 'Victory Global', commission: 27000, currency: 'PHP' },
  { id: 11, name: 'AI_Connect', commission: 10000, currency: 'PHP' },
  { id: 12, name: 'UC Dropshipping', commission: 12000, currency: 'PHP' },
  { id: 13, name: 'KayaKo', commission: 15000, currency: 'PHP' },
  { id: 14, name: 'Oxy-Golden', commission: 31500, currency: 'PHP' },
];

export const formatCommission = (company: PartnerCompany) =>
  `${company.currency === 'USD' ? '$' : '₱'}${company.commission.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

// Each group receives its commission after one completed selling + referral cycle.
export const rewardCycles = [[1, 2], [14], [3, 4], [13], [5, 6], [12], [7, 8], [11], [10], [9]]
  .map((ids, index) => ({
    number: index + 1,
    companies: ids.map((id) => partnerCompanies.find((company) => company.id === id)!),
  }));

export const unlockSequence = rewardCycles
  .map((cycle) => cycle.companies.map((company) => `#${company.id}`).join(' + '))
  .join(' → ');

export const faqs = [
  {
    q: 'What is the Ultimate Livelihood 5 x 5 Plan?',
    a: 'Under Ultimate Livelihood, the main company, each Complete Cycle requires both product selling and referring 5 good individuals. Each good referral earns P700. Completing both conditions qualifies you for the pre-selected companies’ commission rewards for that cycle.',
  },
  {
    q: 'How much is the entry fee and what do I get?',
    a: 'The entry fee is P5,000. In exchange, you receive Dishwashing Liquid worth P9,000 (at S.R.P. of P150 per liter) that you can sell for profit.',
  },
  {
    q: 'What do I receive after a Complete Cycle?',
    a: 'You receive commission through the pre-selected companies assigned to that cycle. Cycle 1 rewards are $125.00 through LiveGood and ₱5,000.00 through ClickNamics. Those companies unlock when you receive their commission rewards. Later cycles have different companies and amounts.',
  },
  {
    q: 'Do I become a member of the 14 pre-selected companies?',
    a: 'Yes! Once you receive your commission for a company on the plan, you become a Member of that company as well — completely FREE, without paying even a single centavo for membership. Complete all 14 companies and you have 14 MLM companies earning for you simply by selling products and referring 5 individuals to Ultimate Livelihood. Please note that all your business accounts remain on-hold for a year, and you only receive your due commission during that period.',
  },
  {
    q: 'Who are the 14 pre-selected partner companies?',
    a: 'Our 14 pre-selected partner companies under Ultimate Livelihood are LiveGood, ClickNamics, Lean & Green, Dragon\'s Project, Elite Empire, G-Force Comm., NexGenix Elite, First Class Int\'l., Ascendra Int\'l., Victory Global, AI_Connect, UC Dropshipping, KayaKo, and Oxy-Golden.',
  },
  {
    q: 'What happens after I complete a cycle?',
    a: 'Repeat both conditions for each new cycle: sell products and refer 5 good individuals again. The next pre-selected companies unlock when their commission rewards are received. The sequence covers 14 companies across 10 cycles.',
  },
  {
    q: 'In what order do the companies unlock?',
    a: `The company numbers follow this order, with each group representing one cycle: ${unlockSequence}. Cycle 1 is LiveGood and ClickNamics; Cycle 2 is Oxy-Golden. The final two cycles are Victory Global, then Ascendra Int’l.`,
  },
  {
    q: 'When is a company unlocked?',
    a: 'A company is unlocked when you receive its commission reward after completing both product selling and 5 good referrals for the applicable cycle. Referrals alone do not complete the cycle.',
  },
  {
    q: 'What is the difference between S.R.P. and Distributor Price?',
    a: 'Members buy at the Distributor Price of P100 per liter and sell at the Suggested Retail Price of P150 per liter — that is P50 profit for every liter sold.',
  },
];
