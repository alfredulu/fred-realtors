export type PropertyType = "sale" | "rent" | "shortlet" | "commercial";

export interface Property {
  id: string;
  slug: string;
  title: string;
  type: PropertyType;
  price: number;
  priceLabel: string;
  pricePeriod?: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  sqm?: number;
  description: string;
  features: string[];
  images: string[];
  featured: boolean;
  status: "available" | "sold" | "let";
  yearBuilt?: number;
}

export const properties: Property[] = [
  {
    id: "1",
    slug: "4-bedroom-detached-duplex-lekki-phase-1",
    title: "4-Bedroom Detached Duplex in Lekki Phase 1",
    type: "sale",
    price: 145000000,
    priceLabel: "₦145,000,000",
    bedrooms: 4,
    bathrooms: 5,
    area: "Lekki Phase 1",
    sqm: 420,
    description:
      "4-bedroom detached duplex in Lekki Phase 1 with boys quarter and fitted kitchen. Fully tiled throughout, large family lounge, private car park for 3 vehicles. Gated street with 24-hour security. Close to major roads and shopping centres.",
    features: [
      "Boys Quarters",
      "Fitted Kitchen",
      "24-Hour Security",
      "Private Car Park (3 vehicles)",
      "Generator House",
      "Family Lounge",
      "All-Ensuite Bedrooms",
      "Tiled Throughout",
      "Water Treatment System",
      "Perimeter Fence",
    ],
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    ],
    featured: true,
    status: "available",
    yearBuilt: 2021,
  },
  {
    id: "2",
    slug: "3-bedroom-apartment-ikoyi-waterfront",
    title: "3-Bedroom Apartment in Ikoyi Waterfront",
    type: "rent",
    price: 12000000,
    priceLabel: "₦12,000,000",
    pricePeriod: "per annum",
    bedrooms: 3,
    bathrooms: 4,
    area: "Ikoyi",
    sqm: 280,
    description:
      "3-bedroom serviced apartment on the 7th floor of a modern development on Bourdillon Road, Ikoyi. Panoramic waterfront views, fitted kitchen with high-end appliances, fully air-conditioned. Building includes gym, pool and concierge service.",
    features: [
      "Waterfront Views",
      "Swimming Pool",
      "Gym",
      "Concierge Service",
      "Fitted Kitchen with Appliances",
      "Fully Air-Conditioned",
      "Dedicated Parking",
      "24-Hour Power Supply",
      "CCTV and Access Control",
      "Serviced",
    ],
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
      "https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=1200&q=80",
    ],
    featured: true,
    status: "available",
    yearBuilt: 2020,
  },
  {
    id: "3",
    slug: "5-bedroom-mansion-banana-island",
    title: "5-Bedroom Mansion, Banana Island",
    type: "sale",
    price: 950000000,
    priceLabel: "₦950,000,000",
    bedrooms: 5,
    bathrooms: 7,
    area: "Banana Island",
    sqm: 1100,
    description:
      "5-bedroom contemporary mansion on Banana Island with a private pool, home cinema and landscaped gardens. Triple car garage, 2 boys quarters, staff room and laundry room. Built to international specification with Italian finishes throughout.",
    features: [
      "Private Swimming Pool",
      "Home Cinema",
      "Landscaped Gardens",
      "Triple Car Garage",
      "2 Boys Quarters",
      "Italian Finishes",
      "Smart Home System",
      "Generator (100KVA)",
      "Borehole and Water Treatment",
      "Staff Quarters",
      "Security Booth",
      "Solar Panels",
    ],
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&q=80",
    ],
    featured: true,
    status: "available",
    yearBuilt: 2022,
  },
  {
    id: "4",
    slug: "2-bedroom-shortlet-victoria-island",
    title: "2-Bedroom Shortlet Apartment, Victoria Island",
    type: "shortlet",
    price: 150000,
    priceLabel: "₦150,000",
    pricePeriod: "per night",
    bedrooms: 2,
    bathrooms: 2,
    area: "Victoria Island",
    sqm: 120,
    description:
      "Fully furnished 2-bedroom apartment on Adeola Odeku Street, Victoria Island. Available for short stays from 3 nights. High-speed wifi, Netflix, 24-hour power supply and weekly cleaning included. Walking distance to major restaurants and business offices.",
    features: [
      "Fully Furnished",
      "High-Speed WiFi",
      "Netflix",
      "24-Hour Power Supply",
      "Weekly Cleaning",
      "Air Conditioning",
      "Fitted Kitchen",
      "Dedicated Parking",
      "Security",
      "Swimming Pool Access",
    ],
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=1200&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&q=80",
    ],
    featured: true,
    status: "available",
  },
  {
    id: "5",
    slug: "commercial-office-space-vi",
    title: "Premium Office Space, Victoria Island",
    type: "commercial",
    price: 35000000,
    priceLabel: "₦35,000,000",
    pricePeriod: "per annum",
    bedrooms: 0,
    bathrooms: 4,
    area: "Victoria Island",
    sqm: 650,
    description:
      "650sqm open-plan commercial office space on the 5th floor of a Grade A building on Broad Street, Victoria Island. Floor-to-ceiling glass, server room, boardroom, 2 executive offices and open workspace. Dedicated generator, 10 parking spaces.",
    features: [
      "Open Plan Layout",
      "Boardroom",
      "2 Executive Offices",
      "Server Room",
      "10 Parking Spaces",
      "Dedicated Generator",
      "Central Air Conditioning",
      "24-Hour Security",
      "Reception Area",
      "Kitchenette",
    ],
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
    ],
    featured: false,
    status: "available",
  },
  {
    id: "6",
    slug: "4-bedroom-terrace-lekki-phase-2",
    title: "4-Bedroom Terrace House, Lekki Phase 2",
    type: "sale",
    price: 85000000,
    priceLabel: "₦85,000,000",
    bedrooms: 4,
    bathrooms: 4,
    area: "Lekki",
    sqm: 320,
    description:
      "4-bedroom terrace house in a serviced estate in Lekki Phase 2. All bedrooms ensuite, fitted kitchen with cabinet and countertop, tiled compound with paving stones. Estate has 24-hour security, good road network and waste management.",
    features: [
      "All-Ensuite Bedrooms",
      "Fitted Kitchen",
      "Serviced Estate",
      "24-Hour Security",
      "Paved Compound",
      "Good Road Network",
      "Waste Management",
      "2 Car Spaces",
    ],
    images: [
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
    ],
    featured: false,
    status: "available",
    yearBuilt: 2020,
  },
  {
    id: "7",
    slug: "3-bedroom-flat-ajah",
    title: "3-Bedroom Flat, Ajah",
    type: "rent",
    price: 2800000,
    priceLabel: "₦2,800,000",
    pricePeriod: "per annum",
    bedrooms: 3,
    bathrooms: 3,
    area: "Ajah",
    sqm: 160,
    description:
      "3-bedroom flat in a clean compound on Abraham Adesanya Estate, Ajah. Good water supply, pre-paid meter, tiled floors throughout. Close to Ajah Bridge and major bus stops. Available immediately.",
    features: [
      "Pre-Paid Meter",
      "Good Water Supply",
      "Tiled Floors",
      "Security",
      "Car Park",
      "Close to Bus Stops",
    ],
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80",
    ],
    featured: false,
    status: "available",
  },
  {
    id: "8",
    slug: "6-bedroom-duplex-ikoyi",
    title: "6-Bedroom Semi-Detached Duplex, Ikoyi",
    type: "sale",
    price: 320000000,
    priceLabel: "₦320,000,000",
    bedrooms: 6,
    bathrooms: 8,
    area: "Ikoyi",
    sqm: 750,
    description:
      "6-bedroom semi-detached duplex on a quiet cul-de-sac in Old Ikoyi. Ground floor includes formal dining, family room and study. BQ with 2 rooms, generator room and laundry. Large pool and terrace area. Title: C of O.",
    features: [
      "C of O Title",
      "Swimming Pool",
      "Study Room",
      "Formal Dining",
      "2-Room BQ",
      "Generator Room",
      "Laundry Room",
      "Terrace Area",
      "4 Car Garage",
    ],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
    ],
    featured: false,
    status: "available",
    yearBuilt: 2019,
  },
  {
    id: "9",
    slug: "1-bedroom-shortlet-lekki",
    title: "1-Bedroom Shortlet Studio, Lekki Phase 1",
    type: "shortlet",
    price: 75000,
    priceLabel: "₦75,000",
    pricePeriod: "per night",
    bedrooms: 1,
    bathrooms: 1,
    area: "Lekki Phase 1",
    sqm: 65,
    description:
      "Modern 1-bedroom studio apartment on Freedom Way, Lekki Phase 1. Tastefully furnished, high-speed internet, 24-hour power supply. Minimum 2 nights. Ideal for business travellers and short stays in Lagos.",
    features: [
      "Fully Furnished",
      "High-Speed Internet",
      "24-Hour Power Supply",
      "Air Conditioning",
      "Smart TV",
      "Parking",
      "Security",
    ],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80",
    ],
    featured: false,
    status: "available",
  },
  {
    id: "10",
    slug: "warehouse-commercial-apapa",
    title: "3,000sqm Warehouse, Apapa",
    type: "commercial",
    price: 28000000,
    priceLabel: "₦28,000,000",
    pricePeriod: "per annum",
    bedrooms: 0,
    bathrooms: 2,
    area: "Apapa",
    sqm: 3000,
    description:
      "3,000sqm warehouse facility on Creek Road, Apapa. Clear-span structure, 10-metre eave height, concrete floors rated for heavy loads. Drive-in bays, external yard, security house and office block. Close to Apapa port gate.",
    features: [
      "3,000sqm Floor Area",
      "10m Eave Height",
      "Drive-In Bays",
      "Heavy-Load Floors",
      "Office Block",
      "External Yard",
      "Security House",
      "Close to Port",
      "Good Road Access",
    ],
    images: [
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&q=80",
      "https://images.unsplash.com/photo-1565891741441-64926e441838?w=1200&q=80",
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1200&q=80",
    ],
    featured: false,
    status: "available",
  },
];

export const getFeaturedProperties = () =>
  properties.filter((p) => p.featured);

export const getPropertyBySlug = (slug: string) =>
  properties.find((p) => p.slug === slug);

export const getPropertiesByType = (type: PropertyType) =>
  properties.filter((p) => p.type === type);

export const getPropertiesByArea = (area: string) =>
  properties.filter((p) =>
    p.area.toLowerCase().includes(area.toLowerCase())
  );
