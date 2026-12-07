/**
 * Additional content filled in from D:\Tradecare\tradecare-content.md
 * (taken from the original tradecareafrica.com site on 2026-11-13).
 *
 * Only adds data that was missing from this project. Where the source disagreed
 * with existing text here, the existing text was kept; see CONTENT-NOTES.md.
 */

/** Founding year confirmed by the company (tradecare-content.md Change Log, Update 1). */
export const FOUNDED_YEAR = 2014;
/** Calculated so it stays correct. Static pages fix this at build time, so rebuild at least yearly. */
export const YEARS_IN_OPERATION = new Date().getFullYear() - FOUNDED_YEAR;

export const CONTACT_EXTRA = {
  phoneMobile: '(+254) 114 171 636',
  streetAddress: '106 Mwimuto/Kibichiku, Next to ACK Emmanuel Church, Nairobi, Kenya',
  facebook: 'https://web.facebook.com/tradecareafrica/',
  promoVideo: 'https://www.youtube.com/watch?v=rzfmZC3kg3M',
  // Map coordinates live in LOCATION (src/lib/site.ts).
  // TODO(confirm): street address text kept unchanged; confirm it still matches the new pin (-1.2283976, 36.7431617).
};

/** Strategic Website Guide v1.1, section 3.1. */
export const MISSION =
  'To transform African agricultural value chains by providing integrated platform solutions that enable farmers, processors and exporters to access premium markets, adopt sustainable production practices and build resilient, profitable businesses.';

/** Strategic Website Guide v1.1, section 3.2. */
export const VISION =
  'An African agricultural sector where smallholder farmers, cooperatives and exporters have seamless access to certification, knowledge, data, technical support and market connections through integrated digital platforms.';

/** Swahili translation of MISSION, used on the home page (src/app/page.tsx). */
export const MISSION_SW =
  'Kubadilisha minyororo ya thamani ya kilimo barani Afrika kwa kutoa suluhisho jumuishi za kidijitali zinazowezesha wakulima, wasindikaji na wasafirishaji kufikia masoko ya hali ya juu, kutumia mbinu endelevu za uzalishaji, na kujenga biashara imara na zenye faida.';

/** Swahili translation of VISION, used on the home page (src/app/page.tsx). */
export const VISION_SW =
  'Sekta ya kilimo barani Afrika ambapo wakulima wadogo, vyama vya ushirika na wasafirishaji wanapata kwa urahisi uthibitisho, maarifa, data, msaada wa kiufundi na miunganisho ya soko kupitia mifumo jumuishi ya kidijitali.';

/**
 * Strategic Website Guide v1.1, section 3.3.
 * Value 1 is reworded: the guide calls Tradecare an accredited certification body, which conflicts
 * with the agreed T-Cert positioning (software sold to certification bodies). TODO(confirm) wording.
 */
export const CORE_VALUES = [
  {
    title: 'Integrity and technical excellence',
    short: 'We hold ourselves to the standards we help others meet.',
    text: 'We work with integrity, impartiality and technical competence across every product, from field support to the certification software certification bodies rely on.',
  },
  {
    title: 'Customer-centric innovation',
    short: 'We build what our customers actually need.',
    text: 'Our services and platforms respond to real customer needs identified through ongoing market engagement, not to technology trends.',
  },
  {
    title: 'Sustainable agriculture',
    short: 'Healthy soils and profitable farms go together.',
    text: 'We promote organic and regenerative practices and environmental sustainability as pathways to both ecological health and economic prosperity.',
  },
  {
    title: 'Inclusive economic development',
    short: 'Smallholder farmers share in the value.',
    text: 'We prioritise delivery models that include smallholder farmers in value chains, so the economic benefits reach farming communities.',
  },
  {
    title: 'Transparency and data-driven decisions',
    short: 'Shared evidence leads to better outcomes.',
    text: 'Transparent data sharing and evidence-based management improve outcomes for everyone in the value chain.',
  },
];

export const WHY_CHOOSE_US_INTRO = `With over ${YEARS_IN_OPERATION} years of experience in developing market systems across global and domestic value chains, we bring proven strategies, localized insights, and a track record of real-world impact.`;

export const WHY_CHOOSE_US = [
  {
    title: 'Qualified Experts',
    text: 'As a women-owned and women-led social enterprise, we pride ourselves on an expert team driven by values of equity, excellence, and Afrocentric innovation.',
  },
  {
    title: 'We Are Connected',
    text: "We're deeply connected to a robust ecosystem of sector specialists, research institutions, and market actors—giving you access to cutting-edge insights, partnerships, and growth opportunities.",
  },
];

/** Track-record figures from the original site. Years are calculated from FOUNDED_YEAR. */
export const TRACK_RECORD = [
  { value: String(YEARS_IN_OPERATION), label: 'Years Experience' },
  { value: '3000', label: 'Extension Services' },
  { value: '26', label: 'Research Studies' },
  { value: '7', label: 'Agrarian Projects' },
  { value: '32', label: 'Nutrition Gardens' },
];

/**
 * Programme and research track record. This is experience that shaped the five products,
 * not a separate service line Tradecare sells.
 */
export const PROGRAMME_EXPERIENCE_INTRO =
  'Before and alongside our five products, Tradecare has worked with the private sector, development partners and research institutions on programmes that improve agricultural markets and food systems, and on research that informs policy. That experience shapes how the products work today.';

export const PROGRAMME_EXPERIENCE = [
  {
    title: 'Agricultural extension programmes',
    summary:
      'Tradecare has delivered youth-led, tech-enabled agricultural extension and advisory programmes with smallholders: trained agricultural advisors, backed by technical experts, working closely with farmers on productivity, food safety compliance and sustainable growth. This experience is now carried forward by Zao Safi, with records kept in Farm Data Pod.',
    points: [
      'Extension and advisory: farm data registration using the RASTA model (Register, Analyse, Share, Train and coach farmers to Act), with e-learning for young graduate extension agents.',
      'Inputs and technology: pre-competitive partnerships with input and technology providers to improve the availability, accessibility and affordability of inputs.',
      'Aggregation and market facilitation: commercial buyers sustaining demand under result-based extension, lowering costs and improving commercial viability.',
      'Sustainability certification preparation: helping farmer groups reach and maintain certification, supported by the digital platform.',
    ],
  },
  {
    title: 'Research and impact studies',
    summary:
      'Tradecare has carried out actionable research and market system diagnostics with development partners, universities and private sector actors. The studies have informed policy, investment decisions and interventions that improve livelihoods and value chains.',
    points: [
      'Research partner to development research organisations, universities and the private sector.',
      'Research in agriculture, renewable energy, and water for productive use.',
      'Topics include gender, food safety, environmental and social compliance, inclusivity, skills development and labour.',
    ],
  },
  {
    title: 'Agrarian programme implementation',
    summary:
      'With development organisations, Tradecare has designed and implemented agricultural programmes that strengthen agri-SMEs, organise supply chains, build institutional capacity, and improve food system resilience, compliance and market access.',
    points: [
      'Helping SMEs organise their supply chains, build long-term links with farmers and other suppliers, and improve internal systems.',
      'Food systems for peri-urban households (nutrition and kitchen gardens), institutions (companies and schools) and informal settlements.',
      'Environmental, Social and Governance (ESG) strategy design for companies.',
    ],
  },
  {
    title: 'Agri-nutrition gardens',
    summary:
      'Tradecare has built agri-nutrition gardens designed for food security and water efficiency. Each garden has a base-reservoir irrigation system that stores water for gradual crop uptake, giving nutritious produce even where water is scarce. The gardens support household nutrition, involve women and youth, and serve as learning sites in schools and communities.',
    points: [
      'Kitchen gardens for urban and peri-urban homes: fresh produce at the doorstep, improving food security and cutting food spending.',
      'Nutrition gardens for schools and institutions: a base water reservoir feeds crops through an irrigation wick; each package included quality seedlings, organic and biological inputs, a production manual and access to e-learning.',
    ],
  },
];

export const NUTRITION_GARDEN_PHOTOS = Array.from({ length: 12 }, (_, i) => `/images/services/agri-nutrition/${i + 1}.jpg`);

export const RESEARCH_PORTFOLIO = [
  { period: '2022', country: 'Kenya', summary: 'Evaluation of opportunities for food safety public diplomacy to promote access to safe and healthy food for all in Kenya.' },
  { period: '2022', country: 'Kenya', summary: 'Evaluation of opportunities to reduce food waste and food loss in Nairobi urban markets through locally driven innovations and partnerships between food retailers and the circular economy. Development of gender and sexual harassment model policies and training of management and gender committees.' },
  { period: '2020–2021', country: 'Tanzania', summary: "Support to 16 companies in horticulture on women's labour issues, focusing on gender violence and sexual harassment." },
  { period: '2019–2021', country: 'Tanzania', summary: "Increasing competitiveness of Tanzania's horticulture, tea and coffee sectors through wider adoption of standards. Developed guidelines and conducted TOT for 150 extension workers and 15 auditors on sustainability standards, focusing on gender and youth." },
  { period: '2016–2020', country: 'Kenya', summary: 'Higher-education practical training project by Wageningen University with Meru University and Tradecare Africa. Tradecare helped 6 TVETs mainstream gender and marginalized communities in curriculum development, policies and procedures.' },
  { period: '2020–2021', country: 'Ethiopia', summary: 'Multi-country, multi-year project analyzing industry organisations and key business partners in tea, coffee and horticulture value chains. The goal was to design technical-assistance and financial packages that bring smallholder farmers, especially women, into national and international value chains.' },
];

/** "Our Partners & Network" (About page). Replaced the former "Subsidiaries" section. */
export const PARTNER_NETWORK_INTRO =
  'Tradecare does not work alone. We work with certification bodies, development partners, industry associations, universities and buyers so that farmers can be trained, supported, traced, certified and sold to buyers who pay for quality.';

/** Partner tiles for Home and About. `logo` only where a file exists in public/images; others render as text tiles. */
export const PARTNERS: { name: string; role: string; logo?: string; href?: string }[] = [
  { name: 'React Cert Africa', role: 'Certification body that uses T-Cert', logo: '/images/logos/react-cert-africa.png', href: 'https://www.reactcertafrica.com' },
  { name: 'IDH', role: 'Programme partner', logo: '/images/logos/partners/idh.svg', href: 'https://www.idhsustainabletrade.com' },
  { name: 'Embassy of the Netherlands', role: 'Programme partner', logo: '/images/logos/partners/nl-embassy.svg', href: 'https://www.netherlandsandyou.nl/web/kenya' },
  { name: 'Fresh Produce Exporters Association', role: 'Industry partner', logo: '/images/logos/partners/fpeak.png', href: 'https://fpeak.org' },
  { name: 'Jungle Nuts', role: 'Value chain partner', logo: '/images/logos/partners/jungle-nuts.png' },
  { name: 'Wageningen University', role: 'Research and education partner', logo: '/images/logos/partners/wageningen.svg', href: 'https://www.wur.nl/en' },
  { name: 'Meru University', role: 'Research and education partner', logo: '/images/logos/partners/meru-university.png', href: 'https://www.must.ac.ke' },
  { name: 'Carrefour Kenya', role: 'Retail buyer', logo: '/images/logos/partners/carrefour.svg', href: 'https://www.carrefour.ke' },
  { name: 'QuickMart', role: 'Retail buyer', logo: '/images/logos/partners/quickmart.png', href: 'https://www.quickmart.co.ke' },
];

export const PARTNER_NETWORK = [
  {
    name: 'React Cert Africa',
    role: 'Certification body that uses T-Cert',
    image: '/images/logos/react-cert-africa.png',
    href: 'https://www.reactcertafrica.com',
    points: [
      'Independent product and management system certification body, operating since 2017 (React Cert Africa’s own history).',
      'Uses T-Cert, Tradecare’s certification management software, to run its certification work.',
      'Accredited to a combined management system of ISO/IEC 17021:2015 and ISO/IEC 17065:2012.',
      'Certifies against ISO 9001, ISO 14000, ISO 22000, GLOBALG.A.P. Integrated Farm Assurance (IFA), KS 17058 Part II and Chain of Custody.',
      'Approval to offer FSSC 22000 in progress.',
    ],
  },
];

export const PAST_PROJECTS = [
  {
    title: 'Piloting Delivery System for Fruits & Vegetables',
    category: 'Logistics Solution',
    period: '2020–2021',
    image: '/images/projects/Untitled design/1.png',
    text: 'A pilot to deliver fresh fruits and vegetables from GLOBALG.A.P.-certified export-horticulture farmers into a streamlined domestic market supply chain.',
  },
  {
    title: 'Agri-Nutrition Improvement Project',
    category: 'Agriculture Solution',
    period: '2021–2022 · with Fairtrade Africa',
    image: '/images/projects/2.png',
    text: "Built agri-nutrition gardens on 22 flower farms across Kenya. The fresh fruits and vegetables were sold to workers at low cost. Also trained and built the capacity of workers' committees on sustainable management, and prepared organic growing guides for end users.",
  },
  {
    title: 'Macadamia Value Chain Development Project',
    category: 'Development Solution',
    period: '2016–2020 · with FMS and Jungle Nuts · Embu County',
    image: '/images/projects/3.png',
    text: 'Focused on macadamia productivity, quality, and aggregation. Mobilized 2,000 farmers into clusters of 100. Helped the clusters link to markets, plant more macadamia, and aggregate and market their nuts together.',
  },
  {
    title: 'Voluntary Sustainability Standards (VSS) Capacity Building',
    category: 'Consultancy Solution',
    period: 'Tanzania · tea, coffee, horticulture',
    image: '/images/projects/4.png',
    text: 'Prepared VSS guides and trained 30 extension workers to teach farmers how to implement VSS.',
  },
];

export const PAST_PARTNERS = ['Fairtrade Africa', 'FMS', 'Jungle Nuts', 'Wageningen University', 'Meru University'];

/** Staff from the original site. Joyce Gema is omitted: she is already on the Team page. */
export const WIDER_TEAM = [
  { name: 'Rose Githumbi', role: 'Business Development Manager', image: '/images/Rose Formatted.png' },
  { name: 'Lisa Marie', role: 'Admin', image: '/images/team/4.png' },
  { name: 'Tabitha Wanjiku', role: 'Accountant', image: '/images/team/3.png' },
  { name: 'Owen Francis', role: 'Technical Engineer', image: '/images/team/2.png' },
  { name: 'Stanley Muhuhi', role: 'Agronomist', image: '/images/team/5.png' },
];

/* ── Home page content (design file "TA · Home · Desktop" and Strategic Website Guide v1.1) ── */

export const HOME_PROBLEMS = [
  { title: 'Too many providers.', text: 'Farmers juggle trainers, buyers, auditors and apps that never talk to each other.' },
  { title: 'Proof is hard.', text: 'Buyers and EU rules demand records most farms cannot produce.' },
  { title: 'Value is lost.', text: 'Without data or certification, good produce sells below its worth.' },
];

/** Swahili translation of HOME_PROBLEMS, same order. */
export const HOME_PROBLEMS_SW = [
  { title: 'Watoa huduma wengi mno.', text: 'Wakulima hushughulika na wakufunzi, wanunuzi, wakaguzi na programu zisizowasiliana.' },
  { title: 'Uthibitisho ni mgumu.', text: 'Wanunuzi na sheria za Umoja wa Ulaya hudai rekodi ambazo mashamba mengi hayana.' },
  { title: 'Thamani hupotea.', text: 'Bila data au uthibitisho, mazao bora huuzwa chini ya thamani yake halisi.' },
];

/** Guide 8.4 Data Flow Architecture. */
export const DATA_FLOWS = [
  { from: 'T-Cert', to: 'Farm Data Pod', what: 'Certification status, audit findings, compliance requirements' },
  { from: 'Farm Data Pod', to: 'T-Cert', what: 'Farm records, activity logs, pre-audit documentation' },
  { from: 'Farm Data Pod', to: 'Tradecare Market', what: 'Traceability data, quality records, verified origins' },
  { from: 'Tradecare Academy', to: 'All products', what: 'Training completion status, credential verification' },
  { from: 'Zao Safi', to: 'Farm Data Pod', what: 'Extension visit records, recommendations, soil tests' },
  { from: 'All products', to: 'Tradecare dashboard', what: 'Aggregated statistics and impact metrics' },
];

/** Swahili translation of DATA_FLOWS' `what` field, same order ('from'/'to' are product names and stay as-is). */
export const DATA_FLOWS_WHAT_SW = [
  'Hali ya uthibitisho, matokeo ya ukaguzi, mahitaji ya uzingatiaji',
  'Rekodi za shamba, kumbukumbu za shughuli, nyaraka za kabla ya ukaguzi',
  'Data ya ufuatiliaji, rekodi za ubora, vyanzo vilivyothibitishwa',
  'Hali ya kukamilisha mafunzo, uthibitisho wa vyeti',
  'Rekodi za ziara za ugani, mapendekezo, vipimo vya udongo',
  'Takwimu za jumla na vipimo vya matokeo',
];

/** Guide 4.4 Traditional vs. Control Tower Approach. */
export const CONTROL_TOWER_COMPARISON = [
  { traditional: 'Multiple service providers with no coordination', tower: 'Single integrated platform with unified governance' },
  { traditional: 'Fragmented data across disconnected systems', tower: 'Shared data architecture enabling cross-service insights' },
  { traditional: 'Farmer manages multiple relationships', tower: 'Single relationship with comprehensive support' },
  { traditional: 'Inconsistent service quality', tower: 'Standardised excellence across all touchpoints' },
  { traditional: 'Limited visibility into operations', tower: 'End-to-end transparency and traceability' },
];

/** Swahili translation of CONTROL_TOWER_COMPARISON, same order. */
export const CONTROL_TOWER_COMPARISON_SW = [
  { traditional: 'Watoa huduma wengi wasioratibiana', tower: 'Jukwaa moja jumuishi lenye uongozi mmoja' },
  { traditional: 'Data iliyogawanyika kwenye mifumo isiyounganika', tower: 'Muundo wa data unaoshirikiwa unaowezesha uelewa kati ya huduma' },
  { traditional: 'Mkulima husimamia uhusiano mbalimbali', tower: 'Uhusiano mmoja wenye msaada kamili' },
  { traditional: 'Ubora wa huduma usio sawa', tower: 'Ubora ulioratibiwa katika kila hatua' },
  { traditional: 'Uwazi mdogo kuhusu shughuli', tower: 'Uwazi na ufuatiliaji wa mwanzo hadi mwisho' },
];

/** Placeholders from the design. Replace with real, approved quotes. */
export const TESTIMONIALS = [
  { quote: '[Quote — to collect]. One or two sentences from an exporter about the result they got.', name: '[Name]', role: '[Role, organisation]', type: 'Exporter' },
  { quote: '[Quote — to collect]. One or two sentences from a cooperative leader about the result they got.', name: '[Name]', role: '[Role, organisation]', type: 'Cooperative leader' },
  { quote: '[Quote — to collect]. One or two sentences from a development partner about the result they got.', name: '[Name]', role: '[Role, organisation]', type: 'Development partner' },
];
