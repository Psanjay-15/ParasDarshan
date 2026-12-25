/**
 * Approved project facts (fact sheet of 25 Dec 2026). Page copy facts should be edited here.
 * Prices are EOI-phase values and must always be shown together with EOI_NOTE.
 *
 * Facts the sheet marks "when asked" are answered by the chat (chatKnowledge.js) and stay off the page: number of
 * homes, number of parking spots, lobby height, the levels of the banquet hall and gym, architects and consultants,
 * the company name Man Viz Developers, maintenance, the 2+1 Jodi and other projects.
 * Never state: rental returns, OC date, approved banks, clubhouse capacity or a call-back number.
 */
export const RERA_NUMBER = 'PM1180002601819'
export const RERA_SITE = 'https://maharera.maharashtra.gov.in'
export const RERA_PROJECT_URL = 'https://maharerait.maharashtra.gov.in/public/project/view/67018'
export const SALES_EMAIL = 'sales.mandorgroup@gmail.com'
export const ADDRESS = 'SV Road, Daulat Nagar, Borivali East'
export const LANDMARK = 'Near Borivali Phatak, next to the Uma Hotel building, on the site of the existing Anupam Sweets building.'
export const SALES_HOURS = 'Sales team on site 7 days a week, 11 am to 6 pm'
/** The developer's own timeline. It is not the completion date registered with MahaRERA, so never label it that way. */
export const POSSESSION = 'December 2029'
export const MAP_EMBED = 'https://www.google.com/maps?q=Daulat+Nagar,+Borivali+East,+Mumbai+400066&z=16&output=embed'

export const keyFacts = [
  ['Location', ADDRESS],
  ['Station', '~300 m · 5-min walk'],
  ['Tower', 'G+21 · one tower, 2 wings'],
  ['Homes', '7th to 21st floor'],
  ['Configurations', '1, 2, 3 BHK · 2+2 Jodi'],
  ['Parking', '5 levels of ramp podium, plus surface parking'],
  ['Developer possession timeline', POSSESSION],
  ['MahaRERA', RERA_NUMBER],
]

/** Ground up, in the same order as the edges in lib/towerBand.js. */
export const levels = [
  { floor: 'G + 1st', title: 'Commercial', text: 'Shops and offices on the ground and 1st floors.' },
  { floor: 'Podium', title: 'Ramp parking', text: 'Five full levels of ramp podium parking, the highlight of the building.' },
  { floor: 'Leisure', title: 'Gym and indoor games', text: 'A gymnasium and an indoor games area.' },
  { floor: '7th – 21st', title: 'Residences', text: 'Two wings, A and B, with 4 homes per floor in each.' },
  { floor: 'Rooftop', title: 'Amenities', text: 'Terrace garden, zen garden, yoga deck, jogging track, multipurpose turf and more.' },
]

export const buildingFacts = [
  ['Floor to floor (slab to slab)', '10.20 ft'],
  ['Floor to ceiling', '9.8 ft clear'],
  ['Lifts in each wing', '3: passenger, fire and stretcher'],
  ['Staircases', '1 in each wing'],
]

export const residences = [
  { id: '1bhk', name: '1 BHK', areas: [436], areaLabel: '~436 sq ft', price: '₹1.17 Cr' },
  { id: '2bhk', name: '2 BHK', areas: [664, 674, 741, 748], areaLabel: '~664 / 674 / 741 / 748 sq ft', price: '₹1.80 – 2.02 Cr' },
  { id: '3bhk', name: '3 BHK', areas: [1073, 1101, 1115], areaLabel: '~1,073 / 1,101 / 1,115 sq ft', price: '₹2.90 – 3.01 Cr' },
  { id: 'jodi', name: '2+2 Jodi', note: 'Two 2 BHK homes combined', areas: [1415], areaLabel: '~1,415 sq ft', price: '₹3.82 Cr' },
]

export const EOI_NOTE =
  '*EOI (Expression of Interest) phase pricing. All values are approximate and indicative, not final prices. Exclusive prices apply for those who give an EOI in this phase. Launch price ₹27,000 per sq ft, plus GST, stamp duty, registration and other charges; the exact breakup is shared by the sales team.'

export const paymentFacts = [
  ['Payment plan', 'Construction-linked (CLP)'],
  ['Floor rise / PLC', 'None at present'],
]

export const specifications = [
  'Anti-skid flooring',
  'Piped gas',
  'Balconies of approx. 40 sq ft',
  'Video door phone in every home',
  'CCTV and intercom facility',
  'Delivered unfurnished, without false ceiling, ready for your own interiors',
]

/** x / y are percentages of the living-room render. */
export const livingHotspots = [
  { x: 50, y: 13, title: '9.8 ft, floor to ceiling', text: 'The false ceiling shown is an illustration and is not provided.' },
  { x: 42.5, y: 75, title: 'Anti-skid flooring', text: 'Part of the standard specification for Paras Darshan homes.' },
  { x: 55, y: 71, title: 'Ready for your own interiors', text: 'Homes are delivered unfurnished. Furniture and décor are for illustration.' },
]

export const amenities = [
  'Rooftop terrace garden', 'Zen garden', 'Yoga deck', 'Kids’ play area', 'Jogging track', 'Open lounge',
  'Mini amphitheatre', 'Party lawn', 'Multipurpose turf / court', 'Gazebo', 'Banquet hall', 'Gymnasium', 'Indoor games',
]

export const gallery = [
  { image: 'tower-day', caption: 'Elevation', focus: '50% 30%' },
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
  'Vastu-compliant design',
]

export const safetyChecks = [
  'Fire-fighting system, fire lift and refuge areas',
  'Sewage treatment plant (STP)',
  'Accessibility ramps',
  'No history of water-logging at the site',
]
