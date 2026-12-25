/**
 * Saul's scripted answers, from the approved fact sheet of 25 Dec 2026.
 * The first entry with a matching keyword answers, so specific topics come first and general ones last.
 * Anything outside the sheet goes to the sales team.
 */
const SALES = "That's one for our sales team, so I don't give you a wrong answer. Leave your name and number and they'll call you back."
const EOI = 'These are EOI-phase (Expression of Interest) values, not final prices. They are approximate and exclude GST, stamp duty and registration; the sales team shares the exact breakup.'
const HOURS = 'Our sales team is on site 7 days a week, from 11 am to 6 pm.'

export const GREETING =
  "Namaste. I'm Saul, Mandor Group's AI assistant. Ask me anything about Paras Darshan in Borivali East, or leave your number for a call back from the sales team."

export const FALLBACK = {
  answer:
    'I can help with prices, homes and sizes, location, amenities, parking, possession and RERA. For anything else, leave your details and the sales team will call you.',
  form: true,
}

/** Quick replies: button label and the query it stands for. */
export const CHIPS = [
  { label: 'Prices', query: 'price' },
  { label: 'Homes & sizes', query: 'bhk' },
  { label: 'Location', query: 'location' },
  { label: 'Amenities', query: 'amenities' },
  { label: 'Parking', query: 'parking' },
  { label: 'Possession & RERA', query: 'possession' },
  { label: 'Book a site visit', query: 'site visit' },
]

export const KNOWLEDGE = [
  // Money rules
  { keywords: ['cash', 'black money'], answer: 'No, cash payments are not allowed. Everything is done legitimately, on the agreement value.' },
  { keywords: ['cheque', 'check in', 'whose name', 'which name', 'what name', 'payee', 'payment name', 'bank account', 'bank detail'], answer: 'For payment details, please speak to our sales team directly. Leave your name and number and they will call you back.', form: true },
  { keywords: [' rent', 'rental', 'return', ' roi', 'yield', 'appreciation'], answer: `I can't predict rental returns or appreciation. ${SALES}`, form: true },
  { keywords: ['maintenance'], answer: 'Maintenance depends on the carpet area. The current estimate is ₹12 per sq ft.' },
  { keywords: [' oc ', 'occupation cert', 'occupancy cert', 'loan', 'approved bank', 'which bank', 'capacity', 'phone number', 'call number', 'contact number', 'mobile number'], answer: SALES, form: true },

  // Who
  { keywords: ['human', 'real person', 'are you ai', 'are you a bot', 'robot', 'who are you', 'your name'], answer: "I'm Saul, Mandor Group's AI assistant. I'm not a person, but I can answer questions about Paras Darshan and pass your details to the sales team, who are." },
  { keywords: ['other project', 'another project', 'alternate', 'more project', 'mandor project', 'smriti', 'bliss', 'nirmal', 'goregaon west', 'juhu', 'parle'], answer: 'Other Mandor Group projects are Mandor Smriti in Goregaon West, Mandor Bliss in Vile Parle East and Nirmal building in Juhu. The sales team can tell you more about them.', form: true },
  { keywords: ['company name', 'name of the company', 'name of company', 'legal name', 'man viz', 'manviz'], answer: 'The company name is Man Viz Developers. Paras Darshan is a Mandor Group project.' },
  { keywords: ['architect', 'consultant', 'rcc', 'hemal', 'horizon', 'liaison', 'liason', 'structural engineer'], answer: 'The architect is Hemal Shah from Horizon Architects. The liaisoning architect is Ankit U. Jain from A.R. Design Studio, and the RCC consultant is HDB Consultancy.' },

  // Homes and prices
  { keywords: ['2+1', '2 + 1'], answer: 'A 2+1 Jodi (a 2 BHK and a 1 BHK combined into an effective 3 BHK) may be possible on request, subject to confirmation by the sales team. The 2+2 Jodi (two 2 BHKs, ~1,415 sq ft) is confirmed.', form: true },
  { keywords: ['jodi', 'combined', 'combine'], answer: `The 2+2 Jodi combines two 2 BHK homes into ~1,415 sq ft, starting from approx. ₹3.82 Cr. ${EOI}` },
  { keywords: ['example', 'illustration', 'agreement value', '1,16', '116'], answer: 'As an illustration only: 1 BHK homes of ~432 and ~436 sq ft have an EOI agreement value starting from ₹1,16,64,000. This is on an EOI basis only; actual launch prices are likely to be lower, and this is not a firm or final price.' },
  { keywords: ['parking charge', 'parking price', 'parking cost', 'parking allot', 'allotment', 'parking term', 'extra parking', 'visitor parking'], answer: 'There is ramp podium parking and surface parking. For the exact terms, the sales team will guide you.', form: true },
  { keywords: ['payment plan', 'clp', 'construction linked', 'construction-linked', 'floor rise', 'floor-rise', 'plc', 'preferential', 'instalment', 'installment'], answer: 'The payment plan is construction-linked (CLP). There are currently no floor-rise or PLC charges. The sales team will share the full schedule.' },
  { keywords: ['price', 'cost', ' rate', 'budget', 'how much', 'crore', ' cr ', 'lakh', 'psf', 'per sq', 'gst', 'stamp'], answer: `Indicative EOI-phase values:\n• 1 BHK ~436 sq ft: approx. ₹1.17 Cr\n• 2 BHK ~664 to 748 sq ft: starting from approx. ₹1.80 to 2.02 Cr\n• 3 BHK ~1,073 to 1,115 sq ft: starting from approx. ₹2.90 to 3.01 Cr\n• 2+2 Jodi ~1,415 sq ft: starting from approx. ₹3.82 Cr\n\nThe launch price is ₹27,000 per sq ft. People who give an EOI in this phase get exclusive prices. ${EOI}` },
  { keywords: ['eoi', 'expression of interest', 'discount', 'offer', 'exclusive'], answer: 'We are in the EOI (Expression of Interest) phase, with exclusive prices for people who give an EOI. Leave your details and the sales team will explain how it works.', form: true },
  { keywords: ['how many home', 'how many flat', 'how many unit', 'how many apartment', 'how many residence', 'total unit', 'total flat', 'total home', 'number of unit', 'number of flat', 'number of home', '109'], answer: 'There are 109 units, from the 7th to the 21st floor. Wing A and Wing B each have 4 flats per floor.' },

  // Visiting
  { keywords: ['timing', 'visit hour', 'office hour', 'what time', 'opening', 'are you open', 'sunday', 'saturday', 'weekend', 'sales office', 'office address', 'site office'], answer: `${HOURS} The site is Paras Darshan, S.V. Road, Daulat Nagar, Borivali East, next to the Uma Hotel building.` },
  { keywords: ['floor plan', 'brochure', 'layout'], answer: "Floor plans and the brochure come from the sales team. Leave your details and they'll send them across.", form: true },
  { keywords: ['visit', 'see the', 'callback', 'call back', 'call me', 'contact', 'interested', 'book'], answer: `Happy to arrange that. ${HOURS} Leave your details and they will call you to plan it.`, form: true },

  // Building
  { keywords: ['parking', ' car ', ' cars', 'podium'], answer: 'Parking is the main highlight of Paras Darshan: 138 spots, with five levels of ramp podium parking plus surface parking.' },
  { keywords: ['pool', 'swimming'], answer: "There's no swimming pool at Paras Darshan. The rooftop has a terrace garden, zen garden, yoga deck, kids' play area, jogging track, open lounge, mini amphitheatre, party lawn, multipurpose turf and gazebo." },
  { keywords: ['banquet'], answer: 'Yes, there is a banquet hall, on the 5th level.' },
  { keywords: ['gym', 'indoor game', 'fitness', 'workout'], answer: 'Yes, there is a gymnasium and an indoor games area, on the 6th level of the tower.' },
  { keywords: ['amenit', 'club', 'garden', 'yoga', 'kids', 'play', 'jogging', 'lawn', 'amphitheatre', 'terrace', 'rooftop', 'turf', 'court', 'gazebo', 'lounge', 'deck'], answer: "On the rooftop: terrace garden, zen garden, yoga deck, kids' play area, jogging track, open lounge, mini amphitheatre, party lawn, multipurpose turf / court and gazebo. There is also a banquet hall, a gymnasium and indoor games." },
  { keywords: ['height', 'ceiling height', 'lobby', 'floor to', 'floor-to', 'slab'], answer: 'Floor-to-floor (slab to slab) height is 10.20 ft and floor-to-ceiling height is 9.8 ft clear. The lobby is 12.5 ft high.' },
  { keywords: ['lift', 'elevator', 'stair'], answer: 'Each wing has 3 residential lifts: 1 passenger lift, 1 fire lift and 1 stretcher lift. There is 1 residential staircase in each wing.' },
  { keywords: ['spec', 'flooring', 'furnish', 'false ceiling', ' gas', 'balcon', 'kitchen'], answer: "Homes come unfurnished, with anti-skid flooring, piped gas and balconies of ~40 sq ft. There's no false ceiling." },
  { keywords: ['security', 'cctv', 'intercom', 'video door', 'safety', 'fire', 'refuge', 'stp', 'sewage', 'water', 'flood', 'ramp', 'accessib', 'wheelchair'], answer: 'Every home has a video door phone, and there is a CCTV and intercom facility. The building has a fire-fighting system, refuge areas, a sewage treatment plant and accessibility ramps. The site has no history of water-logging.' },
  { keywords: ['vastu'], answer: 'Yes, Paras Darshan is Vastu-compliant.' },

  // Papers and dates
  { keywords: ['possession', 'ready', 'complete', 'completion', 'handover', 'hand over', '2029', '2031'], answer: "The developer's possession timeline is December 2029. Paras Darshan is registered with MahaRERA under PM1180002601819, where you can also see the registered project details." },
  { keywords: ['rera', 'registration', 'legal', 'litigation', 'crz', 'approval', ' cc ', 'commencement', 'title', 'plinth', ' zone', 'cts', 'survey', 'plot', 'eksar', 'redevelopment'], answer: "MahaRERA registration: PM1180002601819. Commencement Certificate received up to plinth level. No pending litigation. Not in a CRZ, green, forest or no-development zone. CTS / Survey / Final Plot No. 2773, 2773/1 to 3 at Eksar, Borivali, Mumbai Suburban 400066. It's a redevelopment project on a 1,619 sq m plot." },

  // Around
  { keywords: ['school', 'hospital', 'temple', 'mandir', 'derasar', 'mall', 'bank of baroda', 'kotak', 'nearby', 'neighbourhood', 'around'], answer: 'Nearby: Borivali East station (~300 m), Jain Derasar, Sheth D.M. High School, Oscar Hi-Tech Hospital, Ganpati Mandir, Mota Ambaji Mandir, Omkareshwar Temple, Bank of Baroda and Kotak Mahindra Bank. For shopping, Oberoi Sky City Mall in Borivali East, then Oberoi Mall in Goregaon.' },
  { keywords: ['location', 'where', 'address', 'station', 'train', 'borivali', 'daulat', 'road', ' map', 'landmark', 'uma hotel', 'anupam', 'phatak'], answer: `Paras Darshan is on S.V. Road, Daulat Nagar, near Borivali Phatak in Borivali East, Mumbai 400066. It is about 300 m, a 5-minute walk, from Borivali East station. The landmark is the Uma Hotel building next door; it stands exactly where the existing Anupam Sweets building is. ${HOURS}` },

  // General
  { keywords: ['mandor', 'developer', 'builder', 'company', 'experience', 'sanket', 'pritesh'], answer: 'Paras Darshan is by Mandor Group: 15+ years in real estate, 5 lakh+ sq ft delivered and 2 lakh+ sq ft upcoming. Sanket Jain and Pritesh Godani are at Mandor Group.' },
  { keywords: ['bhk', 'configuration', 'size', 'carpet', ' area', 'sq ft', 'sqft', 'unit', 'apartment', 'flat', 'home'], answer: 'Homes at Paras Darshan (approx. carpet areas):\n• 1 BHK ~436 sq ft\n• 2 BHK ~664 / 674 / 741 / 748 sq ft\n• 3 BHK ~1,073 / 1,101 / 1,115 sq ft\n• 2+2 Jodi ~1,415 sq ft\n\nHomes start from the 7th floor, and balconies are ~40 sq ft.' },
  { keywords: ['floor', 'storey', 'tower', 'wing', 'structure', 'commercial', 'shop', 'office', 'g+21', 'building'], answer: 'One G+21 tower with two wings: ground and 1st floors are commercial (shops and offices), then five levels of ramp podium parking, and homes from the 7th to the 21st floor, with 4 flats per floor in each wing. The rooftop has the outdoor amenities.' },
  { keywords: ['when'], answer: "The developer's possession timeline is December 2029. For any other date, the sales team will help you.", form: true },
]
