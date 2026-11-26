// The four shop models. Shops, products, prices, brands, reviews and contact details are made up for the prototype.
// Product photos are free-to-use images from Unsplash (https://unsplash.com/license), credited in each shop's footer.
// Phones and gadgets are drawn in code and use made-up brand names.

export type Extra = 'variants' | 'grocery' | 'compare' | 'furniture';
export type Photo = { id: string; by: string };
export type GadgetKind = 'phone' | 'buds' | 'watch' | 'charger' | 'speaker';

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  mrp?: number;
  photo?: Photo;
  gadget?: { kind: GadgetKind; colors: [string, string] };
  desc: string;
  details: string[];
  tag?: string;
  rating: number;
  reviews: number;
  sizes?: string[];
  colors?: { name: string; hex: string }[];
  variants?: { label: string; price: number; mrp?: number }[];
  specs?: Record<string, string>;
  dims?: { w: number; d: number; h: number };
};

export type Theme = {
  bg: string; text: string; muted: string; accent: string; accentText: string;
  card: string; line: string; soft: string; display: string; dark?: boolean;
};

export type Shop = {
  slug: string;
  kind: string;
  usedBy: string;
  special: string;
  extra: Extra;
  name: string;
  tagline: string;
  offer: string;
  hero: { title: string; text: string; photo?: Photo; cta: string };
  theme: Theme;
  categories: string[];
  products: Product[];
  perks: { t: string; d: string }[];
  delivery: { freeAbove: number; fee: number; pickup: boolean };
  reviews: { text: string; name: string; stars: number }[];
  store: { area: string; city: string; phone: string; hours: string };
};

export const photoUrl = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
export const creditUrl = (by: string) => `https://unsplash.com/@${by}?utm_source=trinity_shop_prototype&utm_medium=referral`;
export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const P = (id: string, by: string): Photo => ({ id, by });

const KURTI_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const SHOPS: Shop[] = [
  /* ------------------------------------------------------------------ BOUTIQUE */
  {
    slug: 'boutique',
    kind: 'Clothing boutique',
    usedBy: 'Saree and dress boutiques, fashion stores, jewellery and footwear shops',
    special: 'Sizes and colours, a size guide, a wishlist and "Ask on WhatsApp"',
    extra: 'variants',
    name: 'Kavya Boutique',
    tagline: 'Handpicked sarees and kurtis from weavers across South India.',
    offer: 'Festive offer: free shipping across India on orders above ₹1,999',
    hero: { title: 'Sarees that feel like an occasion.', text: 'Silk, cotton and georgette sarees, kurti sets and dresses, handpicked in our Guntur store and delivered across India.', photo: P('1779470703519-05af825e87cd', 'msounak_'), cta: 'Shop the collection' },
    theme: { bg: '#FFF8F3', text: '#2B1620', muted: '#6E5562', accent: '#9D174D', accentText: '#FFFFFF', card: '#FFFFFF', line: '#F1DFE3', soft: '#FBEDEF', display: '"Playfair Display", Georgia, serif' },
    categories: ['Sarees', 'Kurtis & sets', 'Dresses'],
    products: [
      { id: 'kanchi-silk-pink', name: 'Kanchi-style silk saree', category: 'Sarees', price: 8499, mrp: 9999, photo: P('1617627143750-d86bc21e42bb', 'sabesh'), desc: 'Rich pink and orange silk with a contrast zari border. Comes with an unstitched blouse piece.', details: ['Silk blend, 6.2 m with blouse', 'Dry clean only', 'Ships in 2 days'], tag: 'Bestseller', rating: 4.8, reviews: 126, sizes: ['Free size'], colors: [{ name: 'Pink & orange', hex: '#E0457B' }, { name: 'Maroon & gold', hex: '#7F1D1D' }] },
      { id: 'soft-silk-green', name: 'Soft silk saree, emerald', category: 'Sarees', price: 5999, photo: P('1679006831648-7c9ea12e5807', 'sabesh'), desc: 'Lightweight soft silk that drapes beautifully. Perfect for weddings and festivals.', details: ['Soft silk, 6.2 m with blouse', 'Gentle hand wash or dry clean'], rating: 4.7, reviews: 84, sizes: ['Free size'], colors: [{ name: 'Emerald', hex: '#047857' }, { name: 'Bottle green', hex: '#14532D' }] },
      { id: 'zari-purple', name: 'Purple zari saree', category: 'Sarees', price: 6799, photo: P('1641699862936-be9f49b1c38d', 'bfruitsia'), desc: 'Deep purple with gold zari work all over the pallu.', details: ['Art silk with zari, 6.2 m with blouse', 'Dry clean only'], tag: 'New', rating: 4.6, reviews: 31, sizes: ['Free size'], colors: [{ name: 'Purple', hex: '#6B21A8' }] },
      { id: 'cotton-silk-red', name: 'Cotton silk saree, red & brown', category: 'Sarees', price: 3499, photo: P('1610030469983-98e550d6193c', 'bulbul252'), desc: 'Breathable cotton silk for daily and office wear.', details: ['Cotton silk, 6.2 m with blouse', 'Machine wash cold'], rating: 4.5, reviews: 58, sizes: ['Free size'], colors: [{ name: 'Red & brown', hex: '#B91C1C' }] },
      { id: 'georgette-print', name: 'Printed georgette saree', category: 'Sarees', price: 2299, mrp: 2899, photo: P('1727430228383-aa1fb59db8bf', 'shades_by_43'), desc: 'Easy-drape georgette with a soft floral print.', details: ['Georgette, 5.5 m with blouse', 'Machine wash cold'], rating: 4.4, reviews: 47, sizes: ['Free size'], colors: [{ name: 'Multicolour', hex: '#F59E0B' }] },
      { id: 'kurta-set-red', name: 'Embroidered kurta set, red', category: 'Kurtis & sets', price: 2799, photo: P('1759840278361-f1adc75529a1', 'sjpaul'), desc: 'Kurta, pants and dupatta with hand embroidery at the neck.', details: ['Rayon blend', '3-piece set', 'Machine wash cold'], tag: 'Bestseller', rating: 4.7, reviews: 203, sizes: KURTI_SIZES, colors: [{ name: 'Red', hex: '#DC2626' }, { name: 'Mustard', hex: '#CA8A04' }] },
      { id: 'kurta-navy-floral', name: 'Floral kurta set, navy', category: 'Kurtis & sets', price: 1899, photo: P('1766994063823-ed214f883548', 'imanaindia'), desc: 'Everyday cotton kurta with matching pants.', details: ['100% cotton', '2-piece set', 'Machine wash'], rating: 4.6, reviews: 142, sizes: KURTI_SIZES, colors: [{ name: 'Navy', hex: '#1E3A8A' }] },
      { id: 'coord-print', name: 'Printed co-ord set', category: 'Kurtis & sets', price: 1599, photo: P('1769063382610-6be8acb7552f', 'imanaindia'), desc: 'Relaxed-fit top and pants in a block print.', details: ['Cotton', '2-piece set'], tag: 'New', rating: 4.5, reviews: 22, sizes: KURTI_SIZES, colors: [{ name: 'Indigo', hex: '#3730A3' }, { name: 'Rust', hex: '#C2410C' }] },
      { id: 'dress-maroon', name: 'Bell-sleeve dress, maroon', category: 'Dresses', price: 2199, photo: P('1763559046515-1b98e82bc6d4', 'imanaindia'), desc: 'Flowy ankle-length dress with bell sleeves.', details: ['Viscose', 'Hand wash'], rating: 4.6, reviews: 39, sizes: KURTI_SIZES, colors: [{ name: 'Maroon', hex: '#7F1D1D' }] },
      { id: 'dress-floral', name: 'Floral maxi dress', category: 'Dresses', price: 1799, photo: P('1604436607823-d721dfe2df46', 'abdullah_photography'), desc: 'White and blue floral print, perfect for summer.', details: ['Cotton blend', 'Machine wash'], rating: 4.4, reviews: 51, sizes: KURTI_SIZES, colors: [{ name: 'White & blue', hex: '#3B82F6' }] },
    ],
    perks: [{ t: 'Free shipping', d: 'On orders above ₹1,999' }, { t: 'Easy exchange', d: 'Within 7 days' }, { t: 'Cash on delivery', d: 'Across India' }, { t: 'Video call shopping', d: 'See sarees live' }],
    delivery: { freeAbove: 1999, fee: 99, pickup: true },
    reviews: [
      { text: 'The silk saree looked even better in person. Packed beautifully.', name: 'Swathi R., Hyderabad', stars: 5 },
      { text: 'Asked about the blouse on WhatsApp and got a reply in minutes.', name: 'Lakshmi P., Chennai', stars: 5 },
      { text: 'Kurta fit was perfect thanks to the size guide.', name: 'Divya K., Guntur', stars: 4 },
    ],
    store: { area: 'Brodipet', city: 'Guntur', phone: '+91 90000 00021', hours: 'Mon – Sat, 10 am – 9 pm · Sun, 11 am – 7 pm' },
  },

  /* ------------------------------------------------------------------ GROCERY */
  {
    slug: 'grocery',
    kind: 'Grocery & supermarket',
    usedBy: 'Supermarkets, kirana stores, organic shops, fruit & vegetable sellers',
    special: 'Pick a pack size, add from the grid, free-delivery progress and delivery slots',
    extra: 'grocery',
    name: 'FreshCart Mart',
    tagline: 'Fresh vegetables, fruits and daily staples. Delivered the same day.',
    offer: 'Free delivery on orders above ₹299 · Same-day slots till 8 pm',
    hero: { title: 'Fresh from the market, at your door today.', text: 'Order vegetables, fruits and staples online from your neighbourhood store. Pick a delivery slot that suits you.', photo: P('1550989460-0adf9ea622e2', 'thomasble'), cta: 'Start shopping' },
    theme: { bg: '#F7FBF4', text: '#14261A', muted: '#52645A', accent: '#15803D', accentText: '#FFFFFF', card: '#FFFFFF', line: '#DDE9DA', soft: '#EAF4E6', display: '"Fraunces", Georgia, serif' },
    categories: ['Vegetables', 'Fruits', 'Staples'],
    products: [
      { id: 'tomato', name: 'Tomato', category: 'Vegetables', price: 22, photo: P('1615486171815-2611a6e3cd02', 'mockupgraphics'), desc: 'Firm, ripe local tomatoes.', details: ['Sourced daily from local farms'], rating: 4.5, reviews: 312, variants: [{ label: '500 g', price: 22 }, { label: '1 kg', price: 40 }] },
      { id: 'potato', name: 'Potato', category: 'Vegetables', price: 35, photo: P('1651821322744-73ee50bf4046', 'andoyc'), desc: 'All-purpose potatoes.', details: ['Store in a cool, dry place'], rating: 4.6, reviews: 280, variants: [{ label: '1 kg', price: 35 }, { label: '2 kg', price: 66, mrp: 70 }] },
      { id: 'broccoli', name: 'Broccoli', category: 'Vegetables', price: 65, photo: P('1615485021022-dec8994adeba', 'mockupgraphics'), desc: 'Fresh green broccoli head.', details: ['About 300 g per piece'], rating: 4.3, reviews: 64, variants: [{ label: '1 pc', price: 65 }] },
      { id: 'cucumber', name: 'Cucumber', category: 'Vegetables', price: 25, photo: P('1583118208563-1654aa5caa31', 'mockupgraphics'), desc: 'Crisp and cool.', details: ['Great for salads and raita'], rating: 4.4, reviews: 120, variants: [{ label: '500 g', price: 25 }, { label: '1 kg', price: 46 }] },
      { id: 'brinjal', name: 'Brinjal (long)', category: 'Vegetables', price: 28, photo: P('1615484477201-9f4953340fab', 'mockupgraphics'), desc: 'Tender long brinjal for curries and fry.', details: ['Sold by weight'], rating: 4.4, reviews: 190, variants: [{ label: '500 g', price: 28 }, { label: '1 kg', price: 52 }] },
      { id: 'carrot', name: 'Carrot', category: 'Vegetables', price: 30, photo: P('1556934776-9ce92a5ce665', 'sofiameli'), desc: 'Sweet, crunchy carrots.', details: ['Ooty carrots when in season'], rating: 4.5, reviews: 98, variants: [{ label: '500 g', price: 30 }, { label: '1 kg', price: 56 }] },
      { id: 'pumpkin', name: 'Yellow pumpkin', category: 'Vegetables', price: 38, photo: P('1615485020845-601a6d2971a5', 'mockupgraphics'), desc: 'For sambar and halwa.', details: ['Cut pieces, about 1 kg'], rating: 4.2, reviews: 35, variants: [{ label: '1 kg', price: 38 }] },
      { id: 'apple', name: 'Shimla apple', category: 'Fruits', price: 129, photo: P('1677555024403-18e83b111b5d', 'ann_integra'), desc: 'Crisp, juicy red apples.', details: ['4 pieces, about 600 g'], tag: 'In season', rating: 4.6, reviews: 150, variants: [{ label: '4 pcs', price: 129 }, { label: '1 kg', price: 199, mrp: 220 }] },
      { id: 'orange', name: 'Nagpur orange', category: 'Fruits', price: 89, photo: P('1645378193840-f4a90003285d', 'abdullahnazeer'), desc: 'Sweet and tangy.', details: ['Rich in vitamin C'], rating: 4.5, reviews: 88, variants: [{ label: '1 kg', price: 89 }] },
      { id: 'pineapple', name: 'Pineapple', category: 'Fruits', price: 79, photo: P('1477370795277-0c4a53692ce2', 'pineapple'), desc: 'Ripe and ready to eat.', details: ['1 piece, about 1 kg'], rating: 4.4, reviews: 41, variants: [{ label: '1 pc', price: 79 }] },
      { id: 'strawberry', name: 'Strawberries', category: 'Fruits', price: 99, photo: P('1708100769120-015acf75bcc1', '12tones'), desc: 'Mahabaleshwar strawberries.', details: ['200 g box'], tag: 'Limited', rating: 4.3, reviews: 27, variants: [{ label: '200 g', price: 99 }] },
      { id: 'lemon', name: 'Lemon', category: 'Fruits', price: 30, photo: P('1583118289889-f9e5ee78c82a', 'mockupgraphics'), desc: 'Juicy lemons.', details: ['6 pieces'], rating: 4.6, reviews: 210, variants: [{ label: '6 pcs', price: 30 }] },
      { id: 'rice', name: 'Sona masoori rice', category: 'Staples', price: 349, photo: P('1646980990815-1e97d5ee932f', 'inkiipow'), desc: 'Aged, raw sona masoori.', details: ['Aged 12 months', 'Ideal for everyday meals'], tag: 'Bestseller', rating: 4.7, reviews: 420, variants: [{ label: '5 kg', price: 349 }, { label: '10 kg', price: 679, mrp: 698 }, { label: '25 kg', price: 1599, mrp: 1745 }] },
      { id: 'toor-dal', name: 'Toor dal', category: 'Staples', price: 89, photo: P('1615485290628-c5033c657a8c', 'mockupgraphics'), desc: 'Unpolished toor dal.', details: ['Cooks soft and creamy'], rating: 4.6, reviews: 175, variants: [{ label: '500 g', price: 89 }, { label: '1 kg', price: 169 }] },
      { id: 'garam-masala', name: 'Whole garam masala', category: 'Staples', price: 79, photo: P('1581600140682-d4e68c8cde32', 'marionb_photography'), desc: 'Cloves, cardamom, cinnamon and bay leaf.', details: ['100 g pack'], rating: 4.5, reviews: 60, variants: [{ label: '100 g', price: 79 }] },
    ],
    perks: [{ t: 'Same-day delivery', d: 'Slots till 8 pm' }, { t: 'Free delivery', d: 'Above ₹299' }, { t: 'Fresh guarantee', d: 'Not happy? We replace it' }, { t: 'UPI or cash', d: 'Pay on delivery' }],
    delivery: { freeAbove: 299, fee: 25, pickup: true },
    reviews: [
      { text: 'Vegetables are fresher than the big apps, and the slot timing is always right.', name: 'Ramya, Kukatpally', stars: 5 },
      { text: 'I order rice and dal every month. So easy.', name: 'Prakash, KPHB', stars: 5 },
      { text: 'Strawberries sell out fast. Wish they had more!', name: 'Nisha, Miyapur', stars: 4 },
    ],
    store: { area: 'Kukatpally', city: 'Hyderabad', phone: '+91 90000 00022', hours: 'Every day, 7 am – 10 pm' },
  },

  /* ------------------------------------------------------------------ MOBILES */
  {
    slug: 'mobiles',
    kind: 'Mobile & electronics shop',
    usedBy: 'Mobile shops, electronics and appliance stores, computer shops',
    special: 'Compare up to 3 phones side by side, storage options and an EMI calculator',
    extra: 'compare',
    name: 'Signal Mobiles',
    tagline: 'New phones, accessories and honest advice. Since 2012.',
    offer: 'No-cost EMI on phones above ₹10,000 · Free tempered glass with every phone',
    hero: { title: 'Find the right phone, not the most expensive one.', text: 'Compare phones side by side, check the monthly EMI and pick it up from our store or get it delivered in Vizag.', cta: 'Compare phones' },
    theme: { bg: '#F5F7FB', text: '#0F172A', muted: '#475569', accent: '#2563EB', accentText: '#FFFFFF', card: '#FFFFFF', line: '#E2E8F0', soft: '#EEF2FF', display: '"Space Grotesk", Inter, sans-serif' },
    categories: ['Phones', 'Accessories'],
    products: [
      { id: 'aero-x5', name: 'Aero X5', category: 'Phones', price: 17999, mrp: 19999, gadget: { kind: 'phone', colors: ['#2563EB', '#22D3EE'] }, desc: 'All-rounder with a bright display and a battery that lasts two days.', details: ['1 year brand warranty', 'Charger in the box'], tag: 'Bestseller', rating: 4.5, reviews: 312, colors: [{ name: 'Ocean blue', hex: '#2563EB' }, { name: 'Graphite', hex: '#334155' }], variants: [{ label: '8 GB + 128 GB', price: 17999, mrp: 19999 }, { label: '8 GB + 256 GB', price: 19999, mrp: 21999 }], specs: { Display: '6.7" AMOLED, 120 Hz', Processor: 'Octa-core 2.4 GHz', 'Rear camera': '50 MP + 8 MP', 'Front camera': '16 MP', Battery: '5,500 mAh', Charging: '45 W', '5G': 'Yes' } },
      { id: 'aero-x5-pro', name: 'Aero X5 Pro', category: 'Phones', price: 26999, mrp: 29999, gadget: { kind: 'phone', colors: ['#7C3AED', '#EC4899'] }, desc: 'Flagship camera, curved display and super-fast charging.', details: ['1 year brand warranty', 'Charger in the box'], tag: 'New', rating: 4.6, reviews: 98, colors: [{ name: 'Twilight', hex: '#7C3AED' }, { name: 'Pearl', hex: '#E2E8F0' }], variants: [{ label: '12 GB + 256 GB', price: 26999, mrp: 29999 }], specs: { Display: '6.78" curved AMOLED, 120 Hz', Processor: 'Octa-core 3.0 GHz', 'Rear camera': '200 MP + 12 MP + 10 MP', 'Front camera': '32 MP', Battery: '5,000 mAh', Charging: '100 W', '5G': 'Yes' } },
      { id: 'zentra-edge', name: 'Zentra Edge 12', category: 'Phones', price: 34999, gadget: { kind: 'phone', colors: ['#0F172A', '#64748B'] }, desc: 'Premium build, clean software and five years of updates.', details: ['1 year brand warranty', 'No charger in the box'], rating: 4.7, reviews: 156, colors: [{ name: 'Midnight', hex: '#0F172A' }, { name: 'Sage', hex: '#84A98C' }], variants: [{ label: '12 GB + 256 GB', price: 34999 }, { label: '12 GB + 512 GB', price: 39999 }], specs: { Display: '6.3" OLED, 120 Hz', Processor: 'Octa-core 3.1 GHz', 'Rear camera': '50 MP + 48 MP', 'Front camera': '10.5 MP', Battery: '4,700 mAh', Charging: '30 W, wireless', '5G': 'Yes' } },
      { id: 'zentra-play', name: 'Zentra Play 5G', category: 'Phones', price: 14999, gadget: { kind: 'phone', colors: ['#16A34A', '#A3E635'] }, desc: 'Gaming-ready performance at a budget price.', details: ['1 year brand warranty', 'Charger in the box'], rating: 4.3, reviews: 204, colors: [{ name: 'Neon green', hex: '#16A34A' }, { name: 'Black', hex: '#111827' }], variants: [{ label: '8 GB + 128 GB', price: 14999 }], specs: { Display: '6.6" LCD, 144 Hz', Processor: 'Octa-core 2.5 GHz', 'Rear camera': '50 MP + 2 MP', 'Front camera': '8 MP', Battery: '6,000 mAh', Charging: '33 W', '5G': 'Yes' } },
      { id: 'pixo-9-lite', name: 'Pixo 9 Lite', category: 'Phones', price: 11499, mrp: 12999, gadget: { kind: 'phone', colors: ['#F59E0B', '#F97316'] }, desc: 'Simple, reliable and easy on the pocket. Great for parents.', details: ['1 year brand warranty', 'Charger in the box'], rating: 4.2, reviews: 341, colors: [{ name: 'Sunset', hex: '#F59E0B' }, { name: 'Sky', hex: '#38BDF8' }], variants: [{ label: '6 GB + 128 GB', price: 11499, mrp: 12999 }, { label: '8 GB + 128 GB', price: 12999, mrp: 14499 }], specs: { Display: '6.5" LCD, 90 Hz', Processor: 'Octa-core 2.2 GHz', 'Rear camera': '50 MP', 'Front camera': '8 MP', Battery: '5,000 mAh', Charging: '18 W', '5G': 'Yes' } },
      { id: 'pulse-buds', name: 'Pulse Buds ANC', category: 'Accessories', price: 1999, mrp: 2999, gadget: { kind: 'buds', colors: ['#0EA5E9', '#1E293B'] }, desc: 'Wireless earbuds with noise cancellation and 30-hour battery.', details: ['Bluetooth 5.3', 'IPX4 splash resistant'], rating: 4.3, reviews: 410 },
      { id: 'fit-watch', name: 'Fit Watch S', category: 'Accessories', price: 2799, gadget: { kind: 'watch', colors: ['#F43F5E', '#0F172A'] }, desc: 'Calling smartwatch with heart-rate and sleep tracking.', details: ['1.8" display', '7-day battery'], rating: 4.1, reviews: 186 },
      { id: 'charger-33w', name: '33 W fast charger', category: 'Accessories', price: 899, gadget: { kind: 'charger', colors: ['#E2E8F0', '#94A3B8'] }, desc: 'USB-C fast charger with cable.', details: ['Works with most USB-C phones', '6 months warranty'], rating: 4.4, reviews: 520 },
      { id: 'boom-mini', name: 'Boom Mini speaker', category: 'Accessories', price: 1499, gadget: { kind: 'speaker', colors: ['#F97316', '#1E293B'] }, desc: 'Pocket-size Bluetooth speaker with deep bass.', details: ['12-hour battery', 'Waterproof IPX7'], rating: 4.2, reviews: 97 },
    ],
    perks: [{ t: 'No-cost EMI', d: 'On phones above ₹10,000' }, { t: 'Same-day delivery', d: 'Within Vizag' }, { t: 'Genuine products', d: 'With GST bill & warranty' }, { t: 'Free data transfer', d: 'From your old phone' }],
    delivery: { freeAbove: 499, fee: 49, pickup: true },
    reviews: [
      { text: 'The compare page helped me choose without being pushed to the costliest phone.', name: 'Teja, Dwaraka Nagar', stars: 5 },
      { text: 'Picked it up from the store in the evening, they moved all my data for free.', name: 'Sravani, MVP Colony', stars: 5 },
      { text: 'Good prices and genuine bill. EMI process was quick.', name: 'Anil, Gajuwaka', stars: 4 },
    ],
    store: { area: 'Dwaraka Nagar', city: 'Visakhapatnam', phone: '+91 90000 00023', hours: 'Every day, 10 am – 9:30 pm' },
  },

  /* ------------------------------------------------------------------ FURNITURE */
  {
    slug: 'furniture',
    kind: 'Furniture & home décor showroom',
    usedBy: 'Furniture showrooms, home décor, mattress and appliance stores',
    special: '"Will it fit?" size checker and showroom visit booking',
    extra: 'furniture',
    name: 'Teak & Tone',
    tagline: 'Solid wood and handcrafted furniture for every room.',
    offer: 'Free delivery & assembly in Pune · 5-year warranty on solid wood',
    hero: { title: 'Furniture made to live with.', text: 'Sofas, beds and dining sets in solid wood and premium fabrics. Check if it fits your room, then see it in our showroom.', photo: P('1757344454333-cc666252e596', 'poojanclicks'), cta: 'Explore furniture' },
    theme: { bg: '#F7F3EE', text: '#2A211A', muted: '#6B5E52', accent: '#7C4A2D', accentText: '#FFFFFF', card: '#FFFFFF', line: '#E7DDD2', soft: '#EFE6DB', display: '"DM Serif Display", Georgia, serif' },
    categories: ['Sofas', 'Chairs', 'Dining', 'Beds', 'Storage & décor'],
    products: [
      { id: 'haven-sofa', name: 'Haven 3-seater sofa', category: 'Sofas', price: 42999, mrp: 49999, photo: P('1555041469-a586c61ea9bc', 'phillipgold'), desc: 'Deep seats in soft velvet with solid wood legs.', details: ['Solid sheesham frame', 'High-resilience foam', 'Removable cushion covers'], tag: 'Bestseller', rating: 4.7, reviews: 88, colors: [{ name: 'Forest green', hex: '#3F6212' }, { name: 'Navy', hex: '#1E3A8A' }, { name: 'Mustard', hex: '#CA8A04' }], dims: { w: 210, d: 90, h: 85 } },
      { id: 'sandstone-sofa', name: 'Sandstone 3-seater sofa', category: 'Sofas', price: 38499, photo: P('1775029676739-86443af4010d', 'alexphotogram'), desc: 'Clean lines and a neutral weave that suits any room.', details: ['Engineered wood + pine frame', 'Stain-resistant fabric'], rating: 4.5, reviews: 54, colors: [{ name: 'Sand', hex: '#D6C7B0' }, { name: 'Grey', hex: '#9CA3AF' }], dims: { w: 205, d: 88, h: 82 } },
      { id: 'heritage-chesterfield', name: 'Heritage Chesterfield sofa', category: 'Sofas', price: 64999, photo: P('1573866926487-a1865558a9cf', 'halacious'), desc: 'Classic button-tufted leather sofa.', details: ['Top-grain leather', 'Hand-tufted'], tag: 'Premium', rating: 4.8, reviews: 21, colors: [{ name: 'Tan', hex: '#92400E' }], dims: { w: 200, d: 92, h: 78 } },
      { id: 'lagoon-armchair', name: 'Lagoon accent armchair', category: 'Chairs', price: 14999, photo: P('1634712282287-14ed57b9cc89', 'virender833'), desc: 'A bold reading chair for any corner.', details: ['Solid wood legs', 'Velvet upholstery'], rating: 4.6, reviews: 40, colors: [{ name: 'Lagoon blue', hex: '#1D4ED8' }], dims: { w: 75, d: 78, h: 85 } },
      { id: 'cloud-chair', name: 'Cloud dining chair', category: 'Chairs', price: 5499, photo: P('1598300042247-d088f8ab3a91', 'sammoghadam'), desc: 'Padded seat and back for long dinners.', details: ['Sold individually', 'Metal frame, fabric seat'], rating: 4.4, reviews: 67, dims: { w: 48, d: 55, h: 82 } },
      { id: 'oslo-chair', name: 'Oslo wooden chair', category: 'Chairs', price: 4299, photo: P('1774294067819-91abcd349372', 'subspace_stills'), desc: 'Simple solid wood chair with a cushion.', details: ['Solid mango wood', 'Cushion included'], rating: 4.5, reviews: 45, dims: { w: 45, d: 50, h: 80 } },
      { id: 'monsoon-dining', name: 'Monsoon 6-seater dining set', category: 'Dining', price: 54999, mrp: 62999, photo: P('1758977404039-6e834be8eca8', 'vendedorescostalive'), desc: 'Solid wood table with six upholstered chairs.', details: ['Solid sheesham', 'Table + 6 chairs'], tag: 'Bestseller', rating: 4.7, reviews: 63, dims: { w: 180, d: 90, h: 76 } },
      { id: 'cafe-dining', name: 'Café 4-seater dining set', category: 'Dining', price: 28999, photo: P('1604578762246-41134e37f9cc', 'donkaveen'), desc: 'Compact dining set for apartments.', details: ['Solid rubberwood', 'Table + 4 chairs'], rating: 4.5, reviews: 72, dims: { w: 120, d: 75, h: 76 } },
      { id: 'aria-bed', name: 'Aria upholstered queen bed', category: 'Beds', price: 46999, photo: P('1560184897-502a475f7a0d', 'fromitaly'), desc: 'Tufted headboard with hydraulic storage underneath.', details: ['Fits a 152 × 198 cm queen mattress', 'Hydraulic storage', 'Mattress not included'], rating: 4.6, reviews: 49, colors: [{ name: 'Ivory', hex: '#F5F5F4' }, { name: 'Charcoal', hex: '#374151' }], dims: { w: 165, d: 215, h: 110 } },
      { id: 'nest-bed', name: 'Nest king bed', category: 'Beds', price: 52999, photo: P('1560185128-e173042f79dd', 'fromitaly'), desc: 'Low-profile king bed in solid wood.', details: ['Fits a 182 × 198 cm king mattress', 'Solid sheesham', 'Mattress not included'], rating: 4.7, reviews: 37, dims: { w: 195, d: 215, h: 105 } },
      { id: 'library-shelf', name: 'Library bookshelf', category: 'Storage & décor', price: 17999, photo: P('1631269902806-58d69401d065', 'cbhadra'), desc: 'Five open shelves in warm walnut.', details: ['Solid wood', 'Wall anchor included'], rating: 4.6, reviews: 29, dims: { w: 90, d: 35, h: 180 } },
      { id: 'night-stand', name: 'Linen nightstand', category: 'Storage & décor', price: 7999, photo: P('1532344214108-1b6d425db572', 'holly_buildalifeyoulove'), desc: 'One drawer and an open shelf.', details: ['Painted solid wood'], rating: 4.4, reviews: 33, dims: { w: 45, d: 40, h: 55 } },
      { id: 'arc-lamp', name: 'Arc desk lamp', category: 'Storage & décor', price: 2499, photo: P('1735957386083-e793307d0723', 'albertstoynov'), desc: 'Warm light for reading and work.', details: ['E27 bulb, not included'], rating: 4.3, reviews: 58, dims: { w: 25, d: 25, h: 45 } },
    ],
    perks: [{ t: 'Free delivery & assembly', d: 'Anywhere in Pune' }, { t: '5-year warranty', d: 'On solid wood' }, { t: 'No-cost EMI', d: 'Up to 12 months' }, { t: 'Showroom visits', d: 'Touch and feel first' }],
    delivery: { freeAbove: 0, fee: 0, pickup: false },
    reviews: [
      { text: 'Used the size checker before buying the sofa. It fits our living room perfectly.', name: 'Aditi & Vikram, Baner', stars: 5 },
      { text: 'Visited the showroom after booking online, and the team was ready with the pieces we liked.', name: 'Rohan M., Kothrud', stars: 5 },
      { text: 'Solid build. Delivery took a week but assembly was neat.', name: 'Shweta P., Wakad', stars: 4 },
    ],
    store: { area: 'Baner', city: 'Pune', phone: '+91 90000 00024', hours: 'Every day, 10:30 am – 8:30 pm' },
  },
];

export const getShop = (slug: string) => SHOPS.find(s => s.slug === slug);
export const lowestPrice = (p: Product) => (p.variants ? Math.min(...p.variants.map(v => v.price)) : p.price);
