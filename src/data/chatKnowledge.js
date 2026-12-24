/**
 * Saul's scripted answers, taken word for word from the approved fact sheet.
 * Order matters: specific topics come first, general ones last. Anything outside the sheet goes to the sales team.
 */
const SALES = "That's one for our sales team, so I don't give you a wrong answer. Leave your name and number and they'll call you back."
const EOI = "These are EOI-phase (Expression of Interest) values, not final prices. They are approximate and exclude GST, stamp duty and registration; the sales team shares the exact breakup."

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
  { keywords: ["human", "real person", "are you ai", "are you a bot", "robot", "who are you", "your name"], answer: "I'm Saul, Mandor Group's AI assistant. I'm not a person, but I can answer questions about Paras Darshan and pass your details to the sales team, who are." },
  { keywords: [" rent", "rental", "return", " roi", "yield", "appreciation", "investment return"], answer: "I can't predict rental returns or appreciation. " + SALES, form: true },
  { keywords: ["oc ", "occupation certificate", "maintenance", "loan", "approved bank", "which bank", "capacity", "office address", "sales office", "site address", "timing", "visit hours", "phone number", "call number", "contact number", "other project", "alternate", "cheque", "in whose name", "payee", "payment name"], answer: SALES, form: true },
  { keywords: ["2+1", "2 + 1", "three bhk jodi"], answer: "A 2+1 Jodi (a 2 BHK and a 1 BHK combined into an effective 3 BHK) may be possible on request, subject to confirmation by the sales team. The 2+2 Jodi (two 2 BHKs, ~1,415 sq ft) is confirmed.", form: true },
  { keywords: ["jodi", "combined", "combine"], answer: "The 2+2 Jodi combines two 2 BHK homes into ~1,415 sq ft, from approx. ₹3.82 Cr at EOI-phase value. " + EOI },
  { keywords: ["example", "illustration", "agreement value", "1,16", "116"], answer: "As an illustration only: 1 BHK homes of ~432 and ~436 sq ft have an EOI agreement value starting from ₹1,16,64,000. This is on an EOI basis only; actual launch prices are likely to be lower, and this is not a firm or final price." },
  { keywords: ["price", "cost", "rate", "budget", "how much", "crore", " cr", "lakh", "psf", "per sq", "gst", "stamp"], answer: "Indicative EOI-phase values:\n• 1 BHK ~436 sq ft: from approx. ₹1.17 Cr\n• 2 BHK ~664 to 748 sq ft: from approx. ₹1.80 to 2.02 Cr\n• 3 BHK ~1,000 / 1,100 sq ft: from approx. ₹2.90 to 3.19 Cr\n• 2+2 Jodi ~1,415 sq ft: from approx. ₹3.82 Cr\n\nThe rate is ₹27,000+ per sq ft. " + EOI },
  { keywords: ["payment plan", "clp", "construction linked", "floor rise", "plc", "preferential"], answer: "The payment plan is construction-linked (CLP). There are currently no floor-rise or PLC charges. The sales team will share the full schedule." },
  { keywords: ["bhk", "configuration", "size", "carpet", "area", "sq ft", "sqft", "unit", "apartment", "flat", "home"], answer: "Homes at Paras Darshan (approx. carpet areas):\n• 1 BHK ~436 sq ft\n• 2 BHK ~664 / 674 / 741 / 748 sq ft\n• 3 BHK ~1,000 / 1,100 sq ft\n• 2+2 Jodi ~1,415 sq ft\n\n109 homes in all, from the 7th floor up. Balconies are ~40 sq ft." },
  { keywords: ["floor plan", "brochure", "layout", "plan"], answer: "Floor plans and the brochure come from the sales team. Leave your details and they'll send them across.", form: true },
  { keywords: ["visit", "site visit", "see the", "callback", "call back", "call me", "contact", "interested", "book", "eoi", "expression of interest"], answer: "Happy to arrange that. Leave your details and the Mandor sales team will call you to plan it.", form: true },
  { keywords: ["parking", "car", "podium"], answer: "Parking is a highlight: 138 car spots across five levels of ramp podium parking. For allotment terms, the sales team will guide you.", form: false },
  { keywords: ["pool", "swimming"], answer: "There's no swimming pool at Paras Darshan. Amenities include a banquet hall, gym, clubhouse, rooftop terrace garden, zen garden, yoga deck, kids' play area, jogging track, open lounge, mini amphitheatre and party lawn." },
  { keywords: ["amenit", "gym", "club", "banquet", "garden", "yoga", "kids", "play", "jogging", "lawn", "amphitheatre", "terrace", "rooftop", "deck"], answer: "Amenities: banquet hall, gymnasium, clubhouse, rooftop terrace garden, zen garden, yoga deck, kids' play area, jogging track, open lounge, mini amphitheatre and party lawn. There's also an E-Deck on the 6th floor and amenities on the rooftop." },
  { keywords: ["school", "hospital", "temple", "mandir", "derasar", "mall", "bank of baroda", "kotak", "nearby", "neighbourhood", "around"], answer: "Nearby: Borivali East station (~300 m), Jain Derasar, Sheth D.M. High School, Oscar Hi-Tech Hospital, Ganpati Mandir, Mota Ambaji Mandir, Omkareshwar Temple, Bank of Baroda and Kotak Mahindra Bank. For shopping, Oberoi Sky City Mall in Borivali East, and Oberoi Mall in Goregaon." },
  { keywords: ["location", "where", "address", "station", "train", "borivali", "daulat", "road", "map"], answer: "Paras Darshan is on SP Road, Daulat Nagar, Borivali East, Mumbai 400066, about 300 m (a 5-minute walk) from Borivali East station. For a site visit, the sales team shares the meeting point and timings.", form: false },
  { keywords: ["possession", "ready", "complete", "completion", "handover", "when"], answer: "The RERA possession date is 1 March 2031. Paras Darshan is registered with MahaRERA: PM1180002601819." },
  { keywords: ["rera", "registration", "legal", "litigation", "crz", "approval", "cc ", "commencement", "title", "plinth", "zone", "cts", "survey", "plot"], answer: "MahaRERA registration: PM1180002601819. Commencement Certificate received up to plinth level. No pending litigation. Not in a CRZ, green, forest or no-development zone. Plot: CTS / Survey / Final Plot No. 2773, 2773/1 to 3, Eksar, Borivali, Mumbai Suburban 400066. It's a redevelopment project on a 1,619 sq m plot." },
  { keywords: ["vastu", "architect"], answer: "Paras Darshan is Vastu-compliant, designed by Horizon Architects." },
  { keywords: ["height", "ceiling", "lobby", "floor to"], answer: "Floor-to-floor height is 10.15 ft and floor-to-ceiling height is 9.8 ft. The entrance lobby is 12.7 ft high." },
  { keywords: ["lift", "elevator", "stair"], answer: "Residences are served by 3 lifts, including 1 fire lift, with separate lifts for the commercial floors. There is 1 residential staircase." },
  { keywords: ["security", "cctv", "intercom", "safety", "fire", "refuge", "stp", "water", "ramp", "accessib"], answer: "Every home has a video door phone, with CCTV and intercom. The building has a fire-fighting system, refuge areas, a sewage treatment plant, a single entry and exit, and accessibility ramps. The site has no history of water-logging." },
  { keywords: ["spec", "flooring", "furnish", "false ceiling", "gas", "balcony", "kitchen"], answer: "Homes come unfurnished with anti-skid flooring, piped gas and ~40 sq ft balconies. There's no false ceiling." },
  { keywords: ["floors", "storey", "tower", "wing", "structure", "commercial", "shop", "office", "g+21", "building"], answer: "One tower, G+21: ground and 1st floors are commercial (shops and offices), then five levels of ramp podium parking, an E-Deck on the 6th floor, and homes from the 7th to the 21st floor (Wing A: 3 homes per floor, Wing B: 4 per floor). Rooftop amenities, banquet hall and gym are at the top." },
  { keywords: ["mandor", "developer", "builder", "company", "experience", "sanket", "pritesh"], answer: "Paras Darshan is by Mandor Group: 15+ years in real estate, 5 lakh+ sq ft delivered and 1 lakh+ sq ft upcoming. Sanket Jain and Pritesh Godani are at Mandor Group." }
]
