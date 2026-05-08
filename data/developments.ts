export interface Development {
  id: string;
  slug: string;
  name: string;
  developer: string;
  area: string;
  type: string;
  status: "preconstruction" | "foundation" | "superstructure" | "finishing" | "completed";
  progressPercent: number;
  completionDate: string;
  startingPrice: number;
  startingPriceLabel: string;
  totalUnits: number;
  availableUnits: number;
  description: string;
  features: string[];
  image: string;
  floorplans?: string[];
}

export const developments: Development[] = [
  {
    id: "1",
    slug: "ocean-crest-towers-vi",
    name: "Ocean Crest Towers",
    developer: "Crest Development Group",
    area: "Victoria Island",
    type: "Luxury Apartments",
    status: "superstructure",
    progressPercent: 55,
    completionDate: "Q3 2026",
    startingPrice: 180000000,
    startingPriceLabel: "₦180,000,000",
    totalUnits: 48,
    availableUnits: 21,
    description:
      "Ocean Crest Towers is a 14-storey luxury apartment development on Victoria Island offering 1, 2 and 3-bedroom units. Located 200 metres from the Bight of Benin, every unit has a private balcony with ocean or lagoon views. Amenities include rooftop infinity pool, fully equipped gym and 24-hour concierge. Off-plan buyers get a 15% discount on delivery price.",
    features: [
      "Rooftop Infinity Pool",
      "Fully Equipped Gym",
      "24-Hour Concierge",
      "Private Balconies",
      "Ocean and Lagoon Views",
      "Dedicated Parking",
      "Smart Home Technology",
      "Backup Generator",
      "Water Treatment Plant",
      "CCTV and Access Control",
    ],
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
  },
  {
    id: "2",
    slug: "lekki-gardens-estate",
    name: "Lekki Gardens Estate Phase 4",
    developer: "Lekki Gardens Realty",
    area: "Lekki",
    type: "Detached and Semi-Detached Houses",
    status: "foundation",
    progressPercent: 25,
    completionDate: "Q1 2027",
    startingPrice: 95000000,
    startingPriceLabel: "₦95,000,000",
    totalUnits: 32,
    availableUnits: 32,
    description:
      "Lekki Gardens Phase 4 is a gated residential estate off the Lekki-Epe Expressway offering 3 and 4-bedroom detached and semi-detached houses. The estate will have its own power supply, waste management, access-controlled gate and internal road network. Off-plan payment plans available from 30% down.",
    features: [
      "Estate Power Supply",
      "Waste Management",
      "Access-Controlled Gate",
      "Internal Road Network",
      "Recreational Area",
      "Children's Play Area",
      "Security Booth",
      "Perimeter Fence",
    ],
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
  },
  {
    id: "3",
    slug: "ikoyi-prime-residences",
    name: "Ikoyi Prime Residences",
    developer: "Prime Meridian Developers",
    area: "Ikoyi",
    type: "Luxury Apartments",
    status: "finishing",
    progressPercent: 80,
    completionDate: "Q4 2025",
    startingPrice: 350000000,
    startingPriceLabel: "₦350,000,000",
    totalUnits: 20,
    availableUnits: 7,
    description:
      "Ikoyi Prime Residences is a boutique development of just 20 apartments on Alexander Avenue, Ikoyi. 3 and 4-bedroom units with private lifts, floor-to-ceiling windows and Italian marble finishes. The building sits on 1,800sqm with extensive landscaping, a private pool and residents-only gym. One of the last available lots on Alexander Avenue.",
    features: [
      "Private Lifts",
      "Italian Marble Finishes",
      "Floor-to-Ceiling Windows",
      "Private Swimming Pool",
      "Residents-Only Gym",
      "Wine Cellar",
      "Extensive Landscaping",
      "Underground Parking",
      "Generator (Full Building)",
    ],
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
  },
  {
    id: "4",
    slug: "eko-atlantic-heights",
    name: "Eko Atlantic Heights",
    developer: "Atlantic Development Corp.",
    area: "Eko Atlantic City",
    type: "Mixed-Use Apartments",
    status: "preconstruction",
    progressPercent: 10,
    completionDate: "Q2 2028",
    startingPrice: 220000000,
    startingPriceLabel: "₦220,000,000",
    totalUnits: 120,
    availableUnits: 98,
    description:
      "A landmark mixed-use development on Eko Atlantic City's main boulevard. Residential apartments on floors 5 to 22, retail on ground floor, and dedicated commercial floors. Buyers now lock in pre-construction prices before the project reaches structure. Payment plans structured over 24 to 36 months.",
    features: [
      "Beachfront Location",
      "Mixed-Use (Retail + Residential)",
      "Ocean Views from Upper Floors",
      "Rooftop Garden",
      "Underground Car Park",
      "24-Hour Security",
      "Smart Building System",
      "24-Month Payment Plan",
    ],
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80",
  },
];
