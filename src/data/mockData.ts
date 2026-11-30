import { Property, NeighborhoodPin, ServiceSlide, Agent, Testimonial, FAQItem } from '../types/realestate';

export const PROPERTIES_DATA: Property[] = [
  {
    id: 'prop-1',
    slug: 'the-agave-bungalow',
    title: 'The Agave Bungalow',
    status: 'For Sale',
    type: 'House',
    neighborhood: 'Barton Creek',
    price: 865000,
    beds: 3,
    baths: 2,
    sqft: 1980,
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5bd_6adf9e7092a9a15389a63a2c_real%2520esate%2520(7).webp',
    gallery: [
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5bd_6adf9e7092a9a15389a63a2c_real%2520esate%2520(7).webp',
      'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6addbf8dc22283cf811433dd_ChatGPT%20Image%20Oct%2025%2C%202026%2C%2001_24_13%20AM-3.webp'
    ],
    description: 'A sanctuary in Barton Creek featuring warm organic materials, expansive floor-to-ceiling glass, and seamless indoor-outdoor living overlooking lush native trees.',
    featured: true
  },
  {
    id: 'prop-2',
    slug: 'garden-row-townhouse',
    title: 'Garden Row Townhouse',
    status: 'For Rent',
    type: 'Townhouse',
    neighborhood: 'Downtown Austin',
    price: 4800,
    beds: 3,
    baths: 3,
    sqft: 1820,
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a887_6adf1914ac69801d3f532d3f_home%2520(3).webp',
    gallery: [
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a887_6adf1914ac69801d3f532d3f_home%2520(3).webp',
      'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6adfa1039340cfdbf8583695_Modern_residential_tower_exterior_20261027004556.webp'
    ],
    description: 'Sophisticated modern townhouse footsteps from Lady Bird Lake and the vibrant downtown culinary scene. Includes private rooftop terrace and smart home integration.',
    featured: true
  },
  {
    id: 'prop-3',
    slug: 'pinecrest-lake-house',
    title: 'Pinecrest Lake House',
    status: 'For Sale',
    type: 'House',
    neighborhood: 'Lakeway',
    price: 1420000,
    beds: 4,
    baths: 3,
    sqft: 2950,
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf19551b55211d7304404a_6addbf8dfb0d0bf2d2183ca1_ChatGPT%2520Image%2520Oct%252025%252C%25202026%252C%252001_27_45%2520AM-5.webp',
    gallery: [
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf19551b55211d7304404a_6addbf8dfb0d0bf2d2183ca1_ChatGPT%2520Image%2520Oct%252025%252C%25202026%252C%252001_27_45%2520AM-5.webp'
    ],
    description: 'Panoramic Lake Travis views from every level. Custom infinity-edge pool, private boat dock access, and Scandinavian modern architectural finishes.',
    featured: true
  },
  {
    id: 'prop-4',
    slug: 'willow-bend-farmhouse',
    title: 'Willow Bend Farmhouse',
    status: 'For Sale',
    type: 'Farmhouse',
    neighborhood: 'Lakeway',
    price: 1890000,
    beds: 4,
    baths: 4,
    sqft: 3400,
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf19541b55211d73043ffa_6addbf8d57ea53ae58f1d3f2_ChatGPT%2520Image%2520Oct%252025%252C%25202026%252C%252001_27_40%2520AM-1.webp',
    gallery: [
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf19541b55211d73043ffa_6addbf8d57ea53ae58f1d3f2_ChatGPT%2520Image%2520Oct%252025%252C%25202026%252C%252001_27_40%2520AM-1.webp'
    ],
    description: 'Modern farmhouse estate with 1.8 acres of private grounds, detached guest casita, open-concept chef kitchen, and outdoor entertaining pavilion.',
    featured: true
  }
];

export const NEIGHBORHOOD_PINS: NeighborhoodPin[] = [
  {
    id: 'westlake-hills',
    code: '01 / 05',
    name: 'Westlake Hills',
    region: 'Northwest Austin',
    homesCount: 18,
    villasCount: 6,
    summary: 'Hillside homes, top-rated Eanes ISD schools and ten minutes to downtown.',
    image: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6addbf8d3cf0a8870268898f_ChatGPT%20Image%20Oct%2025%2C%202026%2C%2001_27_42%20AM-2.webp',
    xPercent: 28,
    yPercent: 62
  },
  {
    id: 'barton-creek',
    code: '02 / 05',
    name: 'Barton Creek',
    region: 'Southwest Austin',
    homesCount: 24,
    villasCount: 9,
    summary: 'Greenbelt trails, championship golf courses and secluded estate acreage.',
    image: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6addbf8dc22283cf811433dd_ChatGPT%20Image%20Oct%2025%2C%202026%2C%2001_24_13%20AM-3.webp',
    xPercent: 36,
    yPercent: 78
  },
  {
    id: 'downtown-austin',
    code: '03 / 05',
    name: 'Downtown Austin',
    region: 'Central Austin',
    homesCount: 41,
    villasCount: 4,
    summary: 'Lofts and high-rise condos by Lady Bird Lake, walkable to dining and nightlife.',
    image: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6adfa1039340cfdbf8583695_Modern_residential_tower_exterior_20261027004556.webp',
    xPercent: 49,
    yPercent: 66
  },
  {
    id: 'round-rock',
    code: '04 / 05',
    name: 'Round Rock',
    region: 'North Austin',
    homesCount: 36,
    villasCount: 7,
    summary: 'Family-friendly homes, expansive parks and rapid commute to tech corridors.',
    image: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6addbf8d57ea53ae58f1d3f2_ChatGPT%20Image%20Oct%2025%2C%202026%2C%2001_27_40%20AM-1.webp',
    xPercent: 54,
    yPercent: 26
  },
  {
    id: 'lakeway',
    code: '05 / 05',
    name: 'Lakeway',
    region: 'Lake Travis',
    homesCount: 15,
    villasCount: 11,
    summary: 'Lake Travis views, private marinas, resort amenities and modern farmhouses.',
    image: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6addbf8dfb0d0bf2d2183ca1_ChatGPT%20Image%20Oct%2025%2C%202026%2C%2001_27_45%20AM-5.webp',
    xPercent: 12,
    yPercent: 54
  }
];

export const SERVICES_SLIDES: ServiceSlide[] = [
  {
    id: 'service-1',
    stepNumber: '01 / 04',
    badge: 'PROPERTY MANAGEMENT',
    title: 'Rental Property Care',
    description: 'We lease on the 1st and handle every maintenance request, tenant inquiry, and financial statement with total transparency.',
    image: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6addbf8d3cf0a8870268898f_ChatGPT%20Image%20Oct%2025%2C%202026%2C%2001_27_42%20AM-2.webp',
    checklist: [
      'Online rent collection & direct deposit',
      'Detailed monthly owner financial statements',
      'Thorough tenant screening & background checks',
      'Routine seasonal preventative inspections'
    ],
    metrics: [
      { value: '99.2%', label: 'On-time rent collection' },
      { value: '8%', label: 'Standard flat management fee' }
    ],
    ctaText: 'SEE LEASING PLANS',
    ctaLink: '#contact'
  },
  {
    id: 'service-2',
    stepNumber: '02 / 04',
    badge: 'MAINTENANCE',
    title: 'Maintenance & Repairs',
    description: 'A 24/7 dedicated emergency line, vetted local licensed contractors, and regular property checkups with photo reports for every ticket.',
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf19541b55211d73043ffa_6addbf8d57ea53ae58f1d3f2_ChatGPT%2520Image%2520Oct%252025%252C%25202026%252C%252001_27_40%2520AM-1.webp',
    checklist: [
      '24/7 emergency dispatch response',
      'Scheduled preventive mechanical inspections',
      'Vetted trusted local contractor network',
      'Instant digital photo and receipt reports'
    ],
    metrics: [
      { value: '< 2h', label: 'Emergency response time' },
      { value: '0%', label: 'Markup on contractor repairs' }
    ],
    ctaText: 'SEE MAINTENANCE PLANS',
    ctaLink: '#contact'
  },
  {
    id: 'service-3',
    stepNumber: '03 / 04',
    badge: 'HOA',
    title: 'HOA Community Management',
    description: 'Budgets, vendor bidding, board meetings, and compliance—all kept organized with a modern self-service portal for every homeowner.',
    image: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6adfa1039340cfdbf8583695_Modern_residential_tower_exterior_20261027004556.webp',
    checklist: [
      'Annual reserve studies & budget planning',
      'Board meeting preparation & compliance',
      'Amenity & common area grounds care',
      'Homeowner digital portal & dues payment'
    ],
    metrics: [
      { value: '18', label: 'Active HOA associations' },
      { value: '2,400+', label: 'Residents served' }
    ],
    ctaText: 'REQUEST HOA PROPOSAL',
    ctaLink: '#contact'
  },
  {
    id: 'service-4',
    stepNumber: '04 / 04',
    badge: 'ADVISORY',
    title: 'Investment & Acquisitions',
    description: 'Off-market deal sourcing, yield analytics, 1031 exchange support, and portfolio strategy for discerning real estate investors.',
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5bd_6adf9e7092a9a15389a63a2c_real%2520esate%2520(7).webp',
    checklist: [
      'Exclusive off-market inventory access',
      'Cap rate, IRR & cash-flow projections',
      'Tax-deferred 1031 exchange guidance',
      'Quarterly asset performance reviews'
    ],
    metrics: [
      { value: '$140M+', label: 'Volume advised' },
      { value: '14.2%', label: 'Average investor IRR' }
    ],
    ctaText: 'SCHEDULE CONSULTATION',
    ctaLink: '#contact'
  }
];

export const AGENTS_DATA: Agent[] = [
  {
    id: 'agent-1',
    name: 'James Carter',
    role: 'Principal Partner & Broker',
    territory: 'Westlake Hills & Barton Creek',
    phone: '(512) 555-0148',
    email: 'james@villanest.com',
    image: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6ade5b8d5a9373586d2e7bae_Sunlit%20Executive%20Portrait%20by%20the%20Harbor%20(2).webp'
  },
  {
    id: 'agent-2',
    name: 'Grace Miller',
    role: 'Senior Luxury Specialist',
    territory: 'Downtown & Lady Bird Lake',
    phone: '(512) 555-0192',
    email: 'grace@villanest.com',
    image: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6ade5fc1692efb93f8d7dd8e_team%20(8).webp'
  },
  {
    id: 'agent-3',
    name: 'Marcus Vance',
    role: 'Lakefront & Waterfront Advisor',
    territory: 'Lakeway & Lake Travis',
    phone: '(512) 555-0211',
    email: 'marcus@villanest.com',
    image: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6ade5fc1942cc529ab9f2bec_team%20(11).webp'
  },
  {
    id: 'agent-4',
    name: 'Elena Rostova',
    role: 'Managing Partner, HOA & Care',
    territory: 'Round Rock & North Tech Corridor',
    phone: '(512) 555-0284',
    email: 'elena@villanest.com',
    image: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6ade5fc1c1666713b8ccf3ee_team%20(12).webp'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    rating: 5,
    quote: 'Staging, photos and pricing were spot on. We had four offers the first weekend and closed well above our asking price in 21 days.',
    author: 'Grace Kim',
    role: 'Seller',
    location: 'Downtown Austin',
    avatar: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6ade5fc1692efb93f8d7dd8e_team%20(8).webp'
  },
  {
    id: 'test-2',
    rating: 5,
    quote: 'Our HOA finally runs on time. Dues, vendor bids, and meeting notes live in one clean portal, and residents actually read the updates.',
    author: 'Marcus Reed',
    role: 'HOA Board President',
    location: 'Barton Creek',
    avatar: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6ade5b8d5a9373586d2e7bae_Sunlit%20Executive%20Portrait%20by%20the%20Harbor%20(2).webp'
  },
  {
    id: 'test-3',
    rating: 5,
    quote: 'We lost two bidding wars before VillaNest. Marcus found us an off-market hillside home, priced the offer right, and closed in 28 days.',
    author: 'Sofia Marino',
    role: 'First-time Buyer',
    location: 'Round Rock',
    avatar: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6ade5fc1c1666713b8ccf3ee_team%20(12).webp'
  },
  {
    id: 'test-4',
    rating: 5,
    quote: 'From listing our lake house to handling our monthly rent roll, VillaNest does what typical brokerages only promise.',
    author: 'James Porter',
    role: 'Investor (2 homes)',
    location: 'Lakeway',
    avatar: 'https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6ade5fc1942cc529ab9f2bec_team%20(11).webp'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do your published flat fees work?',
    answer: 'Unlike traditional agencies that charge variable 5-6% commissions with hidden administrative charges, we publish flat transparent tiers upfront. Sellers pay one simple published flat fee, buyers pay zero, and there are never surprise fees at closing.'
  },
  {
    id: 'faq-2',
    question: 'Are all listed properties physically verified?',
    answer: 'Yes, every single home on VillaNest is personally visited, photographed, measured, and verified by our licensed agents before it goes live. We do not permit placeholder or phantom listings.'
  },
  {
    id: 'faq-3',
    question: 'How does your 24/7 property maintenance work?',
    answer: 'Owners and tenants receive emergency dispatch access around the clock. We dispatch trusted, pre-negotiated local trade contractors without adding markups, and provide photo documentation for every completed job.'
  },
  {
    id: 'faq-4',
    question: 'Can I view off-market properties before they hit portals?',
    answer: 'Yes. Our private client registry grants exclusive early access to off-market estates and pocket listings 7 to 14 days before public syndication.'
  }
];

export const SITE_METRICS = {
  homesSold: 238,
  agentsCount: 12,
  replyTime: '< 24h',
  satisfactionRate: '98%',
  totalVolume: '$240M+'
};
