// Internal-linking map: every blog/service links to related services,
// related guides, pricing and contact. Anchors are the real page titles.
export type InternalLink = { href: string; label: string };
export const SERVICE_TITLES: Record<string, string> = {
  "web-design": "Web Design",
  "website-redesign": "Website Redesign",
  "landing-page-design": "Landing Page Design",
  "ecommerce-web-development": "E-commerce Web Development",
  "shopify-conversion-rate-optimization": "Shopify Conversion Rate Optimization",
  "search-engine-optimization-seo": "Search Engine Optimization (SEO)",
  "answer-engine-optimization-aeo-geo": "Answer Engine Optimization (AEO/GEO)",
  "ai-chatbot-development": "AI Chatbot Development",
  "lead-generation": "Lead Generation",
  "branding": "Branding",
  "logo-design": "Logo Design",
  "mascot-logo": "Mascot Logo Design",
  "ThreeDlogo": "3D Logo Design",
  "social-media-marketing-smm": "Social Media Marketing",
  "video-editing": "Video Editing",
  "mobile-app-development": "Mobile App Development",
  "custom-development": "Custom Development",
  "enterprise-software-development": "Enterprise Software Development",
  "custom-crm-development": "Custom CRM Development",
  "ebook-services": "eBook Services"
};
export const BLOG_TITLES: Record<string, string> = {
  "ai-chatbot-for-dental-clinics-cost-2027": "AI Chatbot for Dental Clinics Cost in 2027: From $19 a Month, Explained",
  "ai-chatbot-for-home-services-cost-2027": "AI Chatbot for Home Services Cost 2027: Capture Jobs While You Are on Site",
  "ai-chatbot-for-law-firms-cost-2027": "AI Chatbot for Law Firms Cost in 2027: From $19 a Month, Explained",
  "ai-chatbot-for-restaurants-cost-2027": "AI Chatbot for Restaurants Cost 2027: Book More Tables, Miss Fewer Calls",
  "answer-engine-optimization-for-local-business-cost-2027": "Answer Engine Optimization for Local Business Cost in 2027: What to Budget",
  "custom-crm-development-cost-small-business-2027": "Custom CRM Development Cost for Small Business in 2027: What Drives the Quote",
  "ecommerce-website-redesign-cost-2027": "Ecommerce Website Redesign Cost in 2027: What Stores Really Pay",
  "landing-page-design-cost-2027": "Landing Page Design Cost 2027: One Page That Turns Clicks Into Enquiries",
  "website-design-for-coffee-shops-cost-2027": "Website Design for Coffee Shops Cost 2027: From $244, Built for Regulars",
  "website-design-for-dentists-cost-2027": "Website Design for Dentists Cost 2027: From $244, Built to Book Patients",
  "website-design-for-urgent-care-clinics-cost-2027": "Website Design for Urgent Care Clinics Cost in 2027: From $244 Packages to Custom Builds",
  "ai-chatbot-for-real-estate-agents-cost-2027": "AI Chatbot for Real Estate Agents Cost in 2027: What Drives the Quote",
  "website-design-for-solar-companies-cost-2027": "Website Design for Solar Companies Cost in 2027: Build a Site That Books Surveys",
  "website-design-for-home-care-agencies-cost-2027": "Website Design for Home Care Agencies Cost in 2027: Earn Family Trust Online",
  "website-design-for-solicitors-cost-2027": "Website Design for Solicitors Cost in 2027: A UK Guide to Better Enquiries",
  "website-design-for-property-management-companies-cost-2027": "Website Design for Property Management Companies Cost in 2027: Win Landlords Online",
  "website-design-for-orthodontists-cost-2027": "Website Design for Orthodontists: Costs and Must-Haves for 2027",
  "shopify-cro-agency-cost-2027": "Shopify CRO Agency Cost in 2027: What USA and UK Stores Should Budget",
  "how-to-get-cited-by-chatgpt-small-business-2027": "How to Get Cited by ChatGPT: A Small Business Guide for 2027",
  "answer-engine-optimization-service-cost-2027": "Answer Engine Optimization Service Cost in 2027: $249 to $6,850 a Month",
  "ai-chatbot-for-small-business-cost-2027": "AI Chatbot for Small Business Cost in 2027: $19 to $6,000, Explained",
  "ai-chatbot-for-ecommerce-website-cost-2027": "AI Chatbot for Ecommerce Website Cost in 2027: Budget Guide for Online Stores",
  "ai-website-builder-vs-hiring-a-web-designer": "AI Website Builder vs Hiring a Web Designer: What Is Right for You?",
  "avatar-fire-and-ash-immersive-website-experience": "Avatar: Fire and Ash and the Art of Building a Website People Step Inside",
  "avengers-doomsday-website-teamwork-lessons": "Avengers: Doomsday-Level Teamwork: What It Takes to Build a Website That Works as One",
  "harry-potter-lessons-for-your-business-website": "What Harry Potter Can Teach You About a Business Website That Wins Customers",
  "how-long-does-it-take-to-build-a-website": "How Long Does It Take to Build a Website? Real Timelines",
  "how-much-does-a-landing-page-cost-2026": "How Much Does a Landing Page Cost in 2026?",
  "how-much-does-a-logo-cost-small-business": "How Much Does a Logo Cost for a Small Business? (2026)",
  "how-much-does-a-shopify-website-cost-2026": "How Much Does a Shopify Website Cost in 2026? A Real First-Year Budget",
  "how-much-does-a-website-cost-2027": "How Much Does a Website Cost in 2027?",
  "how-much-does-a-website-cost-small-business-2026": "How Much Does a Website Cost for Small Business? (2026)",
  "how-much-does-a-wordpress-website-cost-2026": "How Much Does a WordPress Website Cost in 2026?",
  "how-much-does-an-ecommerce-website-cost-2026": "How Much Does an E-Commerce Website Cost in 2026?",
  "how-much-does-seo-cost-small-business-2027": "How Much Does SEO Cost for Small Business in 2027?",
  "how-much-does-website-hosting-cost-small-business": "How Much Does Website Hosting Cost for a Small Business?",
  "how-to-add-online-booking-to-your-website": "How to Add Online Booking to Your Website: Three Ways That Work",
  "how-to-choose-a-web-design-agency": "How to Choose a Web Design Agency: 10 Questions to Ask Before You Hire",
  "how-to-choose-a-web-designer": "How to Choose a Web Designer: 12 Questions to Ask",
  "how-to-get-more-google-reviews-small-business": "How to Get More Google Reviews for Small Business: A Simple Routine That Works",
  "how-to-get-more-leads-from-your-website": "How to Get More Leads From Your Website: A Practical Guide for Small Businesses",
  "how-to-improve-website-speed-small-business": "How to Improve Website Speed: A Practical Guide for Small Business Websites",
  "how-to-increase-website-conversion-rate-small-business": "How to Increase Website Conversion Rate: Practical Fixes for Small Business",
  "how-to-start-selling-online-small-business": "How to Start Selling Online as a Small Business",
  "how-to-write-website-content-small-business": "How to Write Website Content for a Small Business That Turns Visitors Into Enquiries",
  "law-firm-website-cost-2026": "Law Firm Website Cost in 2026: What Firms Actually Pay",
  "local-seo-playbook-2026": "Local SEO for Small Businesses: The 2026 Playbook",
  "local-seo-services-small-business-2026": "Local SEO Services for Small Business: What to Expect in 2026",
  "seo-trends-2027-small-business": "SEO Trends 2027: What Small Businesses Need to Know",
  "shopify-vs-wordpress-small-business": "Shopify vs WordPress for Small Business",
  "signs-website-losing-customers": "10 Signs Your Small Business Website Is Losing Customers",
  "small-business-website-checklist-2027": "Small Business Website Checklist 2027: What Your Site Needs",
  "stranger-things-lessons-for-your-business-website": "Stranger Things and the Upside Down: What It Teaches About Your Business Website",
  "the-odyssey-lessons-for-building-a-website": "The Odyssey: What an Epic Journey Teaches Us About Building a Website People Remember",
  "web-design-trends-2026": "Web Design Trends 2026: What Works for Small Business",
  "website-accessibility-checklist-small-business": "Website Accessibility Checklist for Small Business: What to Fix First",
  "website-design-for-accountants": "Website Design for Accountants: Be Ready Before Tax Season",
  "website-design-for-auto-repair-shops": "Website Design for Auto Repair Shops: Turn Breakdown Searches into Booked Bays",
  "website-design-for-car-dealerships": "Website Design for Car Dealerships: Turn January Shoppers Into Test Drives",
  "website-design-for-chiropractors": "Website Design for Chiropractors: Built to Turn Pain Searches into Appointments",
  "website-design-for-churches": "Website Design for Churches: Help New Year Visitors Feel at Home",
  "website-design-for-cleaning-companies": "Website Design for Cleaning Companies: Instant Quotes, Recurring Bookings, More Jobs",
  "website-design-for-contractors": "Website Design for Contractors: Built to Win Estimate Requests, Not Just Look Smart",
  "website-design-for-daycares": "Website Design for Daycares: Turn January Searches into Booked Tours",
  "website-design-for-dentists": "Website Design for Dentists: What Your Site Needs to Fill Your Appointment Book",
  "website-design-for-electricians": "Website Design for Electricians: Built to Win Emergency and Panel Upgrade Calls",
  "website-design-for-financial-advisors": "Website Design for Financial Advisors: Turn January Money Reviews Into First Meetings",
  "website-design-for-funeral-homes": "Website Design for Funeral Homes: Calm, Clear Help When Families Need It Most",
  "website-design-for-gyms": "Website Design for Gyms: Built to Turn January Searches into Members",
  "website-design-for-home-builders": "Website Design for Home Builders: Turn January Planning into Qualified Enquiries",
  "website-design-for-hotels": "Website Design for Hotels: Win January Bookings Without Paying Commission Twice",
  "website-design-for-hvac-companies": "Website Design for HVAC Companies: Built for the Coldest and Hottest Days",
  "website-design-for-insurance-agents": "Website Design for Insurance Agents: Turn January Renewals Into Quote Requests",
  "website-design-for-interior-designers": "Website Design for Interior Designers: A Portfolio That Wins Full-Service Clients",
  "website-design-for-landscapers": "Website Design for Landscapers: Win Spring Work While Winter Is Quiet",
  "website-design-for-law-firms": "Website Design for Law Firms: What Your Site Needs to Win Consultations",
  "website-design-for-locksmiths": "Website Design for Locksmiths: Win 24/7 Winter Emergency Calls Without Wasting Money",
  "website-design-for-med-spas": "Website Design for Med Spas: Turn Treatment Searches into Consultations",
  "website-design-for-mortgage-brokers": "Website Design for Mortgage Brokers: Turn Rate Searches into Applications",
  "website-design-for-moving-companies": "Website Design for Moving Companies: Turn January Searches into Quote Requests",
  "website-design-for-nonprofits": "Website Design for Nonprofits: Turn January Goodwill into Gifts",
  "website-design-for-optometrists": "Website Design for Optometrists: Costs, January Benefits and More Booked Eye Exams",
  "website-design-for-personal-trainers": "Website Design for Personal Trainers: Turn January Resolutions Into Booked Sessions",
  "website-design-for-pest-control-companies": "Website Design for Pest Control Companies: Get Ready Before the 2026 Season",
  "website-design-for-photographers": "Website Design for Photographers: Book More Shoots, Not Just Likes",
  "website-design-for-physical-therapists": "Website Design for Physical Therapists: Turn Pain Searches into Booked Evaluations",
  "website-design-for-plumbers": "Website Design for Plumbers: Built to Turn Emergency Searches into Calls",
  "website-design-for-pool-companies": "Website Design for Pool Companies: Book Spring Builds Before Slots Fill",
  "website-design-for-real-estate-agents": "Website Design for Real Estate Agents: Costs, IDX and Lead Capture in 2026",
  "website-design-for-restaurants": "Website Design for Restaurants: What Your Site Needs to Fill Tables",
  "website-design-for-roofing-companies": "Website Design for Roofing Companies: Built for Storm Season Quote Requests",
  "website-design-for-salons": "Website Design for Salons: Built to Fill Chairs, Not Just Look Pretty",
  "website-design-for-therapists": "Website Design for Therapists: Turn January Searches into Booked Sessions",
  "website-design-for-towing-companies": "Website Design for Towing Companies That Turns Winter Breakdowns Into Calls",
  "website-design-for-tutoring-companies": "Website Design for Tutoring Companies: Win January Parents with Clear Trial Booking",
  "website-design-for-veterinary-clinics": "Website Design for Veterinary Clinics: Win New Pet Owners Before the First Visit",
  "website-design-for-wedding-planners": "Website Design for Wedding Planners: Turn Engagement Season Searches into Enquiries",
  "website-maintenance-cost-small-business": "How Much Does Website Maintenance Cost Per Month?",
  "website-redesign-checklist-2027": "Website Redesign Checklist 2027: How to Relaunch Without Losing Traffic",
  "website-redesign-cost-small-business-2026": "How Much Does a Website Redesign Cost in 2026?",
  "why-is-my-website-not-showing-on-google": "Why Is My Website Not Showing on Google? Fixes for Small Business",
  "woocommerce-vs-shopify-small-business": "WooCommerce vs Shopify for Small Business",
  "wordpress-vs-shopify-vs-squarespace": "WordPress vs Shopify vs Squarespace (2026): Which Fits Your Business?",
  "wordpress-vs-wix-small-business": "WordPress vs Wix for Small Business"
};
const POOLS: Record<string, string[]> = {
  "design": [
    "ai-website-builder-vs-hiring-a-web-designer",
    "avatar-fire-and-ash-immersive-website-experience",
    "avengers-doomsday-website-teamwork-lessons",
    "harry-potter-lessons-for-your-business-website",
    "how-long-does-it-take-to-build-a-website",
    "how-to-choose-a-web-design-agency",
    "how-to-choose-a-web-designer",
    "how-to-improve-website-speed-small-business",
    "how-to-write-website-content-small-business",
    "signs-website-losing-customers",
    "small-business-website-checklist-2027",
    "stranger-things-lessons-for-your-business-website",
    "the-odyssey-lessons-for-building-a-website",
    "web-design-trends-2026",
    "website-accessibility-checklist-small-business",
    "website-redesign-checklist-2027",
    "wordpress-vs-wix-small-business"
  ],
  "conversion": [
    "landing-page-design-cost-2027",
    "how-much-does-a-landing-page-cost-2026",
    "how-to-add-online-booking-to-your-website",
    "how-to-get-more-leads-from-your-website",
    "how-to-increase-website-conversion-rate-small-business"
  ],
  "cost": [
    "custom-crm-development-cost-small-business-2027",
    "ai-chatbot-for-restaurants-cost-2027",
    "ai-chatbot-for-law-firms-cost-2027",
    "ai-chatbot-for-home-services-cost-2027",
    "ai-chatbot-for-dental-clinics-cost-2027",
    "ai-chatbot-for-real-estate-agents-cost-2027",
    "ai-chatbot-for-small-business-cost-2027",
    "how-much-does-a-logo-cost-small-business",
    "how-much-does-a-website-cost-2027",
    "how-much-does-a-website-cost-small-business-2026",
    "how-much-does-a-wordpress-website-cost-2026",
    "how-much-does-website-hosting-cost-small-business",
    "law-firm-website-cost-2026",
    "website-maintenance-cost-small-business",
    "website-redesign-cost-small-business-2026"
  ],
  "ecommerce": [
    "ecommerce-website-redesign-cost-2027",
    "shopify-cro-agency-cost-2027",
    "ai-chatbot-for-ecommerce-website-cost-2027",
    "how-much-does-a-shopify-website-cost-2026",
    "how-much-does-an-ecommerce-website-cost-2026",
    "how-to-start-selling-online-small-business",
    "shopify-vs-wordpress-small-business",
    "woocommerce-vs-shopify-small-business",
    "wordpress-vs-shopify-vs-squarespace"
  ],
  "seo": [
    "answer-engine-optimization-for-local-business-cost-2027",
    "how-to-get-cited-by-chatgpt-small-business-2027",
    "answer-engine-optimization-service-cost-2027",
    "how-much-does-seo-cost-small-business-2027",
    "how-to-get-more-google-reviews-small-business",
    "local-seo-playbook-2026",
    "local-seo-services-small-business-2026",
    "seo-trends-2027-small-business",
    "why-is-my-website-not-showing-on-google"
  ],
  "industry": [
    "website-design-for-urgent-care-clinics-cost-2027",
    "website-design-for-dentists-cost-2027",
    "website-design-for-coffee-shops-cost-2027",
    "website-design-for-solar-companies-cost-2027",
    "website-design-for-home-care-agencies-cost-2027",
    "website-design-for-solicitors-cost-2027",
    "website-design-for-property-management-companies-cost-2027",
    "website-design-for-orthodontists-cost-2027",
    "website-design-for-accountants",
    "website-design-for-auto-repair-shops",
    "website-design-for-car-dealerships",
    "website-design-for-chiropractors",
    "website-design-for-churches",
    "website-design-for-cleaning-companies",
    "website-design-for-contractors",
    "website-design-for-daycares",
    "website-design-for-dentists",
    "website-design-for-electricians",
    "website-design-for-financial-advisors",
    "website-design-for-funeral-homes",
    "website-design-for-gyms",
    "website-design-for-home-builders",
    "website-design-for-hotels",
    "website-design-for-hvac-companies",
    "website-design-for-insurance-agents",
    "website-design-for-interior-designers",
    "website-design-for-landscapers",
    "website-design-for-law-firms",
    "website-design-for-locksmiths",
    "website-design-for-med-spas",
    "website-design-for-mortgage-brokers",
    "website-design-for-moving-companies",
    "website-design-for-nonprofits",
    "website-design-for-optometrists",
    "website-design-for-personal-trainers",
    "website-design-for-pest-control-companies",
    "website-design-for-photographers",
    "website-design-for-physical-therapists",
    "website-design-for-plumbers",
    "website-design-for-pool-companies",
    "website-design-for-real-estate-agents",
    "website-design-for-restaurants",
    "website-design-for-roofing-companies",
    "website-design-for-salons",
    "website-design-for-therapists",
    "website-design-for-towing-companies",
    "website-design-for-tutoring-companies",
    "website-design-for-veterinary-clinics",
    "website-design-for-wedding-planners"
  ]
};

const svc = (slug: string): InternalLink => ({ href: `/services/${slug}`, label: SERVICE_TITLES[slug] });
const post = (slug: string): InternalLink => ({ href: `/blog/${slug}`, label: BLOG_TITLES[slug] });
export const PRICING_LINK: InternalLink = { href: '/pricing', label: 'See pricing' };
export const CONTACT_LINK: InternalLink = { href: '/contact', label: 'Contact DezignLoop' };
// Questionnaire preselect slugs (see components/QuestionnaireForm.tsx).
const QUESTIONNAIRE_SLUGS: Record<string, string> = {
  'web-design': 'web-design',
  'website-redesign': 'website-redesign',
  'landing-page-design': 'landing-page-design',
  'ecommerce-web-development': 'ecommerce-store',
  'shopify-conversion-rate-optimization': 'shopify-cro',
  'search-engine-optimization-seo': 'seo',
  'answer-engine-optimization-aeo-geo': 'aeo-geo',
  'ai-chatbot-development': 'ai-chatbot',
  'lead-generation': 'something-else',
  'branding': 'branding',
  'logo-design': 'logo-design',
  'mascot-logo': 'logo-design',
  'ThreeDlogo': 'logo-design',
  'social-media-marketing-smm': 'social-media-marketing',
  'video-editing': 'something-else',
  'mobile-app-development': 'app-development',
  'custom-development': 'custom-software',
  'enterprise-software-development': 'custom-software',
  'custom-crm-development': 'custom-software',
  'ebook-services': 'something-else',
};
export const questionnaireForService = (slug: string): InternalLink => ({
  href: `/questionnaire?service=${QUESTIONNAIRE_SLUGS[slug] ?? 'something-else'}`,
  label: `Start the ${SERVICE_TITLES[slug] ?? 'project'} questionnaire`,
});
export const QUESTIONNAIRE_LINK: InternalLink = { href: '/questionnaire', label: 'Start the project questionnaire' };

function clusterOf(slug: string): string {
  for (const [name, pool] of Object.entries(POOLS)) if (pool.includes(slug)) return name;
  return 'design';
}
// Next items in a ring, so every page in the pool receives inbound links.
function ring(pool: string[], slug: string, count: number): string[] {
  const i = Math.max(pool.indexOf(slug), 0);
  const picks: string[] = [];
  for (let step = 1; picks.length < Math.min(count, pool.length - 1); step++) {
    const candidate = pool[(i + step) % pool.length];
    if (candidate !== slug && !picks.includes(candidate)) picks.push(candidate);
  }
  return picks;
}
const rotate = <T,>(items: T[], seed: string): T =>
  items[[...seed].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % items.length];

const BLOG_SERVICE_OVERRIDES: Record<string, string[]> = {
  'ai-chatbot-for-dental-clinics-cost-2027': ['ai-chatbot-development', 'web-design'],
  'ai-chatbot-for-home-services-cost-2027': ['ai-chatbot-development', 'web-design', 'lead-generation'],
  'ai-chatbot-for-law-firms-cost-2027': ['ai-chatbot-development', 'web-design', 'lead-generation'],
  'ai-chatbot-for-restaurants-cost-2027': ['ai-chatbot-development', 'web-design', 'lead-generation'],
  'answer-engine-optimization-for-local-business-cost-2027': ['answer-engine-optimization-aeo-geo', 'search-engine-optimization-seo'],
  'custom-crm-development-cost-small-business-2027': ['custom-crm-development', 'enterprise-software-development', 'custom-development'],
  'ecommerce-website-redesign-cost-2027': ['shopify-conversion-rate-optimization', 'ecommerce-web-development', 'website-redesign'],
  'landing-page-design-cost-2027': ['landing-page-design', 'lead-generation', 'ai-chatbot-development'],
  'website-design-for-coffee-shops-cost-2027': ['web-design', 'ecommerce-web-development', 'ai-chatbot-development'],
  'website-design-for-dentists-cost-2027': ['web-design', 'ai-chatbot-development', 'website-redesign'],
  'website-design-for-urgent-care-clinics-cost-2027': ['ai-chatbot-development', 'web-design'],
  'ai-chatbot-for-real-estate-agents-cost-2027': ['ai-chatbot-development', 'lead-generation'],
  'website-design-for-solar-companies-cost-2027': ['web-design', 'landing-page-design'],
  'website-design-for-home-care-agencies-cost-2027': ['web-design', 'search-engine-optimization-seo'],
  'website-design-for-solicitors-cost-2027': ['web-design', 'answer-engine-optimization-aeo-geo'],
  'website-design-for-property-management-companies-cost-2027': ['web-design', 'ai-chatbot-development'],
  'ai-chatbot-for-small-business-cost-2027': ['ai-chatbot-development', 'web-design'],
  'ai-chatbot-for-ecommerce-website-cost-2027': ['ai-chatbot-development', 'ecommerce-web-development'],
  'answer-engine-optimization-service-cost-2027': ['answer-engine-optimization-aeo-geo', 'search-engine-optimization-seo'],
  'how-to-get-cited-by-chatgpt-small-business-2027': ['answer-engine-optimization-aeo-geo', 'search-engine-optimization-seo'],
  'shopify-cro-agency-cost-2027': ['shopify-conversion-rate-optimization', 'ecommerce-web-development'],
  'website-design-for-orthodontists-cost-2027': ['web-design', 'search-engine-optimization-seo'],
  'how-much-does-a-logo-cost-small-business': ['logo-design', 'branding', 'mascot-logo', 'ThreeDlogo'],
  'website-redesign-cost-small-business-2026': ['website-redesign', 'web-design'],
  'website-redesign-checklist-2027': ['website-redesign', 'web-design'],
  'signs-website-losing-customers': ['website-redesign', 'web-design'],
  'how-to-write-website-content-small-business': ['ebook-services', 'web-design'],
  'ai-website-builder-vs-hiring-a-web-designer': ['web-design', 'ai-chatbot-development'],
  'how-to-add-online-booking-to-your-website': ['custom-development', 'mobile-app-development'],
  'how-to-get-more-google-reviews-small-business': ['search-engine-optimization-seo', 'social-media-marketing-smm'],
  'how-much-does-a-landing-page-cost-2026': ['landing-page-design', 'lead-generation'],
  'how-to-increase-website-conversion-rate-small-business': ['shopify-conversion-rate-optimization', 'landing-page-design'],
  'avatar-fire-and-ash-immersive-website-experience': ['video-editing', 'ThreeDlogo', 'web-design'],
  'avengers-doomsday-website-teamwork-lessons': ['video-editing', 'web-design', 'branding'],
  'harry-potter-lessons-for-your-business-website': ['ebook-services', 'video-editing', 'web-design'],
  'the-odyssey-lessons-for-building-a-website': ['ebook-services', 'web-design', 'branding'],
  'stranger-things-lessons-for-your-business-website': ['video-editing', 'social-media-marketing-smm', 'web-design'],
  'web-design-trends-2026': ['web-design', 'mascot-logo', 'ThreeDlogo'],
  'small-business-website-checklist-2027': ['web-design', 'logo-design', 'mascot-logo'],
};
const CLUSTER_SERVICES: Record<string, string[]> = {
  industry: ['web-design'],
  cost: ['web-design', 'website-redesign'],
  seo: ['search-engine-optimization-seo', 'answer-engine-optimization-aeo-geo'],
  ecommerce: ['ecommerce-web-development', 'shopify-conversion-rate-optimization'],
  conversion: ['landing-page-design', 'lead-generation'],
  design: ['web-design', 'branding'],
};
const INDUSTRY_SECOND = ['search-engine-optimization-seo', 'lead-generation', 'landing-page-design', 'ai-chatbot-development'];
const DESIGN_SECOND = ['branding', 'website-redesign', 'video-editing', 'social-media-marketing-smm', 'logo-design', 'ThreeDlogo', 'mascot-logo', 'ebook-services'];

export function relatedForBlog(slug: string): { services: InternalLink[]; blogs: InternalLink[]; questionnaire: InternalLink } {
  const cluster = clusterOf(slug);
  const serviceSlugs = BLOG_SERVICE_OVERRIDES[slug] ?? [...CLUSTER_SERVICES[cluster]];
  if (cluster === 'industry') serviceSlugs.push(rotate(INDUSTRY_SECOND, slug));
  if (cluster === 'design' && !BLOG_SERVICE_OVERRIDES[slug]) serviceSlugs.push(rotate(DESIGN_SECOND, slug));
  const blogSlugs = ring(POOLS[cluster], slug, cluster === 'industry' ? 8 : 9);
  if (cluster === 'industry') {
    blogSlugs.push(rotate(
      ['how-much-does-a-website-cost-small-business-2026', 'how-to-choose-a-web-design-agency', 'how-to-get-more-leads-from-your-website'],
      slug,
    ));
  }
  return { services: [...new Set(serviceSlugs)].map(svc), blogs: blogSlugs.map(post), questionnaire: questionnaireForService(serviceSlugs[0]) };
}

const SERVICE_BLOGS: Record<string, string[]> = {
  'web-design': ['how-much-does-a-website-cost-small-business-2026', 'how-to-choose-a-web-designer', 'web-design-trends-2026'],
  'website-redesign': ['website-redesign-cost-small-business-2026', 'website-redesign-checklist-2027', 'signs-website-losing-customers'],
  'landing-page-design': ['how-much-does-a-landing-page-cost-2026', 'how-to-increase-website-conversion-rate-small-business', 'how-to-get-more-leads-from-your-website'],
  'ecommerce-web-development': ['how-much-does-an-ecommerce-website-cost-2026', 'how-to-start-selling-online-small-business', 'woocommerce-vs-shopify-small-business'],
  'shopify-conversion-rate-optimization': ['how-much-does-a-shopify-website-cost-2026', 'shopify-vs-wordpress-small-business', 'how-to-increase-website-conversion-rate-small-business'],
  'search-engine-optimization-seo': ['local-seo-services-small-business-2026', 'why-is-my-website-not-showing-on-google', 'how-much-does-seo-cost-small-business-2027'],
  'answer-engine-optimization-aeo-geo': ['seo-trends-2027-small-business', 'local-seo-playbook-2026', 'why-is-my-website-not-showing-on-google'],
  'ai-chatbot-development': ['ai-website-builder-vs-hiring-a-web-designer', 'how-to-add-online-booking-to-your-website', 'how-to-get-more-leads-from-your-website'],
  'lead-generation': ['how-to-get-more-leads-from-your-website', 'how-to-get-more-google-reviews-small-business', 'how-to-increase-website-conversion-rate-small-business'],
  'branding': ['how-much-does-a-logo-cost-small-business', 'web-design-trends-2026', 'how-to-write-website-content-small-business'],
  'logo-design': ['how-much-does-a-logo-cost-small-business', 'web-design-trends-2026', 'small-business-website-checklist-2027'],
  'mascot-logo': ['how-much-does-a-logo-cost-small-business', 'web-design-trends-2026', 'small-business-website-checklist-2027'],
  'ThreeDlogo': ['how-much-does-a-logo-cost-small-business', 'web-design-trends-2026', 'avatar-fire-and-ash-immersive-website-experience'],
  'social-media-marketing-smm': ['how-to-get-more-google-reviews-small-business', 'how-to-get-more-leads-from-your-website', 'stranger-things-lessons-for-your-business-website'],
  'video-editing': ['avatar-fire-and-ash-immersive-website-experience', 'avengers-doomsday-website-teamwork-lessons', 'harry-potter-lessons-for-your-business-website'],
  'mobile-app-development': ['how-to-add-online-booking-to-your-website', 'how-long-does-it-take-to-build-a-website', 'website-accessibility-checklist-small-business'],
  'custom-development': ['how-long-does-it-take-to-build-a-website', 'ai-website-builder-vs-hiring-a-web-designer', 'how-to-improve-website-speed-small-business'],
  'enterprise-software-development': ['how-long-does-it-take-to-build-a-website', 'how-to-add-online-booking-to-your-website', 'how-to-choose-a-web-design-agency'],
  'custom-crm-development': ['how-to-get-more-leads-from-your-website', 'how-to-add-online-booking-to-your-website', 'how-to-choose-a-web-design-agency'],
  'ebook-services': ['how-to-write-website-content-small-business', 'the-odyssey-lessons-for-building-a-website', 'harry-potter-lessons-for-your-business-website'],
};
const SERVICE_RELATED: Record<string, string[]> = {
  'web-design': ['website-redesign', 'landing-page-design', 'search-engine-optimization-seo'],
  'website-redesign': ['web-design', 'landing-page-design', 'answer-engine-optimization-aeo-geo'],
  'landing-page-design': ['lead-generation', 'shopify-conversion-rate-optimization', 'web-design'],
  'ecommerce-web-development': ['shopify-conversion-rate-optimization', 'search-engine-optimization-seo', 'ai-chatbot-development'],
  'shopify-conversion-rate-optimization': ['ecommerce-web-development', 'landing-page-design', 'ai-chatbot-development'],
  'search-engine-optimization-seo': ['answer-engine-optimization-aeo-geo', 'lead-generation', 'web-design'],
  'answer-engine-optimization-aeo-geo': ['search-engine-optimization-seo', 'ai-chatbot-development', 'web-design'],
  'ai-chatbot-development': ['answer-engine-optimization-aeo-geo', 'lead-generation', 'custom-development'],
  'lead-generation': ['landing-page-design', 'ai-chatbot-development', 'social-media-marketing-smm'],
  'branding': ['logo-design', 'mascot-logo', 'web-design'],
  'logo-design': ['branding', 'mascot-logo', 'ThreeDlogo'],
  'mascot-logo': ['logo-design', 'ThreeDlogo', 'branding'],
  'ThreeDlogo': ['logo-design', 'mascot-logo', 'video-editing'],
  'social-media-marketing-smm': ['video-editing', 'lead-generation', 'branding'],
  'video-editing': ['social-media-marketing-smm', 'branding', 'ThreeDlogo'],
  'mobile-app-development': ['custom-development', 'web-design', 'ai-chatbot-development'],
  'custom-development': ['enterprise-software-development', 'custom-crm-development', 'mobile-app-development'],
  'enterprise-software-development': ['custom-crm-development', 'custom-development', 'mobile-app-development'],
  'custom-crm-development': ['enterprise-software-development', 'custom-development', 'lead-generation'],
  'ebook-services': ['branding', 'social-media-marketing-smm', 'web-design'],
};

export function relatedForService(slug: string): { services: InternalLink[]; blogs: InternalLink[]; stories: InternalLink[]; questionnaire: InternalLink } {
  return {
    services: (SERVICE_RELATED[slug] ?? []).map(svc),
    blogs: (SERVICE_BLOGS[slug] ?? []).map(post),
    stories: storiesForService(slug),
    questionnaire: questionnaireForService(slug),
  };
}


export const STORY_TITLES: Record<string, string> = {
  "ace-auto-sales": "Ace Auto Sales Success Story",
  "aroma-coffee": "Aroma Coffee Success Story",
  "bunky-boutique": "Bunky Boutique Success Story",
  "couture-grooming": "Couture Grooming Success Story",
  "inspire-nail-bar": "Inspire Nail Bar Success Story",
  "kicks-of-chicago": "Kicks of Chicago Success Story",
  "northstar-properties": "Northstar Properties Success Story",
  "push-gym": "Push Gym Success Story",
  "ram-roofing": "RAM Roofing Success Story"
};
const STORY_SLUGS = Object.keys(STORY_TITLES);
const story = (slug: string): InternalLink => ({ href: `/stories/${slug}`, label: STORY_TITLES[slug] });
const STORY_SERVICES: Record<string, string[]> = {
  'ace-auto-sales': ['custom-development', 'ecommerce-web-development', 'search-engine-optimization-seo'],
  'aroma-coffee': ['branding', 'logo-design', 'social-media-marketing-smm'],
  'bunky-boutique': ['ecommerce-web-development', 'branding', 'mascot-logo'],
  'couture-grooming': ['web-design', 'branding', 'video-editing'],
  'inspire-nail-bar': ['web-design', 'social-media-marketing-smm', 'logo-design'],
  'kicks-of-chicago': ['ecommerce-web-development', 'video-editing', 'ThreeDlogo'],
  'northstar-properties': ['web-design', 'lead-generation', 'search-engine-optimization-seo'],
  'push-gym': ['web-design', 'lead-generation', 'video-editing'],
  'ram-roofing': ['web-design', 'lead-generation', 'search-engine-optimization-seo'],
};
export function relatedForStory(slug: string): { services: InternalLink[]; blogs: InternalLink[]; stories: InternalLink[]; questionnaire: InternalLink } {
  const serviceSlugs = STORY_SERVICES[slug] ?? ['web-design', 'branding'];
  return {
    services: serviceSlugs.map(svc),
    blogs: ['how-much-does-a-website-cost-small-business-2026', 'how-to-choose-a-web-design-agency', 'how-to-get-more-leads-from-your-website'].map(post),
    stories: ring(STORY_SLUGS, slug, 3).map(story),
    questionnaire: questionnaireForService(serviceSlugs[0]),
  };
}
export const STORIES_RELATED = {
  questionnaire: QUESTIONNAIRE_LINK,
  services: ['web-design', 'branding', 'logo-design', 'mascot-logo', 'ThreeDlogo', 'video-editing', 'ebook-services', 'ecommerce-web-development'].map(svc),
  blogs: ['how-much-does-a-website-cost-small-business-2026', 'how-to-choose-a-web-design-agency', 'how-to-get-more-leads-from-your-website'].map(post),
  stories: STORY_SLUGS.slice(0, 3).map(story),
};
function storiesForService(slug: string): InternalLink[] {
  const start = [...slug].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % STORY_SLUGS.length;
  return [0, 3, 6].map((step) => story(STORY_SLUGS[(start + step) % STORY_SLUGS.length]));
}

export const PRICING_RELATED = {
  questionnaire: QUESTIONNAIRE_LINK,
  services: ['web-design', 'website-redesign', 'landing-page-design', 'ecommerce-web-development', 'search-engine-optimization-seo', 'ai-chatbot-development', 'logo-design', 'mascot-logo', 'ThreeDlogo', 'video-editing', 'ebook-services'].map(svc),
  stories: ['aroma-coffee', 'bunky-boutique', 'ram-roofing'].map(story),
  blogs: ['how-much-does-a-website-cost-small-business-2026', 'how-much-does-a-website-cost-2027', 'website-redesign-cost-small-business-2026', 'how-much-does-an-ecommerce-website-cost-2026'].map(post),
};
export const CONTACT_RELATED = {
  questionnaire: QUESTIONNAIRE_LINK,
  services: ['web-design', 'branding', 'search-engine-optimization-seo', 'ecommerce-web-development', 'lead-generation', 'mobile-app-development', 'mascot-logo', 'ThreeDlogo', 'video-editing', 'ebook-services'].map(svc),
  stories: ['push-gym', 'inspire-nail-bar', 'northstar-properties'].map(story),
  blogs: ['how-to-choose-a-web-design-agency', 'how-much-does-a-website-cost-small-business-2026', 'how-long-does-it-take-to-build-a-website'].map(post),
};

