/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Booking, Review } from './types';

export const SERVICES: Service[] = [
  // --- HAIR SERVICES ---
  {
    id: 'h1',
    name: 'Couture Balayage & Olaplex Treatment',
    category: 'hair',
    price: 8500,
    duration: '180 mins',
    description: 'Custom sun-kissed hand-painted balayage tailored to your hair movement, combined with full Olaplex multi-step bond rebuilding to ensure absolute strand strength and pristine shine.',
    tier: 'Signature',
    benefits: ['Bespoke multi-tone dimension', 'Bond-building hair integrity restoration', 'Signature blowdry and wave style', 'Post-service color maintenance guide']
  },
  {
    id: 'h2',
    name: 'Caviar Hair Hydration & Keratin Infusion',
    category: 'hair',
    price: 6000,
    duration: '120 mins',
    description: 'A luxurious deep-conditioning therapy using premium caviar extract and botanical keratin to repair cuticle damage, eliminate frizz, and shield hair from environmental heat.',
    tier: 'Luxury',
    benefits: ['Intense hydration locks', 'Over 85% reduced frizz & flyaways', 'Rich velvet softness', 'Results lasting up to 12 weeks']
  },
  {
    id: 'h3',
    name: 'The Editorial Blowout & Scissor Art',
    category: 'hair',
    price: 2500,
    duration: '60 mins',
    description: 'Precision runway haircut designed to enhance facial features, paired with an elegant double-brush volume blowout and scalp detoxifying massage.',
    tier: 'Premium',
    benefits: ['Bespoke master styling cut', 'Stimulating lavender scalp massage', 'Volume and bouncy silhouette', 'Sheen gloss finish spray']
  },
  {
    id: 'h4',
    name: 'Bridal Couture Hair Styling',
    category: 'hair',
    price: 7500,
    duration: '90 mins',
    description: 'The defining look for your special day. Whether intricate braided updos, cascading soft beach waves, or sleek chignons, matched with a pre-consultation veil fitting.',
    tier: 'Signature',
    benefits: ['Pre-wedding design rehearsal options', 'Secure veil and accessory placement', '24-hour hold weather-resistant design', 'Complimentary trial touch-up kit']
  },

  // --- NAIL SERVICES ---
  {
    id: 'n1',
    name: 'Parisian Gel Extensions & Custom Chrome Art',
    category: 'nails',
    price: 3500,
    duration: '90 mins',
    description: 'Flawless sculpting extensions using superior non-toxic gel, decorated with exquisite chrome powders, hand-layered design details, and top-tier glossy sealing.',
    tier: 'Signature',
    benefits: ['Completely customized length and shape', 'Intricately drafted premium nail art', 'Non-chipping wear up to 4 weeks', 'Cuticle luxury oil and hand cream massage']
  },
  {
    id: 'n2',
    name: 'Botanical Manicure & Collagen Infusion',
    category: 'nails',
    price: 1800,
    duration: '45 mins',
    description: 'Reinvigorating hand soak, thorough cuticle detailing, gentle sugar-cane organic scrub, followed by organic collagen glove treatment and soft nourishing hand-to-elbow massage.',
    tier: 'Premium',
    benefits: ['Natural nail plate strengthening', 'Deep cellular hydration treatment', 'Warm herbal towel therapy', 'Rich toxin-free regular or gel polish']
  },
  {
    id: 'n3',
    name: 'Hot Stone Lavender Wellness Pedicure',
    category: 'nails',
    price: 2800,
    duration: '60 mins',
    description: 'Relax your senses with a lavender organic bath, structural calloused therapy, sea salt peeling, hot volcanic basalt stone massage, and structural nail restructuring.',
    tier: 'Luxury',
    benefits: ['Volcanic stone stimulation for feet', 'Reduces muscle tension & swelling', 'Deep organic skin hydration', 'Premium slow-dry color longevity coating']
  },

  // --- MAKEUP SERVICES ---
  {
    id: 'm1',
    name: 'Red Carpet HD Airbrush Makeup',
    category: 'makeup',
    price: 5500,
    duration: '75 mins',
    description: 'High-definition flawless airbrush application ideal for photography. Imparts a luxurious satin skin texture that looks beautiful in person and under studio camera lighting.',
    tier: 'Luxury',
    benefits: ['Weightless, sweatproof 16-hour wear', 'Ultra-blended natural skin filter finish', 'Individual mink-touch luxury lashes', 'Full lip contouring design']
  },
  {
    id: 'm2',
    name: 'Signature Royal Bridal Makeup Look',
    category: 'makeup',
    price: 12000,
    duration: '120 mins',
    description: 'The ultimate royal bridal transformation. Customized completely to complement your jewelry and attire with premium international brand cosmetics, gold-leaf accents, and lash extensions.',
    tier: 'Signature',
    benefits: ['Premium makeup trial session included', 'Swarovski custom crystal skin accents optional', 'Tears-resistant lock technology', 'Matte or glassy hydration base design']
  },
  {
    id: 'm3',
    name: 'Sunset Glow Soft Glam Experience',
    category: 'makeup',
    price: 3000,
    duration: '45 mins',
    description: 'Effortless luminous beauty styling focusing on dewy radiant skin, natural soft gold eyes, brushed fluffy brows, and a luxurious moisturizing nude lip.',
    tier: 'Premium',
    benefits: ['Quick, effortless chic beauty', 'Luminous cream highlighters', 'Natural feather lashes', 'Perfect for evening dates or brunch events']
  },

  // --- PACKAGES ---
  {
    id: 'p1',
    name: 'The Ultimate Studio Radiance Suite',
    category: 'packages',
    price: 15000,
    duration: '240 mins',
    description: 'A unified full body glow-up. Includes the Caviar Hair Hydration Treatment, Hot Stone Lavender Pedicure, Parisian Gel Extensions with Nail Art, and our elegant Sunset Glow Soft Glam.',
    tier: 'Signature',
    benefits: ['Comprehensive full-body pampering', 'Coordinated styling timeline', 'Charcuterie board and rose water refreshment', '15% savings compared to individual booking']
  },
  {
    id: 'p2',
    name: 'VIP Red Carpet Prep Session',
    category: 'packages',
    price: 7500,
    duration: '120 mins',
    description: 'Ideal preparation for grand events. Includes the Editorial Volume Blowout, Botanical Collagen Manicure, and Red Carpet HD Airbrush Makeup, scheduled together.',
    tier: 'Luxury',
    benefits: ['Flawless matching look', 'Rapid dual-stylist application', 'Special glass of bubbly or detox green tea', 'Express priority check-in service']
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b-001',
    clientName: 'Priya Sharma',
    clientEmail: 'priya.sharma@gmail.com',
    clientPhone: '09876543210',
    serviceId: 'h1',
    serviceName: 'Couture Balayage & Olaplex Treatment',
    serviceCategory: 'Hair',
    date: '2026-06-21',
    time: '10:00',
    notes: 'Would love some warm golden tones for my hair. Excited for my first appointment here!',
    status: 'Confirmed',
    totalPrice: 8500,
    createdAt: '2026-06-19T14:30:00Z'
  },
  {
    id: 'b-002',
    clientName: 'Ananya Reddy',
    clientEmail: 'ananya.reddy@yahoo.com',
    clientPhone: '08341052140',
    serviceId: 'm1',
    serviceName: 'Red Carpet HD Airbrush Makeup',
    serviceCategory: 'Makeup',
    date: '2026-06-21',
    time: '14:30',
    notes: 'Attending a major gala event in Hyderabad in the evening. Please keep the base dewy but long-lasting.',
    status: 'Pending',
    totalPrice: 5500,
    createdAt: '2026-06-20T09:15:00Z'
  },
  {
    id: 'b-003',
    clientName: 'Meera Rao',
    clientEmail: 'meera.rao@outlook.com',
    clientPhone: '07039401920',
    serviceId: 'n1',
    serviceName: 'Parisian Gel Extensions & Custom Chrome Art',
    serviceCategory: 'Nails',
    date: '2026-06-22',
    time: '11:00',
    notes: 'Want a custom French manicure chrome top coat if possible!',
    status: 'Confirmed',
    totalPrice: 3500,
    createdAt: '2026-06-20T11:45:00Z'
  },
  {
    id: 'b-004',
    clientName: 'Shalini Gupta',
    clientEmail: 'shalini.g@gmail.com',
    clientPhone: '09123456789',
    serviceId: 'p2',
    serviceName: 'VIP Red Carpet Prep Session',
    serviceCategory: 'Packages',
    date: '2026-06-19',
    time: '15:00',
    notes: 'Pre-event grooming. Loved the experience!',
    status: 'Completed',
    totalPrice: 7500,
    createdAt: '2026-06-18T10:00:00Z'
  },
  {
    id: 'b-005',
    clientName: 'Kavitha Patel',
    clientEmail: 'kavitha.patel@gmail.com',
    clientPhone: '08405060708',
    serviceId: 'h3',
    serviceName: 'The Editorial Blowout & Scissor Art',
    serviceCategory: 'Hair',
    date: '2026-06-20',
    time: '13:00',
    notes: 'Just need hair split ends removed and a luxury hair washed setup.',
    status: 'Completed',
    totalPrice: 2500,
    createdAt: '2026-06-19T16:20:00Z'
  },
  {
    id: 'b-006',
    clientName: 'Anushka Sen',
    clientEmail: 'anushka.s@gmail.com',
    clientPhone: '07434521199',
    serviceId: 'n3',
    serviceName: 'Hot Stone Lavender Wellness Pedicure',
    serviceCategory: 'Nails',
    date: '2026-06-23',
    time: '16:00',
    notes: 'Needs heavy massage for stiff arches.',
    status: 'Pending',
    totalPrice: 2800,
    createdAt: '2026-06-20T18:30:00Z'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r-001',
    clientName: 'Deepa Krishnan',
    rating: 5,
    comment: 'The balayage done here is absolutely world-class! They treat your hair with so much caution. The premium champagne lounge ambiance is extremely elegant. Best salon in Hyderabad!',
    serviceCategory: 'Hair',
    date: '2026-06-18',
    reply: 'Thank you so much Deepa! We love crafting custom color tones for our beautiful clients.',
    approved: true
  },
  {
    id: 'r-002',
    clientName: 'Aishwarya Jain',
    rating: 5,
    comment: 'Exceptional precision on nail extension chrome nail art! I have gotten so many compliments on my hands. Highly recommend trying out their customized manicures.',
    serviceCategory: 'Nails',
    date: '2026-06-17',
    reply: 'We are thrilled you loved your chrome artwork, Aishwarya! Hope to style your nails again soon.',
    approved: true
  },
  {
    id: 'r-003',
    clientName: 'Sunita Naidu',
    rating: 5,
    comment: 'Booked the Bridal Suite package for my engagement ceremony. The Airbrush makeup base was completely magical and held up brilliantly under the spotlights. Thank you to the wonderful team!',
    serviceCategory: 'Makeup',
    date: '2026-06-15',
    reply: 'Congratulations on your engagement, Sunita! It was our absolute honor to be a part of your celebrations.',
    approved: true
  },
  {
    id: 'r-004',
    clientName: 'Rhea Kapoor',
    rating: 4,
    comment: 'Very professional, clean, and truly premium beauty experience. The lavender scalp massage was so deeply relaxing that I nearly fell asleep. A solid boutique spot!',
    serviceCategory: 'All-in-One',
    date: '2026-06-14',
    reply: 'Thank you Rhea! We are glad you enjoyed the soothing treatment.',
    approved: true
  }
];

export const SALON_PORTFOLIO = [
  {
    id: 'port-1',
    title: 'Warm Honey Balayage & Silk Polish',
    category: 'Hair',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'port-2',
    title: 'Princess Chrome Gel Extensions',
    category: 'Nails',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'port-3',
    title: 'Gilded Glam Bridal Editorial',
    category: 'Makeup',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'port-4',
    title: 'Editorial Bob & Gloss Volume Blowout',
    category: 'Hair',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'port-5',
    title: 'Hydrating Botanical Spa Pedicure Treatment',
    category: 'Nails',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'port-6',
    title: 'Golden Sunset Dewy Party Glam',
    category: 'Makeup',
    image: 'https://images.unsplash.com/photo-1487412947147-5ce590add2ed?auto=format&fit=crop&q=80&w=800'
  }
];
