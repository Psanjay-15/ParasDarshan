/**
 * Approved project facts (fact sheet, Dec 2026). This is the only place page copy facts should be edited.
 * Prices are EOI-phase values and must always be shown together with EOI_NOTE.
 * Do not add: rental returns, OC date, maintenance, bank list, clubhouse capacity, sales-office address or
 * timings, callback numbers, other projects, the 2+1 Jodi, or pricing beyond the values below.
 */
export const RERA_NUMBER = 'PM1180002601819'
export const RERA_SITE = 'https://maharera.maharashtra.gov.in'
export const RERA_PROJECT_URL = 'https://maharerait.maharashtra.gov.in/public/project/view/67018'
export const SALES_EMAIL = 'sales.mandorgroup@gmail.com'
export const MAP_EMBED = 'https://www.google.com/maps?q=Daulat+Nagar,+Borivali+East,+Mumbai+400066&z=16&output=embed'

export const keyFacts = [
  ['Location', 'SP Road, Daulat Nagar, Borivali East'],
  ['Station', '~300 m · 5-min walk'],
  ['Tower', 'G+21 · one tower'],
  ['Homes', '109 residences'],
  ['Configurations', '1, 2, 3 BHK · 2+2 Jodi'],
  ['Parking', '138 spots · 5 podium levels'],
  ['RERA possession', '1 March 2031'],
  ['MahaRERA', RERA_NUMBER],
]

/** Ground up, in the same order as the edges in lib/towerBand.js. */
export const levels = [
  { floor: 'G + 1st', title: 'Commercial', text: 'Shops and offices, served by their own separate lifts.' },
  { floor: 'Podium', title: 'Ramp parking', text: 'Five levels with 138 car parking spots.' },
  { floor: '6th', title: 'E-Deck', text: 'A landscaped amenity level between the parking and the homes.' },
  { floor: '7th – 21st', title: 'Residences', text: '109 homes. Wing A has 3 homes per floor and Wing B has 4.' },
  { floor: 'Rooftop', title: 'Amenities', text: 'Banquet hall, gymnasium, terrace garden, zen garden, yoga deck and more.' },
]

export const buildingFacts = [
  ['Floor to floor', '10.15 ft'],
  ['Floor to ceiling', '9.8 ft'],
  ['Entrance lobby', '12.7 ft high'],
  ['Residential lifts', '3, incl. 1 fire lift'],
]

export const residences = [
  { id: '1bhk', name: '1 BHK', areas: [436], areaLabel: '~436 sq ft', price: '₹1.17 Cr' },
  { id: '2bhk', name: '2 BHK', areas: [664, 674, 741, 748], areaLabel: '~664 / 674 / 741 / 748 sq ft', price: '₹1.80 – 2.02 Cr' },
  { id: '3bhk', name: '3 BHK', areas: [1000, 1100], areaLabel: '~1,000 / 1,100 sq ft', price: '₹2.90 – 3.19 Cr' },
  { id: 'jodi', name: '2+2 Jodi', note: 'Two 2 BHK homes combined', areas: [1415], areaLabel: '~1,415 sq ft', price: '₹3.82 Cr' },
]

export const EOI_NOTE =
  '*EOI (Expression of Interest) phase pricing. All values are approximate and indicative, not final prices. Rate from ₹27,000 per sq ft, plus GST, stamp duty, registration and other charges; the exact breakup is shared by the sales team.'

export const paymentFacts = [
  ['Payment plan', 'Construction-linked (CLP)'],
  ['Floor rise / PLC', 'None at present'],
]

export const specifications = [
  'Anti-skid flooring',
  'Piped gas',
  'Balconies of approx. 40 sq ft',
  'Video door phone in every home',
  'CCTV and intercom',
  'Delivered unfurnished, without false ceiling, ready for your own interiors',
]

/** x / y are percentages of the living-room render. */
export const livingHotspots = [
  { x: 50, y: 13, title: '9.8 ft, floor to ceiling', text: 'The false ceiling shown is an illustration and is not provided.' },
  { x: 42.5, y: 75, title: 'Anti-skid flooring', text: 'Part of the standard specification for Paras Darshan homes.' },
  { x: 55, y: 71, title: 'Ready for your own interiors', text: 'Homes are delivered unfurnished. Furniture and décor are for illustration.' },
]

export const amenities = [
  'Banquet hall', 'Gymnasium', 'Clubhouse', 'Rooftop terrace garden', 'Zen garden', 'Yoga deck',
  'Kids’ play area', 'Jogging track', 'Open lounge', 'Mini amphitheatre', 'Party lawn', 'E-Deck, 6th floor',
]

export const gallery = [
  { image: 'tower', caption: 'Elevation', focus: '50% 30%' },
  { image: 'lobby', caption: 'Entrance lobby' },
  { image: 'balconies', caption: 'Balconies' },
  { image: 'living', caption: 'Living room' },
  { image: 'rooftop', caption: 'Rooftop amenities' },
]

export const places = [
  ['Shopping', ['Oberoi Sky City Mall, Borivali East', 'Oberoi Mall, Goregaon']],
  ['Education & health', ['Sheth D.M. High School', 'Oscar Hi-Tech Hospital']],
  ['Banking', ['Bank of Baroda', 'Kotak Mahindra Bank']],
  ['Places of worship', ['Jain Derasar', 'Ganpati Mandir', 'Mota Ambaji Mandir', 'Omkareshwar Temple']],
]

export const complianceChecks = [
  `MahaRERA registered: ${RERA_NUMBER}`,
  'Commencement Certificate received up to plinth level',
  'No pending litigation',
  'Not in a CRZ, green, forest or no-development zone',
  'Vastu-compliant design by Horizon Architects',
]

export const safetyChecks = [
  'Fire-fighting system, fire lift and refuge areas',
  'Sewage treatment plant (STP)',
  'Single entry and exit',
  'Accessibility ramps',
  'No history of water-logging at the site',
]
