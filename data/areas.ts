export interface Area {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  avgPriceRange: string;
  avgRentRange: string;
  image: string;
  bestFor: string[];
  highlights: string[];
  schools?: string[];
  landmarks?: string[];
}

export const areas: Area[] = [
  {
    id: "1",
    slug: "lekki",
    name: "Lekki",
    tagline: "Lagos's fastest-growing residential corridor",
    description:
      "Lekki Phase 1 and Phase 2 are home to Lagos's upper-middle class and high-net-worth buyers. Well-planned roads, good infrastructure and proximity to the Lekki-Epe Expressway make it the most active property market in Lagos.",
    longDescription:
      "Lekki has evolved into Lagos's most dynamic residential and commercial corridor. Lekki Phase 1, developed from the 1990s, has mature trees, wide roads and established amenities including the Palms Shopping Mall and multiple international schools. Lekki Phase 2 offers newer builds at slightly lower prices. The area attracts professionals, business owners and young families who want space and security without paying Ikoyi prices.",
    avgPriceRange: "₦40,000,000 – ₦200,000,000",
    avgRentRange: "₦2,500,000 – ₦12,000,000/yr",
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&q=80",
    bestFor: [
      "Young professionals",
      "Families",
      "Mid-range buyers",
      "Rental investors",
    ],
    highlights: [
      "The Palms Shopping Mall",
      "Lekki Conservation Centre",
      "Strong rental demand",
      "Multiple international schools",
    ],
    landmarks: [
      "The Palms Shopping Mall",
      "Lekki Conservation Centre",
      "Landmark Beach",
    ],
  },
  {
    id: "2",
    slug: "ikoyi",
    name: "Ikoyi",
    tagline: "Old money, new architecture",
    description:
      "Ikoyi is Lagos's most prestigious residential address. Tree-lined streets, colonial-era buildings alongside modern luxury developments and proximity to the Lagoon make it the first choice for top executives, diplomats and high-net-worth families.",
    longDescription:
      "Ikoyi has held its position as Lagos's most prestigious residential address for over 70 years. The area is characterised by large plots, quiet streets, significant greenery and a mix of colonial-era homes and new luxury developments. Bourdillon Road, Alexander Avenue and Osborne Road are the most sought-after corridors. Property in Ikoyi holds its value well and attracts buyers who prioritise prestige, privacy and proximity to the central business district.",
    avgPriceRange: "₦150,000,000 – ₦2,000,000,000+",
    avgRentRange: "₦8,000,000 – ₦50,000,000/yr",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
    bestFor: [
      "Top executives",
      "Diplomats",
      "Ultra-high-net-worth buyers",
      "Long-term investors",
    ],
    highlights: [
      "Lagos's most prestigious address",
      "Close to Marina CBD",
      "Strong capital appreciation",
      "Low density, large plots",
    ],
    landmarks: [
      "Ikoyi Club 1938",
      "Lagos Country Club",
      "5th Chukker Polo Club",
    ],
  },
  {
    id: "3",
    slug: "victoria-island",
    name: "Victoria Island",
    tagline: "Where business and luxury live together",
    description:
      "Victoria Island is Lagos's commercial and diplomatic hub. Major banks, embassies, hotels and corporate headquarters share the island with high-end residential developments, making it ideal for those who want to live close to work.",
    longDescription:
      "Victoria Island functions as Lagos's central business district, but it has always had a significant residential population. Adeola Odeku, Akin Adesola and Ozumba Mbadiwe are lined with luxury apartment blocks, boutique hotels and high-end restaurants. The area attracts senior professionals, expats and business owners who want proximity to offices, international cuisine and nightlife. Shortlet apartments here have among the highest occupancy rates in Lagos.",
    avgPriceRange: "₦80,000,000 – ₦800,000,000",
    avgRentRange: "₦5,000,000 – ₦30,000,000/yr",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80",
    bestFor: [
      "Business owners",
      "Expats",
      "Shortlet investors",
      "Senior professionals",
    ],
    highlights: [
      "Close to major offices",
      "High shortlet demand",
      "Restaurants and nightlife",
      "Easy access to Lekki and Ikoyi",
    ],
    landmarks: [
      "Eko Hotel and Suites",
      "Bar Beach",
      "NICON Town",
      "Victoria Island Shipping Mall",
    ],
  },
  {
    id: "4",
    slug: "banana-island",
    name: "Banana Island",
    tagline: "Lagos's most exclusive address",
    description:
      "Banana Island is a man-made island off Ikoyi with fewer than 700 properties. Ultra-high security, underground cables, underground drainage and strict planning controls make it the only truly gated community at the top of the Lagos market.",
    longDescription:
      "Banana Island was developed by Eko Atlantic's predecessor in the 1990s on reclaimed land. The estate has underground power cables (meaning no pylons or dangling cables), underground drainage and a security gate that controls all vehicle access. Properties range from 4-bedroom detached houses to full mansion compounds. It is home to some of Nigeria's most prominent businessmen, politicians and entertainment figures. Supply is extremely limited, which means prices have held and appreciated consistently.",
    avgPriceRange: "₦500,000,000 – ₦3,000,000,000+",
    avgRentRange: "₦30,000,000 – ₦120,000,000/yr",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
    bestFor: [
      "Ultra-high-net-worth buyers",
      "Top business leaders",
      "Long-term capital preservation",
    ],
    highlights: [
      "Fully gated with 24-hour access control",
      "Underground cables and drainage",
      "Fewer than 700 properties",
      "Consistent capital appreciation",
    ],
    landmarks: ["Banana Island Beach", "The Residence Banana Island"],
  },
  {
    id: "5",
    slug: "ajah",
    name: "Ajah",
    tagline: "Value, space and room to grow",
    description:
      "Ajah offers the best value for money on Lagos Island. Larger plots, newer buildings and lower prices than Lekki make it attractive to first-time buyers and investors looking for capital growth as infrastructure improves.",
    longDescription:
      "Ajah sits at the far end of the Lekki-Epe corridor, beyond Chevron and Abraham Adesanya. It has grown rapidly over the past decade as buyers priced out of Lekki Phase 1 have moved further along the expressway. Infrastructure has improved significantly, with better roads and the gradual expansion of commercial activity. Ajah is a strong rental market, especially for 3-bedroom flats and terraced houses serving young families and middle-income tenants. The area is expected to benefit further from the Lekki Free Trade Zone's growth.",
    avgPriceRange: "₦15,000,000 – ₦80,000,000",
    avgRentRange: "₦1,200,000 – ₦4,000,000/yr",
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&q=80",
    bestFor: [
      "First-time buyers",
      "Rental investors",
      "Growing families",
      "Budget-conscious buyers",
    ],
    highlights: [
      "Best value on Lagos Island",
      "Strong rental yield",
      "Close to Lekki Free Trade Zone",
      "Improving infrastructure",
    ],
    landmarks: [
      "Abraham Adesanya Estate",
      "Ajah Bridge",
      "Shoprite Lekki",
    ],
  },
];

export const getAreaBySlug = (slug: string) =>
  areas.find((a) => a.slug === slug);
