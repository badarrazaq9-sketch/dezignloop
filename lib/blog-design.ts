// Blog visual system (2026-12-30): every blog gets a real photo hero from
// Pexels (free license, served from the Pexels CDN (images.pexels.com),
// never AI-generated). Source + photographer for each file are recorded in
// lib/blog-image-credits.md. No visible photo credit on the page (Muzammil 2027-01-01).
export type BlogImage = {
  src: string;
  alt: string;
  credit: string;
  source: string;
  label: string;
};

export const BLOG_IMAGES: Record<string, BlogImage> = {
  'web-design': {
    src: 'https://images.pexels.com/photos/285814/pexels-photo-285814.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A laptop and monitors showing a website design in progress on a studio desk',
    credit: 'Tranmautritam',
    source: 'https://www.pexels.com/photo/macbook-pro-displaying-website-version-2-on-table-285814/',
    label: 'Web Design',
  },
  ecommerce: {
    src: 'https://images.pexels.com/photos/6956905/pexels-photo-6956905.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A laptop showing an online store next to shopping bags and a parcel',
    credit: 'Cup of Couple',
    source: 'https://www.pexels.com/photo/a-laptop-near-shopping-bags-6956905/',
    label: 'E-commerce',
  },
  seo: {
    src: 'https://images.pexels.com/photos/5466250/pexels-photo-5466250.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A laptop screen showing marketing analytics charts and graphs',
    credit: 'Antoni Shkraba',
    source: 'https://www.pexels.com/photo/statistics-displayed-on-a-monitor-5466250/',
    label: 'SEO & Marketing',
  },
  ai: {
    src: 'https://images.pexels.com/photos/8438970/pexels-photo-8438970.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A woman interacting with a robotic arm holding a flower',
    credit: 'Pavel Danilyuk',
    source: 'https://www.pexels.com/photo/a-robot-holding-a-flower-8438970/',
    label: 'AI & Automation',
  },
  cost: {
    src: 'https://images.pexels.com/photos/7580757/pexels-photo-7580757.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A calculator and charts on a desk, working out a budget',
    credit: 'RDNE Stock project',
    source: 'https://www.pexels.com/photo/calculator-on-top-of-papers-7580757',
    label: 'Costs & Pricing',
  },
  branding: {
    src: 'https://images.pexels.com/photos/285814/pexels-photo-285814.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A laptop and monitors showing a design in progress on a studio desk',
    credit: 'Tranmautritam',
    source: 'https://www.pexels.com/photo/macbook-pro-displaying-website-version-2-on-table-285814/',
    label: 'Branding',
  },
  restaurant: {
    src: 'https://images.pexels.com/photos/5914508/pexels-photo-5914508.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A bright modern restaurant dining room with set tables',
    credit: 'The Castlebar',
    source: 'https://www.pexels.com/photo/interior-of-a-modern-restaurant-5914508/',
    label: 'Restaurants',
  },
  healthcare: {
    src: 'https://images.pexels.com/photos/4269494/pexels-photo-4269494.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A dentist with a patient in a modern dental clinic',
    credit: 'Cedric Fauntleroy',
    source: 'https://www.pexels.com/photo/woman-in-gray-scrub-4269494/',
    label: 'Healthcare',
  },
  'home-services': {
    src: 'https://images.pexels.com/photos/15124970/pexels-photo-15124970.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A worker renovating a kitchen inside a house',
    credit: 'Thới Nam Cao',
    source: 'https://www.pexels.com/photo/men-working-inside-a-house-under-repairs-15124970/',
    label: 'Home Services',
  },
  fitness: {
    src: 'https://images.pexels.com/photos/11432959/pexels-photo-11432959.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A man doing a dumbbell bench press in a gym',
    credit: 'Marius Aholou',
    source: 'https://www.pexels.com/photo/a-man-using-dumbbells-11432959/',
    label: 'Fitness',
  },
  salon: {
    src: 'https://images.pexels.com/photos/7750104/pexels-photo-7750104.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A bright modern beauty salon interior with styling stations',
    credit: 'Max Vakhtbovych',
    source: 'https://www.pexels.com/photo/interior-of-a-big-modern-beauty-studio-7750104/',
    label: 'Salons & Beauty',
  },
  'real-estate': {
    src: 'https://images.pexels.com/photos/8470805/pexels-photo-8470805.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A real estate agent handing house keys to new owners',
    credit: 'Thirdman',
    source: 'https://www.pexels.com/photo/an-agent-handing-the-key-to-the-owners-8470805/',
    label: 'Real Estate',
  },
  professional: {
    src: 'https://images.pexels.com/photos/8112164/pexels-photo-8112164.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A professional adviser meeting clients in an office',
    credit: 'Pavel Danilyuk',
    source: 'https://www.pexels.com/photo/a-lawyer-talking-the-couple-8112164/',
    label: 'Professional Services',
  },
  education: {
    src: 'https://images.pexels.com/photos/5905919/pexels-photo-5905919.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A teacher with students in a classroom',
    credit: 'Katerina Holmes',
    source: 'https://www.pexels.com/photo/black-teacher-with-kids-in-modern-classroom-5905919/',
    label: 'Education',
  },
  auto: {
    src: 'https://images.pexels.com/photos/8985518/pexels-photo-8985518.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A mechanic working on a car engine in an auto repair garage',
    credit: 'Artem Podrez',
    source: 'https://www.pexels.com/photo/man-in-blue-overall-fixing-engine-in-service-garage-8985518/',
    label: 'Automotive',
  },
  hotel: {
    src: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A neatly made bed in a modern hotel room',
    credit: 'Pixabay',
    source: 'https://www.pexels.com/photo/black-and-grey-bedspread-on-bed-and-pillow-164595/',
    label: 'Hotels & Hospitality',
  },
  wedding: {
    src: 'https://images.pexels.com/photos/17001770/pexels-photo-17001770.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'An elegant wedding reception venue with decorated tables',
    credit: 'Matheus Bertelli',
    source: 'https://www.pexels.com/photo/17001770/',
    label: 'Weddings',
  },
  pets: {
    src: 'https://images.pexels.com/photos/6234618/pexels-photo-6234618.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A veterinarian examining a dog in a veterinary clinic',
    credit: 'Tima Miroshnichenko',
    source: 'https://www.pexels.com/photo/a-veterinarian-sitting-beside-a-black-dog-lying-on-the-table-6234618/',
    label: 'Pets & Veterinary',
  },
  cleaning: {
    src: 'https://images.pexels.com/photos/6195275/pexels-photo-6195275.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A professional cleaner vacuuming a modern living room',
    credit: 'Tima Miroshnichenko',
    source: 'https://www.pexels.com/photo/person-vacuuming-the-floor-6195275/',
    label: 'Cleaning',
  },
  photography: {
    src: 'https://images.pexels.com/photos/464181/pexels-photo-464181.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'A photographer taking a photo with a camera in a studio',
    credit: 'Mateusz Dach',
    source: 'https://www.pexels.com/photo/man-taking-photo-464181/',
    label: 'Photography & Creative',
  },
  church: {
    src: 'https://images.pexels.com/photos/37003511/pexels-photo-37003511.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Sunlight streaming through an arched church window onto wooden pews',
    credit: 'Alexander Mass',
    source: 'https://www.pexels.com/photo/sunlight-streaming-through-church-window-37003511/',
    label: 'Churches & Community',
  },
  'small-business': {
    src: 'https://images.pexels.com/photos/8936887/pexels-photo-8936887.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Customers ordering at a small business counter',
    credit: 'Thirdman',
    source: 'https://www.pexels.com/photo/a-person-ordering-on-a-counter-8936887/',
    label: 'Small Business',
  },
};

/** Pick the hero photo + category label for a blog slug. New blogs get a
 *  sensible photo automatically; add a rule here only for a new topic. */
export function blogImageForSlug(slug: string): BlogImage {
  const s = slug.toLowerCase();
  const pick = (key: string) => BLOG_IMAGES[key];
  // Exact-slug overrides so neighbouring Keep reading cost cards differ.
  if (s === 'how-much-does-a-website-cost-2027') return pick('cost');
  if (s === 'how-much-does-a-website-cost-small-business-2026') return pick('small-business');
  if (s === 'how-much-does-a-wordpress-website-cost-2026') return pick('web-design');
  if (/dental|dentist|orthodontist|chiropractor|therapist|physical-therapist|urgent-care|clinic/.test(s)) return pick('healthcare');
  if (/home-services/.test(s)) return pick('home-services');
  if (/coffee-shop/.test(s)) return pick('restaurant');
  if (/restaurant/.test(s)) return pick('restaurant');
  if (/hotel/.test(s)) return pick('hotel');
  if (/gym|personal-trainer/.test(s)) return pick('fitness');
  if (/salon|med-spa/.test(s)) return pick('salon');
  if (/real-estate/.test(s)) return pick('real-estate');
  if (/church|nonprofit/.test(s)) return pick('church');
  if (/daycare|tutoring/.test(s)) return pick('education');
  if (/auto-repair|car-dealership|towing/.test(s)) return pick('auto');
  if (/veterinary/.test(s)) return pick('pets');
  if (/wedding/.test(s)) return pick('wedding');
  if (/photographer/.test(s)) return pick('photography');
  if (/cleaning/.test(s)) return pick('cleaning');
  if (/interior-designer/.test(s)) return pick('hotel');
  if (/contractor|electrician|plumber|hvac|home-builder|landscaper|roofing/.test(s)) return pick('home-services');
  if (/law-firm|law-firms|accountant|financial-advisor|insurance|funeral|solicitor/.test(s)) return pick('professional');
  if (/ai-chatbot|chatgpt|answer-engine|ai-website/.test(s)) return pick('ai');
  if (/shopify|ecommerce|woocommerce|selling-online/.test(s)) return pick('ecommerce');
  if (/seo|google-review|not-showing-on-google|conversion|more-leads/.test(s)) return pick('seo');
  if (/logo/.test(s)) return pick('branding');
  if (/avatar|avengers|harry-potter|stranger-things|odyssey/.test(s)) return pick('photography');
  if (/booking|write-website-content/.test(s)) return pick('small-business');
  if (/cost|hosting|pricing/.test(s)) return pick('cost');
  return pick('web-design');
}
