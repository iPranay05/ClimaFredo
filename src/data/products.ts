export interface Product {
  id: string;
  slug: string;
  name: string;
  model: string;
  vehicleType: string;
  badge: string;
  price: number;
  priceDisplay: string;
  image: string;
  dimensions: string;
  weight?: string;
  capacity?: string;
  features: string[];
  description: string;
  longDescription: string;
  specs: { label: string; value: string }[];
}

export const products: Product[] = [
  {
    id: 'cf270',
    slug: 'cf270-bus-ac',
    name: 'CF270 Bus Air Conditioner',
    model: 'CF270',
    vehicleType: 'Full Size Bus',
    badge: 'Bestseller',
    price: 280000,
    priceDisplay: '₹2,80,000',
    image: '/images/CF-270.png',
    dimensions: '3×5 ft',
    weight: '18 kg',
    capacity: '3 Ton',
    features: [
      'Heavy-duty compressor for Indian roads',
      'Corrosion-resistant aluminium body',
      'Energy-efficient cooling system',
      'Easy rooftop installation',
      'Pan-India spare parts availability',
    ],
    description:
      'The CF270 is our flagship full-size bus air conditioner. Built for durability under India\'s extreme heat and road conditions.',
    longDescription: `The Clima Fredo CF270 Bus Air Conditioner is the most popular choice among fleet operators, state transport undertakings, and private bus operators across India. Engineered with over 30 years of manufacturing expertise, the CF270 delivers consistent, powerful cooling even in extreme summer conditions reaching 45°C+.

Designed specifically for full-size buses with seating capacity of 40–55 passengers, the CF270 utilizes a heavy-duty rotary compressor that maintains optimal cooling performance throughout long intercity routes. The aluminium-alloy body resists corrosion from monsoon humidity and road chemicals, ensuring a service life of 8–12 years with proper maintenance.

The rooftop mounting design minimizes interior space usage while maximizing airflow distribution through the cabin. Installation is straightforward with a standard roof cut-out template, and our technical team provides on-site commissioning support across Maharashtra and neighboring states.

Spare parts for the CF270 are stocked at our Kalyan facility and can be dispatched within 24 hours to anywhere in India, minimizing fleet downtime.`,
    specs: [
      { label: 'Model', value: 'CF270' },
      { label: 'Cooling Capacity', value: '3 Ton (36,000 BTU/hr)' },
      { label: 'Dimensions', value: '3 ft × 5 ft (0.91m × 1.52m)' },
      { label: 'Weight', value: '18 kg' },
      { label: 'Power Supply', value: '415V, 3-Phase, 50Hz' },
      { label: 'Compressor Type', value: 'Heavy-duty Rotary' },
      { label: 'Refrigerant', value: 'R-22 / R-410A' },
      { label: 'Suitable For', value: '40–55 Seater Full Size Bus' },
      { label: 'Warranty', value: '1 Year Compressor' },
      { label: 'Price', value: '₹2,80,000 + GST' },
    ],
  },
  {
    id: 'cf340',
    slug: 'cf340-bus-ac',
    name: 'CF340 Bus AC Unit',
    model: 'CF-340',
    vehicleType: 'Full Size Bus',
    badge: 'Heavy Duty',
    price: 275000,
    priceDisplay: '₹2,75,000',
    image: '/images/cf340.png',
    dimensions: '4×6 ft',
    weight: '12 kg',
    capacity: '3.5 Ton',
    features: [
      'Extra-large 4×6 ft form factor',
      'Lightweight 12kg design',
      'Dual-zone airflow control',
      'Stainless steel chassis',
      'Suitable for sleeper coaches',
    ],
    description:
      'The CF-340 is our largest rooftop unit, ideal for luxury coaches and sleeper buses requiring premium cooling.',
    longDescription: `The Clima Fredo CF-340 Bus AC Unit is the go-to solution for luxury tourist coaches, sleeper buses, and Volvo-style vehicles that demand superior cooling performance with a larger footprint. With a 4×6 ft rooftop profile, the CF-340 accommodates a larger coil surface area for faster cool-down times — critical for air-conditioned luxury travel.

Despite its larger size, the CF-340 surprises operators with its lightweight 12 kg design, achieved through advanced composite materials in the housing. This reduces the structural load on the bus roof while maintaining the rugged durability expected from Clima Fredo products.

The unit supports dual-zone airflow control, allowing separate temperature management for the driver cabin and passenger area — a feature particularly valued by tour operators and corporate bus fleet managers. The stainless steel chassis ensures longevity in coastal regions where salt air accelerates corrosion.`,
    specs: [
      { label: 'Model', value: 'CF-340' },
      { label: 'Cooling Capacity', value: '3.5 Ton (42,000 BTU/hr)' },
      { label: 'Dimensions', value: '4 ft × 6 ft (1.22m × 1.83m)' },
      { label: 'Weight', value: '12 kg' },
      { label: 'Power Supply', value: '415V, 3-Phase, 50Hz' },
      { label: 'Compressor Type', value: 'Scroll Compressor' },
      { label: 'Refrigerant', value: 'R-410A' },
      { label: 'Suitable For', value: 'Luxury Coaches, Sleeper Buses' },
      { label: 'Warranty', value: '1 Year Compressor' },
      { label: 'Price', value: '₹2,75,000 + GST' },
    ],
  },
  {
    id: 'tempo-traveller',
    slug: 'tempo-traveller-ac',
    name: 'Tempo Traveller AC CF-225',
    model: 'CF-225',
    vehicleType: 'Tempo Traveller',
    badge: 'Popular',
    price: 90000,
    priceDisplay: '₹90,000',
    image: '/images/CF225.png',
    dimensions: '4×6 ft',
    weight: '12 kg',
    capacity: '2.25 Ton',
    features: [
      'Compact design for tempo travellers',
      'Low-vibration operation',
      'Quick cool-down for short trips',
      'Compatible with Mahindra & Force vehicles',
      'Energy-efficient inverter option',
    ],
    description:
      'Purpose-built for Mahindra, Force, and similar tempo travellers. The CF-225 provides reliable cooling for 12–16 seater minivans.',
    longDescription: `The Clima Fredo CF-225 Tempo Traveller AC is specifically engineered for the popular 12–16 seater tempo travellers that form the backbone of India's intercity and pilgrimage transport network. Compatible with Mahindra Tourister, Force Traveller, and similar vehicles, the CF-225 has been installed in thousands of units across Gujarat, Rajasthan, Maharashtra, and Uttar Pradesh.

The compact 4×6 ft rooftop profile is designed to maintain vehicle height clearances required in cities and highways. The 12 kg lightweight build ensures the vehicle's load rating is not compromised, maintaining fuel efficiency and tyre life.

The CF-225 features low-vibration compressor mounting that prevents NVH (noise, vibration, harshness) inside the passenger cabin — a critical comfort factor for 6–8 hour pilgrim journeys. The quick cool-down system reaches target temperature within 8–10 minutes of startup, even in peak summer conditions.`,
    specs: [
      { label: 'Model', value: 'CF-225' },
      { label: 'Cooling Capacity', value: '2.25 Ton (27,000 BTU/hr)' },
      { label: 'Dimensions', value: '4 ft × 6 ft (1.22m × 1.83m)' },
      { label: 'Weight', value: '12 kg' },
      { label: 'Power Supply', value: '24V DC / 415V AC' },
      { label: 'Compatible Vehicles', value: 'Mahindra Tourister, Force Traveller' },
      { label: 'Seating Capacity', value: '12–16 Seater' },
      { label: 'Warranty', value: '1 Year' },
      { label: 'Price', value: '₹90,000 + GST' },
    ],
  },
  {
    id: 'ambulance-ac',
    slug: 'ambulance-ac',
    name: 'Ambulance AC CF-100',
    model: 'CF-100',
    vehicleType: 'Ambulance',
    badge: 'Medical Grade',
    price: 80000,
    priceDisplay: '₹80,000',
    image: '/images/CF100.png',
    dimensions: '2×3 ft',
    capacity: '1 Ton',
    features: [
      '4-Star energy rating inverter technology',
      'Medical-grade silent operation',
      'Instant cooling for emergency use',
      'Compact footprint for ambulance bays',
      'EMI/EMC compliant — no interference with medical equipment',
    ],
    description:
      'The CF-100 is specifically designed for ambulances. Inverter technology, 4-Star rated, EMI compliant for use alongside medical equipment.',
    longDescription: `The Clima Fredo CF-100 Ambulance AC is the product of a close collaboration with ambulance fleet operators and emergency services across Maharashtra and Karnataka. Unlike standard vehicle AC units, the CF-100 is designed with medical-grade considerations: ultra-quiet compressor operation to avoid interfering with patient monitoring, and full EMI/EMC compliance to ensure no electromagnetic interference with defibrillators, IV pumps, or cardiac monitors.

The inverter compressor technology achieves a 4-Star energy efficiency rating, significantly reducing the load on the ambulance's alternator and electrical system — crucial for vehicles running extensive medical equipment simultaneously. The compact 2×3 ft footprint fits within standard ambulance roof cutouts without requiring structural modification.

Instant cooling capability means the patient bay reaches comfortable temperature within 5–6 minutes — critical in golden hour emergency scenarios. The CF-100 is currently deployed across government ambulance fleets in Maharashtra, Karnataka, and Telangana.`,
    specs: [
      { label: 'Model', value: 'CF-100' },
      { label: 'Cooling Capacity', value: '1 Ton (12,000 BTU/hr)' },
      { label: 'Compressor Type', value: 'Inverter (Variable Speed)' },
      { label: 'Energy Rating', value: '4-Star BEE Rating' },
      { label: 'EMI Compliance', value: 'CISPR 25 Class 4' },
      { label: 'Power Supply', value: '12V/24V DC' },
      { label: 'Noise Level', value: '< 42 dB(A)' },
      { label: 'Suitable For', value: 'All Standard Ambulance Types' },
      { label: 'Warranty', value: '2 Years Compressor' },
      { label: 'Price', value: '₹80,000 + GST' },
    ],
  },
  {
    id: 'mini-bus',
    slug: 'mini-bus-ac',
    name: 'Mini Bus AC',
    model: 'CF-MB1',
    vehicleType: 'Mini Bus',
    badge: 'Value',
    price: 49500,
    priceDisplay: '₹49,500',
    image: '/images/CF-MB1.png',
    dimensions: '5×3 ft',
    capacity: '2 Ton',
    features: [
      'Ideal for 20–30 seater mini buses',
      'School bus and corporate shuttle ready',
      'Simple installation with bolt-on frame',
      'Low maintenance design',
      'Available in white/grey finish',
    ],
    description:
      'The most cost-effective Clima Fredo unit for 20–30 seater mini buses. Popular with schools, corporates, and state transport feeders.',
    longDescription: `The Clima Fredo Mini Bus AC (Model CF-MB1) represents exceptional value for 20–30 seater mini bus operators. With a competitive price point of ₹49,500, it has become the preferred choice for school bus operators, corporate shuttle providers, and state transport undertakings running feeder services.

The 5×3 ft compact footprint accommodates the shorter roof length of mini buses without compromising cooling capacity. The 2-ton cooling system effectively maintains cabin temperature even with the frequent door openings characteristic of school bus and urban feeder operations.

The bolt-on mounting frame simplifies installation — most experienced mechanics complete the fitting in under 4 hours without requiring specialized tooling. The design prioritizes ease of maintenance, with all serviceable components accessible from a single service panel, reducing downtime during scheduled maintenance.`,
    specs: [
      { label: 'Model', value: 'CF-MB1' },
      { label: 'Cooling Capacity', value: '2 Ton (24,000 BTU/hr)' },
      { label: 'Dimensions', value: '5 ft × 3 ft (1.52m × 0.91m)' },
      { label: 'Power Supply', value: '415V, 3-Phase' },
      { label: 'Suitable For', value: '20–30 Seater Mini Bus' },
      { label: 'Installation', value: 'Bolt-on roof mount' },
      { label: 'Warranty', value: '1 Year' },
      { label: 'Price', value: '₹49,500 + GST' },
    ],
  },
  {
    id: 'force-traveller',
    slug: 'force-traveller-ac',
    name: 'Force Traveller AC',
    model: 'CF-FT25',
    vehicleType: 'Force Traveller',
    badge: 'Specialized',
    price: 47600,
    priceDisplay: '₹47,600',
    image: '/images/CF130.png',
    dimensions: '3×4 ft',
    capacity: '2.5 Ton',
    features: [
      'Purpose-built for Force Traveller chassis',
      '2.5 Ton powerful cooling',
      'OEM-compatible mounting brackets',
      'Vibration-dampened compressor',
      'Suitable for rural and highway use',
    ],
    description:
      'Designed specifically for Force Traveller vehicles. The CF-FT25 provides 2.5 Ton cooling with OEM-compatible mounting for easy fitment.',
    longDescription: `The Clima Fredo Force Traveller AC (Model CF-FT25) is one of India's few AC units purpose-engineered for the Force Traveller platform — a vehicle widely used across tier-2 and tier-3 cities for inter-district transport, rural connectivity, and employee transport.

The OEM-compatible mounting brackets eliminate the need for custom fabrication, allowing fitment at any authorized Force Motors service center or qualified AC shop. The 2.5 Ton cooling capacity is matched to the Force Traveller's 14–17 seater configuration, providing comfortable temperatures even during peak summer travel.

The vibration-dampened compressor mounting is specifically tuned for Force Traveller's chassis frequencies, preventing the resonance issues that can occur with generic AC units installed on this platform. This extends both the AC unit's service life and prevents structural fatigue in the vehicle's roof section.`,
    specs: [
      { label: 'Model', value: 'CF-FT25' },
      { label: 'Cooling Capacity', value: '2.5 Ton (30,000 BTU/hr)' },
      { label: 'Dimensions', value: '3 ft × 4 ft' },
      { label: 'Compatible Vehicle', value: 'Force Traveller (All Variants)' },
      { label: 'Power Supply', value: '24V DC' },
      { label: 'Mounting', value: 'OEM-compatible brackets included' },
      { label: 'Warranty', value: '1 Year' },
      { label: 'Price', value: '₹47,600 + GST' },
    ],
  },
  {
    id: '2-ton-bus',
    slug: '2-ton-bus-ac',
    name: '2 Ton Bus AC',
    model: 'CF-2T',
    vehicleType: 'Standard Bus',
    badge: 'Inverter',
    price: 56000,
    priceDisplay: '₹56,000',
    image: '/images/CF-2T.png',
    dimensions: '3×4 ft',
    capacity: '2 Ton',
    features: [
      'Inverter compressor technology',
      'Variable speed for fuel savings',
      '2 Ton capacity for mid-size buses',
      'Suitable for 30–40 seater coaches',
      'Auto-restart after power failure',
    ],
    description:
      'The CF-2T combines inverter efficiency with proven 2 Ton cooling for 30–40 seater standard buses. Auto-restart protects against power surges.',
    longDescription: `The Clima Fredo 2 Ton Bus AC (Model CF-2T) bridges the gap between compact tempo AC units and full-size bus systems. At ₹56,000, it offers the advanced inverter compressor technology typically found in premium units, making it an outstanding value proposition for 30–40 seater standard bus operators.

The variable-speed inverter compressor automatically adjusts its output based on the cooling demand, consuming up to 30% less fuel compared to fixed-speed compressors. For buses covering 300–500 km daily routes, this translates to significant annual fuel cost savings that can offset the AC unit's cost within 2–3 years.

The auto-restart feature protects the compressor from damage during sudden power interruptions — a common occurrence on Indian roads where generator sets may fluctuate. The system safely resumes operation with a 3-minute delay after power restoration, preventing compressor damage.`,
    specs: [
      { label: 'Model', value: 'CF-2T' },
      { label: 'Cooling Capacity', value: '2 Ton (24,000 BTU/hr)' },
      { label: 'Compressor Type', value: 'Inverter (Variable Speed)' },
      { label: 'Dimensions', value: '3 ft × 4 ft' },
      { label: 'Power Supply', value: '415V, 3-Phase' },
      { label: 'Suitable For', value: '30–40 Seater Standard Bus' },
      { label: 'Auto-Restart', value: 'Yes (3-min delay)' },
      { label: 'Warranty', value: '1 Year Compressor' },
      { label: 'Price', value: '₹56,000 + GST' },
    ],
  },
  
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
