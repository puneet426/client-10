export type Deal = "Sale" | "Rent" | "Pre-leased";
export type PropertyType = "Home" | "Office" | "Shop & Showroom" | "Plot";

export interface Listing {
  slug: string;
  title: string;
  type: PropertyType;
  deal: Deal;
  locality: string;
  address: string;
  price: string;
  priceNote?: string;
  /** rupees, used for sorting and budget filters. null = on request */
  priceValue: number | null;
  specs: { label: string; value: string }[];
  summary: string;
  points: string[];
  image?: string;
  /** the original Instagram poster, shown on the detail page when there is no clean photo */
  poster?: string;
  gallery?: string[];
  featured?: boolean;
  tag?: string;
  sold?: boolean;
}

const img = (n: string) => `/images/properties/${n}.jpg`;
const ig = (n: string) => `/images/instagram/ig-${n}.jpg`;
const L = 100000;
const CR = 10000000;

export const LISTINGS: Listing[] = [
  {
    slug: "4bhk-bungalow-jetalpur-road-alkapuri",
    title: "4BHK bungalow on Jetalpur Road",
    type: "Home",
    deal: "Sale",
    locality: "Alkapuri",
    address: "Jetalpur Road, Alkapuri",
    price: "₹2.39 Cr",
    priceNote: "Negotiable",
    priceValue: 2.39 * CR,
    specs: [
      { label: "Plot", value: "2,000 sq ft" },
      { label: "Built up", value: "1,800 sq ft" },
      { label: "Bedrooms", value: "4" },
      { label: "Status", value: "Ready to move" },
    ],
    summary:
      "An independent bungalow off Jetalpur Road with a modular kitchen already fitted. The family can move in the week the papers are signed.",
    points: [
      "Modular kitchen with chimney and hob",
      "2,000 sq ft plot with 1,800 sq ft built up",
      "Price open to discussion",
    ],
    image: img("bungalow-jetalpur-kitchen"),
    featured: true,
    tag: "Ready to move",
  },
  {
    slug: "furnished-bungalow-vasna-main-road",
    title: "Furnished bungalow with private garden",
    type: "Home",
    deal: "Sale",
    locality: "Vasna-Bhayli",
    address: "Vasna Main Road",
    price: "₹2.60 Cr",
    priceValue: 2.6 * CR,
    specs: [
      { label: "Plot", value: "3,400 sq ft" },
      { label: "Parking", value: "3 cars" },
      { label: "Garden", value: "Private lawn" },
      { label: "Furnishing", value: "Fully furnished" },
    ],
    summary:
      "A large plot on Vasna Main Road with a lawn of its own and covered parking for three cars. It is sold with all the furniture in it.",
    points: [
      "Personal garden at the front",
      "Parking for three cars inside the gate",
      "Sold fully furnished",
    ],
    image: img("bungalow-vasna"),
    featured: true,
    tag: "Garden home",
  },
  {
    slug: "4bhk-duplex-penthouse-arunoday-alkapuri",
    title: "4BHK duplex penthouse, Arunoday Society",
    type: "Home",
    deal: "Sale",
    locality: "Alkapuri",
    address: "Arunoday Society, Alkapuri",
    price: "On request",
    priceValue: null,
    specs: [
      { label: "Type", value: "Duplex penthouse" },
      { label: "Bedrooms", value: "4" },
      { label: "Society", value: "Arunoday" },
      { label: "Light", value: "Full-height windows" },
    ],
    summary:
      "Two floors at the top of a quiet society inside Alkapuri. Rooms get morning light through tall wooden-frame windows.",
    points: [
      "Duplex layout across two levels",
      "Inside Arunoday Society, close to Genda Circle",
      "Call for price and a visit slot",
    ],
    image: img("penthouse-arunoday"),
    featured: true,
  },
  {
    slug: "3bhk-flat-alkapuri-green-view",
    title: "3BHK flat facing the trees",
    type: "Home",
    deal: "Sale",
    locality: "Alkapuri",
    address: "Alkapuri",
    price: "₹1.20 Cr",
    priceValue: 1.2 * CR,
    specs: [
      { label: "Bedrooms", value: "3" },
      { label: "View", value: "Green, palm-lined" },
      { label: "Size", value: "Spacious" },
      { label: "Locality", value: "Alkapuri" },
    ],
    summary:
      "A roomy 3BHK where the windows open onto tall palms instead of the next building. It is one of the quieter pockets of Alkapuri.",
    points: [
      "Green outlook from the living room",
      "Peaceful, green surroundings",
      "Call to fix a visit",
    ],
    image: img("flat-alkapuri-greens"),
    featured: true,
  },
  {
    slug: "3bhk-furnished-flat-vasna",
    title: "3BHK furnished flat in Vasna",
    type: "Home",
    deal: "Sale",
    locality: "Vasna-Bhayli",
    address: "Vasna",
    price: "₹1.25 Cr",
    priceNote: "Negotiable",
    priceValue: 1.25 * CR,
    specs: [
      { label: "Super built up", value: "2,350 sq ft" },
      { label: "Bedrooms", value: "3" },
      { label: "Furnishing", value: "Furnished" },
      { label: "Kitchen", value: "Modular, with appliances" },
    ],
    summary:
      "A big 3BHK with a high-gloss modular kitchen and a double-door fridge already in place. Bring your clothes and move in.",
    points: [
      "2,350 sq ft super built up",
      "Fitted kitchen with storage on both walls",
      "Price open to discussion",
    ],
    image: img("flat-vasna-kitchen"),
    featured: true,
  },
  {
    slug: "furnished-3bhk-villa-chikuvadi-alkapuri",
    title: "Furnished 3BHK villa, Chikuvadi",
    type: "Home",
    deal: "Sale",
    locality: "Alkapuri",
    address: "Chikuvadi, Alkapuri",
    price: "On request",
    priceValue: null,
    specs: [
      { label: "Plot", value: "1,500 sq ft" },
      { label: "Bedrooms", value: "3" },
      { label: "Furnishing", value: "Fully furnished" },
      { label: "Type", value: "Villa" },
    ],
    summary:
      "A villa in Chikuvadi with wood-panelled ceilings, a dining area and a TV wall already done. It suits a family that wants Alkapuri without flat living.",
    points: [
      "1,500 sq ft plot",
      "Sold with furniture and fittings",
      "Inside Alkapuri, near Chikuvadi",
    ],
    image: img("villa-chikuvadi"),
    featured: true,
  },
  {
    slug: "4bhk-duplex-harni",
    title: "4BHK duplex in Harni",
    type: "Home",
    deal: "Sale",
    locality: "Harni",
    address: "Harni",
    price: "On request",
    priceValue: null,
    specs: [
      { label: "Plot", value: "1,206 sq ft" },
      { label: "Construction", value: "2,200 sq ft" },
      { label: "Bedrooms", value: "4" },
      { label: "Type", value: "Independent duplex" },
    ],
    summary:
      "A three-level duplex with balconies on two floors and parking at the gate. Harni gives you more house for the money than central Vadodara.",
    points: [
      "2,200 sq ft of construction on a 1,206 sq ft plot",
      "Independent house with its own gate",
      "Call for price and a visit",
    ],
    image: img("duplex-harni-exterior"),
  },
  {
    slug: "4bhk-furnished-duplex-rent-harni",
    title: "4BHK furnished duplex for rent",
    type: "Home",
    deal: "Rent",
    locality: "Harni",
    address: "Harni",
    price: "On request",
    priceNote: "per month",
    priceValue: null,
    specs: [
      { label: "Bedrooms", value: "4" },
      { label: "Furnishing", value: "Fully furnished" },
      { label: "Type", value: "Duplex" },
      { label: "Air conditioning", value: "Yes" },
    ],
    summary:
      "A furnished duplex for a family that needs four bedrooms and doesn't want to buy furniture. Sofas, beds and ACs are already in.",
    points: ["Four bedrooms over two floors", "Furnished and air conditioned", "Call for rent and deposit"],
    image: img("duplex-harni-living"),
  },
  {
    slug: "3bhk-flat-akota",
    title: "3BHK flat in Akota",
    type: "Home",
    deal: "Sale",
    locality: "Akota",
    address: "Akota",
    price: "₹65 Lakh",
    priceValue: 65 * L,
    specs: [
      { label: "Carpet", value: "1,100 sq ft" },
      { label: "Bedrooms", value: "3" },
      { label: "Flooring", value: "Vitrified" },
      { label: "Locality", value: "Akota" },
    ],
    summary:
      "1,100 sq ft of carpet area in Akota for ₹65 lakh. Freshly painted, with false ceilings and wide windows.",
    points: ["1,100 sq ft carpet area", "False ceiling with lighting", "Freshly painted"],
    image: img("flat-akota-3bhk"),
  },
  {
    slug: "3bhk-flat-alkapuri-first-floor",
    title: "3BHK flat, first floor, Alkapuri",
    type: "Home",
    deal: "Sale",
    locality: "Alkapuri",
    address: "Alkapuri",
    price: "On request",
    priceValue: null,
    specs: [
      { label: "Bedrooms", value: "3" },
      { label: "Floor", value: "1st" },
      { label: "Flooring", value: "Marble" },
      { label: "Condition", value: "Empty, ready to renovate" },
    ],
    summary:
      "An empty first-floor 3BHK on a prime Alkapuri lane. It has marble floors and is good to buy as a blank slate and finish to your own taste.",
    points: ["First floor, no lift dependency", "Marble flooring throughout", "Prime Alkapuri location"],
    image: img("flat-alkapuri-first-floor"),
  },
  {
    slug: "2bhk-flat-alkapuri-5th-floor",
    title: "2BHK flat, 5th floor, Alkapuri",
    type: "Home",
    deal: "Sale",
    locality: "Alkapuri",
    address: "Alkapuri",
    price: "₹44 Lakh",
    priceValue: 44 * L,
    specs: [
      { label: "Carpet", value: "650 sq ft" },
      { label: "Built up", value: "850 sq ft" },
      { label: "Floor", value: "5th" },
      { label: "Bedrooms", value: "2" },
    ],
    summary:
      "A 2BHK on the fifth floor with cross ventilation. At ₹44 lakh it is one of the lower entry prices into Alkapuri right now.",
    points: ["650 sq ft carpet, 850 sq ft built up", "Air flows through the whole flat", "Good first home or rental"],
    image: img("flat-alkapuri-2bhk"),
  },
  {
    slug: "flat-near-balaji-restaurant-ayyappa",
    title: "1,600 sq ft flat near Balaji Restaurant",
    type: "Home",
    deal: "Sale",
    locality: "Akota",
    address: "Near Balaji Restaurant, Ayyappa Ground",
    price: "₹79 Lakh",
    priceNote: "Negotiable",
    priceValue: 79 * L,
    specs: [
      { label: "Carpet", value: "1,600 sq ft" },
      { label: "Flooring", value: "Vitrified" },
      { label: "Ceiling", value: "False ceiling" },
      { label: "Status", value: "Lived in, well kept" },
    ],
    summary:
      "1,600 sq ft of carpet for ₹79 lakh, which is a lot of space for the price. The living room is big enough for a full wooden jhula.",
    points: ["Large carpet area", "Wide living room", "Price open to discussion"],
    image: img("flat-ayyappa-swing"),
  },
  {
    slug: "3bhk-furnished-flat-rent-alkapuri",
    title: "3BHK furnished flat for rent",
    type: "Home",
    deal: "Rent",
    locality: "Alkapuri",
    address: "Alkapuri",
    price: "On request",
    priceNote: "per month",
    priceValue: null,
    specs: [
      { label: "Bedrooms", value: "3" },
      { label: "Furnishing", value: "Furnished" },
      { label: "Beds & wardrobes", value: "Included" },
      { label: "Locality", value: "Alkapuri" },
    ],
    summary:
      "A furnished 3BHK in Alkapuri with beds, wardrobes and seating in place. It works for a family or for working professionals sharing.",
    points: ["Furnished bedrooms", "Central Alkapuri", "Call for rent and deposit"],
    image: img("flat-alkapuri-bedroom"),
  },
  {
    slug: "spacious-flat-padra-road",
    title: "Spacious flat on Padra Road",
    type: "Home",
    deal: "Sale",
    locality: "Padra Road",
    address: "Padra Road",
    price: "On request",
    priceValue: null,
    specs: [
      { label: "Flooring", value: "Marble" },
      { label: "Ceiling", value: "Designer false ceiling" },
      { label: "Living room", value: "Large, with balcony" },
      { label: "Locality", value: "Padra Road" },
    ],
    summary:
      "A big living room with marble floors and a balcony on one side.",
    points: ["Large living and dining", "Balcony off the living room", "Call for price"],
    image: img("flat-padra-road"),
  },
  {
    slug: "office-for-sale-alkapuri",
    title: "Furnished office in Alkapuri",
    type: "Office",
    deal: "Sale",
    locality: "Alkapuri",
    address: "Alkapuri",
    price: "₹41 Lakh",
    priceNote: "Negotiable",
    priceValue: 41 * L,
    specs: [
      { label: "Workstations", value: "6 + cabin" },
      { label: "Furnishing", value: "Fully furnished" },
      { label: "Current rent", value: "₹16,000 / month" },
      { label: "View", value: "City-facing glass" },
    ],
    summary:
      "A fitted office with desks, a meeting table, shelving and a glass front looking out over the city. You can use it yourself or keep it rented at ₹16,000 a month.",
    points: ["Plug-and-play furniture", "Rent potential of ₹16,000 a month", "Price open to discussion"],
    image: img("office-alkapuri-interior"),
    featured: true,
    tag: "Furnished",
  },
  {
    slug: "office-jetalpur-road-38-lakh",
    title: "Road-facing office, Jetalpur Road",
    type: "Office",
    deal: "Sale",
    locality: "Alkapuri",
    address: "Jetalpur Road, Alkapuri",
    price: "₹38 Lakh",
    priceValue: 38 * L,
    specs: [
      { label: "Carpet", value: "360 sq ft" },
      { label: "Washroom", value: "Attached" },
      { label: "Frontage", value: "Road facing" },
      { label: "Parking", value: "Open compound" },
    ],
    summary:
      "A 360 sq ft office with its own washroom in a building facing Jetalpur Road. The owner wants a quick sale and has dropped the price for it.",
    points: ["Urgent sale, special discount", "Attached washroom", "Wide compound for parking"],
    image: img("office-jetalpur-exterior"),
    tag: "Urgent sale",
  },
  {
    slug: "furnished-office-ambedkar-circle",
    title: "Furnished office, Ambedkar Circle",
    type: "Office",
    deal: "Sale",
    locality: "Alkapuri",
    address: "Ambedkar Circle, Alkapuri",
    price: "On request",
    priceValue: null,
    specs: [
      { label: "Furnishing", value: "Furnished" },
      { label: "Location", value: "On the circle" },
      { label: "Building", value: "Mixed retail & office" },
      { label: "Locality", value: "Alkapuri" },
    ],
    summary:
      "A ready office right on Ambedkar Circle, in a building with shops below. Clients won't need directions.",
    points: ["High-visibility address", "Furnished and ready", "Call for price"],
    image: img("office-ambedkar-circle"),
  },
  {
    slug: "300-sqft-office-vasna-diwalipura",
    title: "300 sq ft office with tenant",
    type: "Office",
    deal: "Pre-leased",
    locality: "Vasna-Bhayli",
    address: "Vasna Diwalipura",
    price: "₹35 Lakh",
    priceValue: 35 * L,
    specs: [
      { label: "Area", value: "300 sq ft" },
      { label: "Current rent", value: "₹20,000 / month" },
      { label: "Return", value: "about 7% a year" },
      { label: "Furnishing", value: "Furnished" },
    ],
    summary:
      "A small furnished office that already has a tenant paying ₹20,000 a month. Rent starts coming in from the first month you own it.",
    points: ["Tenant already in place", "Rental return of about 7%", "Low ticket size for a first investment"],
    image: img("office-vasna-desk"),
    featured: true,
    tag: "7% return",
  },
  {
    slug: "office-rent-rc-dutt-road-windsor-plaza",
    title: "Office for rent, Windsor Plaza",
    type: "Office",
    deal: "Rent",
    locality: "Alkapuri",
    address: "Windsor Plaza, RC Dutt Road",
    price: "On request",
    priceNote: "per month",
    priceValue: null,
    specs: [
      { label: "Furnishing", value: "Fully done interiors" },
      { label: "Cabin", value: "Director's cabin" },
      { label: "Building", value: "Windsor Plaza" },
      { label: "Road", value: "RC Dutt Road" },
    ],
    summary:
      "A finished office in Windsor Plaza on RC Dutt Road with a director's cabin, glass desk and lounge seating. It suits a firm that wants a known address.",
    points: ["Interiors already done", "Well-known commercial building", "Call for rent"],
    image: img("office-rc-dutt"),
  },
  {
    slug: "furnished-office-op-road",
    title: "Furnished office on OP Road",
    type: "Office",
    deal: "Sale",
    locality: "OP Road",
    address: "Main road building, OP Road",
    price: "₹1.21 Cr",
    priceNote: "or ₹70,000 / month rent",
    priceValue: 1.21 * CR,
    specs: [
      { label: "Carpet", value: "800 sq ft" },
      { label: "Super built up", value: "1,200 sq ft" },
      { label: "Rent option", value: "₹70,000 / month" },
      { label: "Brokerage", value: "2%" },
    ],
    summary:
      "An 800 sq ft furnished office in a main-road building on OP Road. The owner will sell it or rent it out, whichever suits you.",
    points: ["Open for sale or rent", "Main road frontage", "Furnished"],
    image: img("office-cabin"),
  },
  {
    slug: "pre-leased-showroom-race-course",
    title: "Pre-leased showroom, Race Course",
    type: "Shop & Showroom",
    deal: "Pre-leased",
    locality: "Race Course",
    address: "Near Natubhai Circle, Race Course",
    price: "₹2.50 Cr",
    priceValue: 2.5 * CR,
    specs: [
      { label: "Carpet", value: "1,060 sq ft" },
      { label: "Super built up", value: "1,700 sq ft" },
      { label: "Monthly rent", value: "₹1,15,000" },
      { label: "Return", value: "about 5.5% a year" },
    ],
    summary:
      "A retail showroom near Natubhai Circle with a tenant already paying ₹1,15,000 a month. It is a steady income on one of Vadodara's busiest shopping roads.",
    points: ["Tenant in place", "High footfall stretch", "Good for long-term holding"],
    poster: ig("preleased-racecourse"),
    featured: true,
    tag: "₹1.15 L / month",
  },
  {
    slug: "showrooms-rent-bhayli-tp2",
    title: "Ground floor showrooms, Bhayli TP2",
    type: "Shop & Showroom",
    deal: "Rent",
    locality: "Vasna-Bhayli",
    address: "Near Rajpath Complex, Bhayli TP2",
    price: "₹35,000",
    priceNote: "per month onwards",
    priceValue: 35000,
    specs: [
      { label: "GF-5", value: "382 sq ft · ₹35,000" },
      { label: "GF-6", value: "461 sq ft · ₹42,000" },
      { label: "Clear height", value: "14 ft" },
      { label: "Road", value: "24 m main road" },
    ],
    summary:
      "Two ground floor units on a 24 metre road with 14 ft clear height and dedicated parking. Take one, or combine both into a single wide showroom.",
    poster: ig("showrooms-bhayli"),
    points: ["Units can be combined", "Immediate possession", "Strong visibility from the main road"],
  },
  {
    slug: "showroom-rent-vasna-bhayli",
    title: "Showroom for rent, Vasna-Bhayli",
    type: "Shop & Showroom",
    deal: "Rent",
    locality: "Vasna-Bhayli",
    address: "Vasna-Bhayli Road",
    price: "₹77,000",
    priceNote: "per month",
    priceValue: 77000,
    specs: [
      { label: "Carpet", value: "850 sq ft" },
      { label: "Floor", value: "Ground" },
      { label: "Frontage", value: "Main road" },
      { label: "Rent", value: "₹77,000 / month" },
    ],
    summary:
      "An 850 sq ft showroom on the Vasna-Bhayli stretch, where new residential towers keep adding footfall.",
    points: ["Main road frontage", "Growing residential catchment", "Ready for fit-out"],
  },
  {
    slug: "shop-rent-alkapuri-bombay-sandwich-lane",
    title: "Double-height shop, Alkapuri",
    type: "Shop & Showroom",
    deal: "Rent",
    locality: "Alkapuri",
    address: "Bombay Sandwich Lane, Alkapuri",
    price: "₹25,000",
    priceNote: "per month",
    priceValue: 25000,
    specs: [
      { label: "Carpet", value: "340 sq ft" },
      { label: "Height", value: "Double height" },
      { label: "Suits", value: "Retail, boutique, studio" },
      { label: "Rent", value: "₹25,000 / month" },
    ],
    summary:
      "A 340 sq ft shop with a mezzanine-ready double height in the lane everyone in Alkapuri knows by the sandwich stall.",
    poster: ig("shop-alkapuri"),
    points: ["Double height, room for a mezzanine", "Good for a boutique or studio", "Busy lane with evening crowd"],
  },
  {
    slug: "office-rent-jetalpur-road-medical",
    title: "600 sq ft office for doctors",
    type: "Office",
    deal: "Rent",
    locality: "Alkapuri",
    address: "Jetalpur Road, Alkapuri",
    price: "₹42,000",
    priceNote: "per month",
    priceValue: 42000,
    specs: [
      { label: "Area", value: "600 sq ft" },
      { label: "Frontage", value: "Road facing" },
      { label: "Best for", value: "Medical professionals" },
      { label: "Rent", value: "₹42,000 / month" },
    ],
    summary:
      "A road-facing 600 sq ft office on Jetalpur Road, The owner prefers doctors or a medical practice.",
    points: ["Road facing", "Best suited to medical professionals", "₹42,000 a month"],
  },
  {
    slug: "ground-floor-shop-ellora-park",
    title: "Ground floor shop, Ellora Park",
    type: "Shop & Showroom",
    deal: "Sale",
    locality: "Ellora Park",
    address: "Near Atmajyoti Ashram, Ellora Park",
    price: "₹12 Lakh",
    priceValue: 12 * L,
    specs: [
      { label: "Carpet", value: "150 sq ft" },
      { label: "Floor", value: "Ground" },
      { label: "Owner", value: "NRI, wants quick sale" },
      { label: "Locality", value: "Ellora Park" },
    ],
    summary:
      "A small ground floor shop near Atmajyoti Ashram. The owner lives abroad and wants it sold quickly, so the price is low.",
    points: ["Urgent sale", "Ground floor frontage", "Lowest ticket size on our list"],
    tag: "Urgent sale",
  },
  {
    slug: "residential-plot-near-akota-stadium",
    title: "Residential plot near Akota Stadium",
    type: "Plot",
    deal: "Sale",
    locality: "Akota",
    address: "Near Akota Stadium",
    price: "₹2.35 Cr",
    priceNote: "Negotiable",
    priceValue: 2.35 * CR,
    specs: [
      { label: "Plot", value: "3,200 sq ft" },
      { label: "Use", value: "Residential only" },
      { label: "Surroundings", value: "Built-up, green" },
      { label: "Access", value: "Good road connectivity" },
    ],
    summary:
      "A 3,200 sq ft residential plot close to Akota Stadium, in a lane of finished bungalows. Build your own house in one of Vadodara's most asked-for areas.",
    points: ["Residential zoning", "Developed neighbourhood", "Price open to discussion"],
    poster: ig("plot-akota"),
    featured: true,
    tag: "3,200 sq ft",
  },
  {
    slug: "3bhk-duplex-gotri-krunal-char-rasta",
    title: "3BHK duplex near Krunal Char Rasta",
    type: "Home",
    deal: "Sale",
    locality: "Gotri",
    address: "Krunal Char Rasta, Gotri",
    price: "₹85 Lakh",
    priceValue: 85 * L,
    specs: [
      { label: "Plot", value: "1,200 sq ft" },
      { label: "Built up", value: "1,800 sq ft" },
      { label: "Bedrooms", value: "3" },
      { label: "Type", value: "Duplex" },
    ],
    summary:
      "An independent duplex in Gotri for under ₹1 crore. You get 1,800 sq ft of built-up space and your own gate.",
    points: ["Independent house", "1,800 sq ft built up", "Gotri"],
    poster: ig("duplex-gotri"),
  },
  {
    slug: "3bhk-duplex-alkapuri-genda-circle",
    title: "3BHK duplex near Genda Circle",
    type: "Home",
    deal: "Sale",
    locality: "Alkapuri",
    address: "Near Arunoday, Kunj, Genda Circle",
    price: "On request",
    priceValue: null,
    specs: [
      { label: "Plot", value: "1,300 sq ft" },
      { label: "Bedrooms", value: "3" },
      { label: "Type", value: "Duplex" },
      { label: "Landmark", value: "Genda Circle" },
    ],
    summary:
      "A 3BHK duplex on a 1,300 sq ft plot, a few minutes from Genda Circle. Independent houses come up rarely this close to Alkapuri.",
    points: ["Independent duplex", "Near Arunoday and Kunj societies", "Call for price"],
    poster: ig("duplex-alkapuri"),
  },
  {
    slug: "3bhk-penthouse-bhayli-rajpath",
    title: "3BHK penthouse near Rajpath Complex",
    type: "Home",
    deal: "Sale",
    locality: "Vasna-Bhayli",
    address: "Near Rajpath Complex, Bhayli",
    price: "₹50 Lakh",
    priceValue: 50 * L,
    specs: [
      { label: "Bedrooms", value: "3" },
      { label: "Type", value: "Penthouse" },
      { label: "Society", value: "Garden and play area" },
      { label: "Locality", value: "Bhayli" },
    ],
    summary:
      "A 3BHK penthouse for ₹50 lakh in a Bhayli society with a garden and kids' play area. Prices like this don't stay on the market long.",
    points: ["Penthouse at flat price", "Society garden", "Growing Bhayli belt"],
  },
  {
    slug: "2bhk-flat-akota-pre-leased",
    title: "2BHK flat with tenant, Akota",
    type: "Home",
    deal: "Pre-leased",
    locality: "Akota",
    address: "Akota",
    price: "₹20 Lakh",
    priceValue: 20 * L,
    specs: [
      { label: "Bedrooms", value: "2" },
      { label: "Current rent", value: "₹12,000 / month" },
      { label: "Return", value: "about 8% a year" },
      { label: "Kitchen", value: "Wooden cabinetry" },
    ],
    summary:
      "A 2BHK in Akota already rented at ₹12,000 a month. At ₹20 lakh, that works out to about 8% a year before any appreciation.",
    points: ["Tenant in place", "About 8% rental return", "Low entry price"],
    tag: "8% return",
  },
  {
    slug: "2bhk-furnished-flat-alkapuri-sold",
    title: "2BHK furnished flat, Alkapuri",
    type: "Home",
    deal: "Sale",
    locality: "Alkapuri",
    address: "Alkapuri",
    price: "₹42 Lakh",
    priceValue: 42 * L,
    specs: [
      { label: "Bedrooms", value: "2" },
      { label: "Furnishing", value: "Furnished" },
    ],
    summary: "Sold through Ajanta Realty.",
    points: [],
    sold: true,
  },
];

export const ACTIVE = LISTINGS.filter((l) => !l.sold);

export const LOCALITIES = [
  {
    name: "Alkapuri",
    blurb: "The old business heart of Vadodara. Offices on RC Dutt Road, homes on the quieter inner lanes.",
  },
  {
    name: "Akota",
    blurb: "Settled residential area around the stadium. Good schools and plots that rarely come up.",
  },
  {
    name: "Vasna-Bhayli",
    blurb: "Where most new towers are going up. Wider roads, newer showrooms, better value per sq ft.",
  },
  {
    name: "Race Course",
    blurb: "Vadodara's shopping street. Showrooms here hold tenants for years.",
  },
  {
    name: "Gotri",
    blurb: "Independent houses under a crore, close to hospitals and the ring road.",
  },
  {
    name: "Harni",
    blurb: "Near the airport, with larger duplexes for the money.",
  },
];

export function countIn(locality: string) {
  return ACTIVE.filter((l) => l.locality === locality).length;
}

export function getListing(slug: string) {
  return LISTINGS.find((l) => l.slug === slug);
}
