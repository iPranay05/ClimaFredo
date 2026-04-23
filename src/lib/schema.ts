export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Clima Fredo Private Limited',
  description:
    'Manufacturer and supplier of bus air conditioning units for commercial vehicles since 1993',
  foundingDate: '1993',
  url: 'https://www.climafredo.com',
  telephone: '+919821340883',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shop No 5, Prayag Colony, Kailash Nagar, Katemanivali, Hanuman Nagar, Thane',
    addressLocality: 'Kalyan',
    addressRegion: 'Maharashtra',
    postalCode: '421306',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '19.2813',
    longitude: '73.0587',
  },
  openingHours: 'Mo-Sa 09:00-18:00',
  priceRange: '₹₹',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.3',
    reviewCount: '10',
  },
};

export const productSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Clima Fredo CF270 Bus Air Conditioner',
    description:
      'Heavy-duty rooftop bus air conditioner for full-size buses. 3x5 feet dimensions, white & black finish.',
    brand: { '@type': 'Brand', name: 'Clima Fredo' },
    model: 'CF270',
    offers: {
      '@type': 'Offer',
      price: '280000',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'Clima Fredo Private Limited' },
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Clima Fredo CF340 Bus AC Unit',
    description: 'Heavy-duty bus AC for full size buses. 4x6 feet, 12kg, rugged build.',
    brand: { '@type': 'Brand', name: 'Clima Fredo' },
    model: 'CF-340',
    offers: {
      '@type': 'Offer',
      price: '275000',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'Clima Fredo Private Limited' },
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Clima Fredo CF-225 Tempo Traveller AC',
    description: 'Compact AC unit for tempo travellers. 4x6 feet, 12kg, ideal for minivans.',
    brand: { '@type': 'Brand', name: 'Clima Fredo' },
    model: 'CF-225',
    offers: {
      '@type': 'Offer',
      price: '90000',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'Clima Fredo Private Limited' },
    },
  },
];

export function generateProductSchema(product: {
  name: string;
  description: string;
  model: string;
  price: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    brand: { '@type': 'Brand', name: 'Clima Fredo' },
    model: product.model,
    offers: {
      '@type': 'Offer',
      price: product.price.toString(),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'Clima Fredo Private Limited' },
    },
  };
}
