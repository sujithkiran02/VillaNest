export interface PropertyDetail {
  id: string;
  slug: string;
  title: string;
  price: string;
  priceNumeric: number;
  priceSuffix?: string;
  type: 'Villa' | 'Townhouse' | 'Farmhouse' | 'House' | 'Apartment';
  status: 'For Sale' | 'For Rent';
  neighborhood: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lotSize: string;
  yearBuilt: number;
  garage: string;
  hoaDues: string;
  propertyTax: string;
  schoolDistrict: string;
  listingId: string;
  image: string;
  gallery: string[];
  agent: {
    name: string;
    role: string;
    image: string;
    phone: string;
    email: string;
  };
  description: string[];
  highlights: {
    num: string;
    title: string;
    desc: string;
  }[];
  featured?: boolean;
}

export const PROPERTIES_DATA: PropertyDetail[] = [
  {
    id: 'westlake-terrace-villa',
    slug: 'westlake-terrace-villa',
    title: 'Westlake Terrace Villa',
    price: '$9,500',
    priceNumeric: 9500,
    priceSuffix: '/ month',
    type: 'Villa',
    status: 'For Rent',
    neighborhood: 'Westlake Hills',
    address: '2207 Terrace Mountain Dr, Austin, TX 78746',
    bedrooms: 5,
    bathrooms: 5,
    sqft: 4800,
    lotSize: '0.48 ac',
    yearBuilt: 2016,
    garage: '2-car',
    hoaDues: 'Included',
    propertyTax: 'Paid by owner',
    schoolDistrict: 'Eanes ISD',
    listingId: 'VN-2311',
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5b7_6adf9e712674b68d6af1d15e_real%2520esate%2520(11).webp',
    gallery: [
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5b7_6adf9e712674b68d6af1d15e_real%2520esate%2520(11).webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a89d_6adf193046708d57beeebcfa_home%2520(10).webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a893_6adf191fe35eaee7e8ee6980_home%2520(11).webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a896_6adf19143747e6f5c34eb03a_home%2520(4).webp'
    ],
    agent: {
      name: 'Elena Brooks',
      role: 'Relocation Specialist',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525b24e6c2e38ffac7f9_6adf50f2a4bc9fc32c95422f_agent%2520(1).webp',
      phone: '(512) 555-0148',
      email: 'elena@villanest.com'
    },
    description: [
      'A furnished five-bedroom villa for families relocating to Austin, with a resort-style pool, a media room and a guest casita. It suits a 6 to 12 month stay while you find your forever home.',
      'The ground floor flows from a double-height living room into a chef’s kitchen and a covered loggia, so the pool is always in view. Four bedrooms sit upstairs, each with its own bath, and the casita has a kitchenette for visiting family.',
      'Everything is ready on day one: linens, cookware, fast fibre internet and weekly pool and garden service. VillaNest handles repairs, so you only call one number.'
    ],
    highlights: [
      {
        num: '01',
        title: 'High ceilings & light',
        desc: 'Double-height glass walls fill the main living room with morning light and open onto the terrace.'
      },
      {
        num: '02',
        title: 'Resort-style pool',
        desc: 'Heated infinity-edge pool with an integrated sun shelf, hot tub and evening fire pit feature.'
      },
      {
        num: '03',
        title: 'Private guest casita',
        desc: 'A separate casita with its own bath and kitchenette for visiting family or a nanny.'
      },
      {
        num: '04',
        title: 'Flexible lease',
        desc: 'Choose a 6, 9 or 12 month term, with pool and garden service included in the rent.'
      }
    ],
    featured: true
  },
  {
    id: 'brushy-creek-townhome',
    slug: 'brushy-creek-townhome',
    title: 'Brushy Creek Townhome',
    price: '$2,850',
    priceNumeric: 2850,
    priceSuffix: '/ month',
    type: 'Townhouse',
    status: 'For Rent',
    neighborhood: 'Round Rock',
    address: '1410 Brushy Creek Rd, Round Rock, TX 78681',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1640,
    lotSize: '0.15 ac',
    yearBuilt: 2021,
    garage: '1-car',
    hoaDues: 'Included',
    propertyTax: 'Paid by owner',
    schoolDistrict: 'Round Rock ISD',
    listingId: 'VN-2312',
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a88a_6adf1935b5412f81d356f4da_home%2520(6).webp',
    gallery: [
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a88a_6adf1935b5412f81d356f4da_home%2520(6).webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a887_6adf1914ac69801d3f532d3f_home%2520(3).webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a89d_6adf193046708d57beeebcfa_home%2520(10).webp'
    ],
    agent: {
      name: 'Priya Shah',
      role: 'Investment & Leasing Lead',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525d57c3045702d0a50e_6adf50e2222165de3d2d22c7_agent%2520(7).webp',
      phone: '(512) 555-0182',
      email: 'priya@villanest.com'
    },
    description: [
      'A sleek modern townhome tucked into the peaceful Brushy Creek greenbelt corridor. Boasting an open-concept layout, quartz countertops, and designer lighting throughout.',
      'Walk to top-tier schools, local cafes, and jogging trails. Features private patio dining, smart home thermostats, and EV-ready charging in the attached garage.'
    ],
    highlights: [
      {
        num: '01',
        title: 'Energy Star Certified',
        desc: 'Low utility footprint with solar-assisted water heating and multi-zone climate control.'
      },
      {
        num: '02',
        title: 'Greenbelt Access',
        desc: 'Direct backyard pathway connecting to 10+ miles of tranquil Round Rock park trails.'
      },
      {
        num: '03',
        title: 'Chef Kitchen',
        desc: 'Gas range with stainless steel appliances and an oversized waterfall preparation island.'
      },
      {
        num: '04',
        title: 'Zero Maintenance',
        desc: 'Full exterior landscaping and quarterly air filter maintenance covered by management.'
      }
    ]
  },
  {
    id: 'willow-bend-farmhouse',
    slug: 'willow-bend-farmhouse',
    title: 'Willow Bend Farmhouse',
    price: '$1,095,000',
    priceNumeric: 1095000,
    type: 'Farmhouse',
    status: 'For Sale',
    neighborhood: 'Lakeway',
    address: '402 Willow Bend Way, Lakeway, TX 78734',
    bedrooms: 4,
    bathrooms: 4,
    sqft: 3400,
    lotSize: '0.75 ac',
    yearBuilt: 2022,
    garage: '3-car',
    hoaDues: '$120 / month',
    propertyTax: '1.92%',
    schoolDistrict: 'Lake Travis ISD',
    listingId: 'VN-2313',
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf19541b55211d73043ffa_6addbf8d57ea53ae58f1d3f2_ChatGPT%2520Image%2520Oct%252025%252C%25202026%252C%252001_27_40%2520AM-1.webp',
    gallery: [
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf19541b55211d73043ffa_6addbf8d57ea53ae58f1d3f2_ChatGPT%2520Image%2520Oct%252025%252C%25202026%252C%252001_27_40%2520AM-1.webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf19551b55211d7304404a_6addbf8dfb0d0bf2d2183ca1_ChatGPT%2520Image%2520Oct%252025%252C%25202026%252C%252001_27_45%2520AM-5.webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a887_6adf1914ac69801d3f532d3f_home%2520(3).webp'
    ],
    agent: {
      name: 'Grace Miller',
      role: 'Principal Partner',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525e57c3045702d0a529_6adf50e2260e7ba59bf2f6be_agent%2520(8).webp',
      phone: '(512) 555-0199',
      email: 'grace@villanest.com'
    },
    description: [
      'An authentic modern farmhouse set on a sprawling three-quarter-acre lot in Lakeway. Crafted with Austin limestone, warm cedar accents, and soaring cathedral ceilings with exposed timber trusses.',
      'Designed for family gatherings and weekend barbecues, the screened outdoor pavilion looks out to private oak groves and room for a pool or equestrian barn.'
    ],
    highlights: [
      {
        num: '01',
        title: 'Texas Hill Country View',
        desc: 'Unobstructed western sunset views across protected greenbelt canyonlands.'
      },
      {
        num: '02',
        title: 'Oversized 3-Car Garage',
        desc: 'Ample workshop space, high-lift doors for boat storage, and dedicated storage loft.'
      },
      {
        num: '03',
        title: 'Lake Travis ISD',
        desc: 'Zoned for exemplary Lake Travis elementary, middle, and high schools.'
      },
      {
        num: '04',
        title: 'Organic Garden Beds',
        desc: 'Drip-irrigated raised cedar planter boxes and established fruit orchard.'
      }
    ]
  },
  {
    id: 'pinecrest-lake-house',
    slug: 'pinecrest-lake-house',
    title: 'Pinecrest Lake House',
    price: '$1,120,000',
    priceNumeric: 1120000,
    type: 'House',
    status: 'For Sale',
    neighborhood: 'Lakeway',
    address: '8801 Pinecrest Cove, Lakeway, TX 78734',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2950,
    lotSize: '0.42 ac',
    yearBuilt: 2020,
    garage: '2-car',
    hoaDues: '$85 / month',
    propertyTax: '1.88%',
    schoolDistrict: 'Lake Travis ISD',
    listingId: 'VN-2314',
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf19551b55211d7304404a_6addbf8dfb0d0bf2d2183ca1_ChatGPT%2520Image%2520Oct%252025%252C%25202026%252C%252001_27_45%2520AM-5.webp',
    gallery: [
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf19551b55211d7304404a_6addbf8dfb0d0bf2d2183ca1_ChatGPT%2520Image%2520Oct%252025%252C%25202026%252C%252001_27_45%2520AM-5.webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5bd_6adf9e7092a9a15389a63a2c_real%2520esate%2520(7).webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5b7_6adf9e712674b68d6af1d15e_real%2520esate%2520(11).webp'
    ],
    agent: {
      name: 'Grace Miller',
      role: 'Principal Partner',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525e57c3045702d0a529_6adf50e2260e7ba59bf2f6be_agent%2520(8).webp',
      phone: '(512) 555-0199',
      email: 'grace@villanest.com'
    },
    description: [
      'Just minutes from the Lakeway marina, Pinecrest Lake House pairs mid-century warmth with contemporary lakeside luxury. Large wraparound decks take full advantage of gentle lake breezes.',
      'A walk-out basement playroom and custom bunk room make this the ultimate vacation or permanent residence for active outdoor lifestyles.'
    ],
    highlights: [
      {
        num: '01',
        title: 'Marina Proximity',
        desc: '3-minute golf cart ride to community boat ramp and deep-water docks.'
      },
      {
        num: '02',
        title: 'Indoor-Outdoor Living',
        desc: '16-foot sliding glass pocket doors uniting the living room with the lake deck.'
      },
      {
        num: '03',
        title: 'Spa-Like Master Bath',
        desc: 'Freestanding soaking tub overlooking private courtyard garden.'
      },
      {
        num: '04',
        title: 'Lock & Leave Security',
        desc: 'Smart digital locks, ring camera system, and integrated water shutoff sensor.'
      }
    ]
  },
  {
    id: 'garden-row-townhouse',
    slug: 'garden-row-townhouse',
    title: 'Garden Row Townhouse',
    price: '$3,900',
    priceNumeric: 3900,
    priceSuffix: '/ month',
    type: 'Townhouse',
    status: 'For Rent',
    neighborhood: 'Downtown Austin',
    address: '710 W 9th St, Austin, TX 78701',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 1820,
    lotSize: '0.12 ac',
    yearBuilt: 2019,
    garage: '2-car',
    hoaDues: 'Included',
    propertyTax: 'Paid by owner',
    schoolDistrict: 'Austin ISD',
    listingId: 'VN-2315',
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a887_6adf1914ac69801d3f532d3f_home%2520(3).webp',
    gallery: [
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a887_6adf1914ac69801d3f532d3f_home%2520(3).webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5bd_6adf9e7092a9a15389a63a2c_real%2520esate%2520(7).webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5b7_6adf9e712674b68d6af1d15e_real%2520esate%2520(11).webp'
    ],
    agent: {
      name: 'Priya Shah',
      role: 'Investment & Leasing Lead',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525d57c3045702d0a50e_6adf50e2222165de3d2d22c7_agent%2520(7).webp',
      phone: '(512) 555-0182',
      email: 'priya@villanest.com'
    },
    description: [
      'Urban living at its finest in downtown Austin. This multi-level brownstone-inspired townhouse features a private rooftop patio overlooking the skyline and Lady Bird Lake.',
      'Steps from Whole Foods flagship, West 6th dining, and the Shoal Creek hike-and-bike trail. Includes two secured parking spots.'
    ],
    highlights: [
      {
        num: '01',
        title: 'Skyline Rooftop Lounge',
        desc: 'Private 360-degree rooftop deck with outdoor kitchen and natural gas fire table.'
      },
      {
        num: '02',
        title: 'Walk Score 96',
        desc: 'Walker’s paradise close to Austin tech offices, top restaurants, and arts venues.'
      },
      {
        num: '03',
        title: 'Private Home Office',
        desc: 'Dedicated ground-floor study with sound dampening and high-speed fiber port.'
      },
      {
        num: '04',
        title: 'Pet Friendly',
        desc: 'Enclosed turfed dog run and automated pet door with smart microchip sensor.'
      }
    ]
  },
  {
    id: 'the-agave-bungalow',
    slug: 'the-agave-bungalow',
    title: 'The Agave Bungalow',
    price: '$865,000',
    priceNumeric: 865000,
    type: 'House',
    status: 'For Sale',
    neighborhood: 'Barton Creek',
    address: '3204 Agave Ridge Rd, Austin, TX 78735',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1980,
    lotSize: '0.28 ac',
    yearBuilt: 2018,
    garage: '2-car',
    hoaDues: '$60 / month',
    propertyTax: '1.95%',
    schoolDistrict: 'Austin ISD',
    listingId: 'VN-2316',
    image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5bd_6adf9e7092a9a15389a63a2c_real%2520esate%2520(7).webp',
    gallery: [
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5bd_6adf9e7092a9a15389a63a2c_real%2520esate%2520(7).webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6ae0669733c892c13d6ac5b7_6adf9e712674b68d6af1d15e_real%2520esate%2520(11).webp',
      'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf25c1da3fa4566157a88a_6adf1935b5412f81d356f4da_home%2520(6).webp'
    ],
    agent: {
      name: 'Grace Miller',
      role: 'Principal Partner',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525e57c3045702d0a529_6adf50e2260e7ba59bf2f6be_agent%2520(8).webp',
      phone: '(512) 555-0199',
      email: 'grace@villanest.com'
    },
    description: [
      'A stunning desert-modern bungalow featuring zero-scape architectural native plantings, polished concrete floors, and custom walnut cabinetry throughout.',
      'Sited peacefully on a secluded Barton Creek cul-de-sac with quick access to the Barton Creek greenbelt swimming holes and golf resort.'
    ],
    highlights: [
      {
        num: '01',
        title: 'Native Xeriscape',
        desc: 'Water-efficient native Austin flora with programmable drip system.'
      },
      {
        num: '02',
        title: 'Polished Concrete',
        desc: 'Cool architectural concrete flooring throughout the open living spaces.'
      },
      {
        num: '03',
        title: 'Outdoor Shower',
        desc: 'Cedar-screened private outdoor rinse shower off the master bedroom.'
      },
      {
        num: '04',
        title: 'Solar Ready',
        desc: 'South-facing metal standing seam roof engineered for photovoltaic solar panels.'
      }
    ]
  },
  {
    id: 'barton-springs-modern',
    slug: 'barton-springs-modern',
    title: 'Barton Springs Modern',
    price: '$2,450,000',
    priceNumeric: 2450000,
    type: 'Villa',
    status: 'For Sale',
    neighborhood: 'Barton Creek',
    address: '4100 Lost Creek Blvd, Austin, TX 78735',
    bedrooms: 4,
    bathrooms: 4.5,
    sqft: 3850,
    lotSize: '0.62 ac',
    yearBuilt: 2023,
    garage: '3-car',
    hoaDues: '$150 / month',
    propertyTax: '1.90%',
    schoolDistrict: 'Eanes ISD',
    listingId: 'VN-2317',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Elena Brooks',
      role: 'Relocation Specialist',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525b24e6c2e38ffac7f9_6adf50f2a4bc9fc32c95422f_agent%2520(1).webp',
      phone: '(512) 555-0148',
      email: 'elena@villanest.com'
    },
    description: [
      'A masterpiece of contemporary architecture tucked high above Barton Creek. Floor-to-ceiling glass pavilions frame sweeping canyon views with a seamless cantilevered infinity pool.',
      'Equipped with Sub-Zero & Wolf appliances, custom Italian millwork, and wine display room for 400 bottles.'
    ],
    highlights: [
      {
        num: '01',
        title: 'Cantilevered Pool',
        desc: 'Edge-of-the-cliff negative edge pool with underwater sound and heating.'
      },
      {
        num: '02',
        title: 'Sommelier Wine Wall',
        desc: 'Climate-controlled glass wine showcase integrated into the formal dining hall.'
      },
      {
        num: '03',
        title: 'Smart Home Automation',
        desc: 'Control4 integrated lighting, motorized solar shades, and architectural audio.'
      },
      {
        num: '04',
        title: 'Guest Casita',
        desc: 'Separate private guest studio with private terrace entry.'
      }
    ]
  },
  {
    id: 'zilker-park-contemporary',
    slug: 'zilker-park-contemporary',
    title: 'Zilker Park Contemporary',
    price: '$1,780,000',
    priceNumeric: 1780000,
    type: 'House',
    status: 'For Sale',
    neighborhood: 'Zilker',
    address: '1802 Kinney Ave, Austin, TX 78704',
    bedrooms: 4,
    bathrooms: 3.5,
    sqft: 3100,
    lotSize: '0.22 ac',
    yearBuilt: 2021,
    garage: '2-car',
    hoaDues: 'None',
    propertyTax: '1.94%',
    schoolDistrict: 'Austin ISD',
    listingId: 'VN-2318',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Priya Shah',
      role: 'Investment & Leasing Lead',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525d57c3045702d0a50e_6adf50e2222165de3d2d22c7_agent%2520(7).webp',
      phone: '(512) 555-0182',
      email: 'priya@villanest.com'
    },
    description: [
      'Located in the heart of South Austin’s beloved 78704 zip code. Walk to Zilker Park, ACL festival, Barton Springs Pool, and iconic South Lamar restaurants in minutes.',
      'Features high ceilings, a plunge pool with limestone patio, and a detached modern studio perfect for home office or creative retreat.'
    ],
    highlights: [
      {
        num: '01',
        title: 'Walk to Barton Springs',
        desc: '6-minute stroll to the historic natural freshwater swimming pool.'
      },
      {
        num: '02',
        title: 'Cocktail Plunge Pool',
        desc: 'Heated saltwater plunge pool with cascading fountain.'
      },
      {
        num: '03',
        title: 'Detached Studio',
        desc: '350 sq ft separate air-conditioned studio with high ceilings.'
      },
      {
        num: '04',
        title: 'No HOA Restrictions',
        desc: 'Freedom of ownership in one of Austin’s highest-appreciating historical zip codes.'
      }
    ]
  },
  {
    id: 'tarrytown-estate',
    slug: 'tarrytown-estate',
    title: 'Tarrytown Estate',
    price: '$3,250,000',
    priceNumeric: 3250000,
    type: 'Villa',
    status: 'For Sale',
    neighborhood: 'Tarrytown',
    address: '2604 Windsor Rd, Austin, TX 78703',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 5200,
    lotSize: '0.55 ac',
    yearBuilt: 2022,
    garage: '3-car',
    hoaDues: 'None',
    propertyTax: '1.89%',
    schoolDistrict: 'Austin ISD',
    listingId: 'VN-2319',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Elena Brooks',
      role: 'Relocation Specialist',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525b24e6c2e38ffac7f9_6adf50f2a4bc9fc32c95422f_agent%2520(1).webp',
      phone: '(512) 555-0148',
      email: 'elena@villanest.com'
    },
    description: [
      'Grand architectural elegance in Austin’s prestigious Tarrytown. Centered around a heritage live oak courtyard, this estate balances timeless limestone masonry with European transitional interiors.',
      'Showcases dual primary suites, an elevator-ready shaft, catering pantry, and manicured English formal gardens.'
    ],
    highlights: [
      {
        num: '01',
        title: 'Heritage Live Oaks',
        desc: 'Centuries-old towering live oaks providing a cool, shaded sanctuary.'
      },
      {
        num: '02',
        title: 'Dual Primary Suites',
        desc: 'Full primary sanctuaries on both the main and upper levels.'
      },
      {
        num: '03',
        title: 'Catering Prep Kitchen',
        desc: 'Secondary prep kitchen with second dishwasher and speed oven for events.'
      },
      {
        num: '04',
        title: 'Austin ISD Exemplary',
        desc: 'Minutes to Casis Elementary and Austin High School.'
      }
    ]
  },
  {
    id: 'rainey-sky-penthouse',
    slug: 'rainey-sky-penthouse',
    title: 'Rainey Sky Penthouse',
    price: '$6,200',
    priceNumeric: 6200,
    priceSuffix: '/ month',
    type: 'Apartment',
    status: 'For Rent',
    neighborhood: 'Downtown Austin',
    address: '70 Rainey St #4202, Austin, TX 78701',
    bedrooms: 2,
    bathrooms: 2.5,
    sqft: 2100,
    lotSize: 'Condo',
    yearBuilt: 2020,
    garage: '2-car assigned',
    hoaDues: 'Included',
    propertyTax: 'Paid by owner',
    schoolDistrict: 'Austin ISD',
    listingId: 'VN-2320',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Priya Shah',
      role: 'Investment & Leasing Lead',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525d57c3045702d0a50e_6adf50e2222165de3d2d22c7_agent%2520(7).webp',
      phone: '(512) 555-0182',
      email: 'priya@villanest.com'
    },
    description: [
      'Perched on the 42nd floor above the Rainey Historic District with panoramic views of Lady Bird Lake and the Texas Capitol dome. Features 12-foot ceilings and wrap-around glass terrace.',
      'Building amenities include 24/7 concierge, infinity edge rooftop pool, dog park, and private resident wellness spa.'
    ],
    highlights: [
      {
        num: '01',
        title: '42nd Floor Panorama',
        desc: 'Unrivaled lake and skyline views with motorized blackout & solar shades.'
      },
      {
        num: '02',
        title: '24/7 Valet & Concierge',
        desc: 'Full-service luxury hospitality with parcel locker and dry-cleaning services.'
      },
      {
        num: '03',
        title: 'Direct Boardwalk Access',
        desc: 'Private resident elevator directly to the hike and bike trail.'
      },
      {
        num: '04',
        title: 'Designer Furnishings',
        desc: 'Optionally available fully furnished with curated Restoration Hardware pieces.'
      }
    ]
  },
  {
    id: 'mount-bonnell-sanctuary',
    slug: 'mount-bonnell-sanctuary',
    title: 'Mount Bonnell Sanctuary',
    price: '$4,100,000',
    priceNumeric: 4100000,
    type: 'Villa',
    status: 'For Sale',
    neighborhood: 'Mount Bonnell',
    address: '3812 Mt Bonnell Rd, Austin, TX 78731',
    bedrooms: 6,
    bathrooms: 7,
    sqft: 6400,
    lotSize: '1.20 ac',
    yearBuilt: 2024,
    garage: '4-car',
    hoaDues: '$220 / month',
    propertyTax: '1.87%',
    schoolDistrict: 'Austin ISD',
    listingId: 'VN-2321',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Grace Miller',
      role: 'Principal Partner',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525e57c3045702d0a529_6adf50e2260e7ba59bf2f6be_agent%2520(8).webp',
      phone: '(512) 555-0199',
      email: 'grace@villanest.com'
    },
    description: [
      'Commanding the highest elevation above Lake Austin, this private gated compound offers total privacy and monumental architectural drama.',
      'Includes private home theater, commercial grade fitness studio, separate 2-bedroom guest lodge, and multi-tier negative edge cliffside pools.'
    ],
    highlights: [
      {
        num: '01',
        title: '360° Lake Austin Views',
        desc: 'Gaze down onto Lake Austin and the hill country from every living zone.'
      },
      {
        num: '02',
        title: 'Gated 1.2 Acre Compound',
        desc: 'Complete privacy with dual security gates and perimeter cameras.'
      },
      {
        num: '03',
        title: 'Private Cinema & Gym',
        desc: '12-seat Dolby Atmos theater and sauna/cold plunge wellness pavilion.'
      },
      {
        num: '04',
        title: 'Detached Guest Lodge',
        desc: 'Two full en-suite bedrooms with full kitchen and separate driveway.'
      }
    ]
  },
  {
    id: 'colorado-river-retreat',
    slug: 'colorado-river-retreat',
    title: 'Colorado Riverfront Retreat',
    price: '$2,890,000',
    priceNumeric: 2890000,
    type: 'House',
    status: 'For Sale',
    neighborhood: 'Lakeway',
    address: '109 Riverfront Way, Lakeway, TX 78734',
    bedrooms: 4,
    bathrooms: 4,
    sqft: 4200,
    lotSize: '0.90 ac',
    yearBuilt: 2022,
    garage: '3-car',
    hoaDues: '$95 / month',
    propertyTax: '1.91%',
    schoolDistrict: 'Lake Travis ISD',
    listingId: 'VN-2322',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Elena Brooks',
      role: 'Relocation Specialist',
      image: 'https://cdn.prod.website-files.com/6adda35f2e77d28f91b4bd73/6adf525b24e6c2e38ffac7f9_6adf50f2a4bc9fc32c95422f_agent%2520(1).webp',
      phone: '(512) 555-0148',
      email: 'elena@villanest.com'
    },
    description: [
      'A true waterfront paradise on the pristine Colorado River arm of Lake Travis. Featuring private deep-water covered boat dock with dual hydraulic boat lifts and jet ski slips.',
      'Sleek modern transitional design with cedar ceilings, double kitchen islands, and floor-to-ceiling glass capturing serene river reflections.'
    ],
    highlights: [
      {
        num: '01',
        title: 'Private Covered Boat Dock',
        desc: 'Hydraulic boat lift, two electric jet ski lifts, and upper party sundeck.'
      },
      {
        num: '02',
        title: 'Deep Water Frontage',
        desc: '150 linear feet of bulkheaded riverfront deep water access year round.'
      },
      {
        num: '03',
        title: 'Outdoor Summer Kitchen',
        desc: 'Stainless marine-grade grill, refrigeration, and bar seating for 8.'
      },
      {
        num: '04',
        title: 'Lake Travis Schools',
        desc: 'Top-tier public and private school choices within 10 minutes.'
      }
    ]
  }
];
