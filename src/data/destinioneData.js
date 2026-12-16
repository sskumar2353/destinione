export const SITE_META = {
  brand: 'DESTINY COMMUNICATIONS',
  shortBrand: 'DESTINIONE',
  tagline: 'Transforming Media. Transforming Lives.',
  heroDescription:
    'An editorial, technology, and creative ecosystem empowering minds through responsible journalism, multilingual publishing, software engineering, branding, and leadership development.',
  aboutHeading: 'Responsible media shapes minds. Purposeful technology scales their reach.',
  aboutBody:
    'At Destiny Communications, we believe in the transformative power of media to educate, uplift, and inspire positive change. Operating from Hyderabad across printing, translation, editing, news analysis, engineering, branding, and learning pathways, we help organizations publish clearly and cultivate the next generation of thoughtful leaders.',
  extendedStory:
    'Founded around a commitment to responsible media consumption and youth empowerment, Destiny Communications brings together editorial craft and modern digital execution. Whether producing flagship print imprints in regional languages, covering national and sporting stories at Destiny News, building connected IoT and web platforms under Destiny Tech, or mentoring cohorts through Destiny L&D, every division works as part of one cohesive mission.',
  location: 'Hyderabad, Telangana, India',
  email: 'info@destinione.com',
  copyright: '© 2026 Destiny Communications',
};

export const NAV_ITEMS = [
  { id: 'ecosystem', label: 'Divisions', number: '01' },
  { id: 'workflow', label: 'Workflow', number: '02' },
  { id: 'ai-studio', label: 'AI Studio', number: '03' },
  { id: 'why-destinione', label: 'Why Destinione', number: '04' },
  { id: 'our-story', label: 'Our Story', number: '05' },
];

export const CREDIBILITY_ECOSYSTEM_ITEMS = [
  '6 Divisions',
  'Media & News',
  'Technology',
  'Branding',
  'Publishing',
  'Learning & L&D',
  'Merchandise',
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Tell us what you need',
    description:
      'Share your audience, publication, product, or campaign goal using our project brief or AI Studio planner.',
  },
  {
    step: '02',
    title: 'Choose the right division',
    description:
      'Connect directly with News, Tech, Branding, Publishing, Learning, or Merch—or combine multiple teams.',
  },
  {
    step: '03',
    title: 'We build, publish & deliver',
    description:
      'Editors, translators, engineers, and designers collaborate from prototype or manuscript to final release.',
  },
  {
    step: '04',
    title: 'Launch and grow',
    description:
      'Roll out across print, web, and social platforms with ongoing editorial clarity and technical support.',
  },
];

export const ECOSYSTEM_NODES = [
  {
    id: 'news',
    label: 'News',
    fullLabel: 'Destiny News',
    role: 'Editorial & Analysis',
    accent: 'lime',
    position: 'top',
  },
  {
    id: 'branding',
    label: 'Branding',
    fullLabel: 'Destiny Branding',
    role: 'Identity & Social',
    accent: 'violet',
    position: 'left',
  },
  {
    id: 'tech',
    label: 'Technology',
    fullLabel: 'Destiny Tech',
    role: 'Web, IoT & Data',
    accent: 'cyan',
    position: 'right',
  },
  {
    id: 'publishing',
    label: 'Publishing',
    fullLabel: 'Destiny Publishing',
    role: 'Print & Translation',
    accent: 'lime',
    position: 'bottom-left',
  },
  {
    id: 'ld',
    label: 'Learning',
    fullLabel: 'Destiny L&D',
    role: 'Leadership Pathways',
    accent: 'cyan',
    position: 'bottom-right',
  },
];

export const DIVISIONS_LIST = [
  {
    id: 'news',
    name: 'Destiny News',
    category: 'Media & Journalism',
    eyebrow: 'Real-Time Journalism & Youth Perspective',
    headline: 'Insightful Reporting. Responsible Media.',
    description:
      'Curated coverage across Latest in India, Sports, and multi-angle News Analysis built to inform and cultivate critical thinkers.',
    visualType: 'news',
    accentKey: 'lime',
    spanClass: 'lg:col-span-7',
    highlights: [
      {
        title: 'Latest In India',
        tag: 'National Desk',
        summary: 'Verified regional & national stories with civic context and policy clarity for young readers.',
        metric: 'Editorial Desk',
      },
      {
        title: 'Sports',
        tag: 'Athletics & Culture',
        summary: 'Match breakdowns, emerging talent spotlights, and grassroots sporting stories across India.',
        metric: 'Sports Coverage',
      },
      {
        title: 'News Analysis',
        tag: 'Editorial Lab',
        summary: 'Multi-angle fact synthesis explaining the context behind headlines without sensationalism.',
        metric: 'Deep Dives',
      },
    ],
    footerNote: 'Paired with editorial readability & regional translation workflows in AI Studio.',
  },
  {
    id: 'tech',
    name: 'Destiny Tech',
    category: 'Engineering & Product',
    eyebrow: 'Engineering & Digital Craft',
    headline: 'Building Skills. Driving Innovation. Empowering the Future.',
    description:
      'End-to-end engineering across IoT, Web Development, Graphic Design, Embedded Systems, RPA, and Data Science.',
    visualType: 'tech',
    accentKey: 'cyan',
    spanClass: 'lg:col-span-5',
    highlights: [
      {
        title: 'IoT (Internet of Things)',
        tag: '01 · Connected Systems',
        summary: 'Smart sensor networks, telemetry pipelines, and edge-to-cloud device dashboards.',
        metric: 'Edge + Cloud',
      },
      {
        title: 'Web Development',
        tag: '02 · Full-Stack Apps',
        summary: 'High-speed React & modern web platforms crafted for clarity, scale, and interactivity.',
        metric: 'Modern Web',
      },
      {
        title: 'Graphic Design',
        tag: '03 · Visual Systems',
        summary: 'Brand systems, editorial layouts, social graphics, and publication-ready creative assets.',
        metric: 'Design Craft',
      },
      {
        title: 'Embedded Systems',
        tag: '04 · Hardware Logic',
        summary: 'Microcontroller firmware, real-time control boards, and custom hardware prototyping.',
        metric: 'Hardware',
      },
      {
        title: 'RPA (Robotic Process Automation)',
        tag: '05 · Workflow Bots',
        summary: 'Automated back-office workflows that eliminate repetitive manual data operations.',
        metric: 'Automation',
      },
      {
        title: 'Data Science',
        tag: '06 · Predictive AI',
        summary: 'Actionable analytics, forecasting models, and decision intelligence pipelines.',
        metric: 'Analytics',
      },
    ],
    footerNote: 'Scope a technical discovery sprint directly from Start a Project.',
  },
  {
    id: 'branding',
    name: 'Destiny Branding',
    category: 'Creative & Identity',
    eyebrow: 'Multi-Platform Storytelling',
    headline: 'Crafting Identity. Building Influence. Inspiring Trust.',
    description:
      'Strategic digital storytelling across YouTube, Instagram, and Facebook—blending video features, news analysis, and special reports.',
    visualType: 'branding',
    accentKey: 'violet',
    spanClass: 'lg:col-span-5',
    highlights: [
      {
        title: 'News Analysis',
        tag: 'Thought Leadership',
        summary: 'Authority-building commentary segments formatted for high-retention digital feeds.',
        metric: 'YouTube · IG',
      },
      {
        title: 'Video Features',
        tag: 'Visual Production',
        summary: 'Documentary shorts, founder spotlights, and motion-first vertical storytelling.',
        metric: 'Video Studio',
      },
      {
        title: 'Social Media Engagement',
        tag: 'Community Growth',
        summary: 'Consistent publishing cadences across YouTube, Instagram, and Facebook.',
        metric: '3 Platforms',
      },
      {
        title: 'Special Reports',
        tag: 'Campaign Series',
        summary: 'High-impact cultural and community campaign series built to inspire public trust.',
        metric: 'Campaigns',
      },
    ],
    footerNote: 'Use the AI Studio Campaign Planner to draft your channel brief.',
  },
  {
    id: 'publishing',
    name: 'Destiny Publishing',
    category: 'Books & Print',
    eyebrow: 'Print, Translation & Editorial',
    headline: 'Ideas in Print. Voices with Purpose. Stories that Inspire.',
    description:
      'Partner with us to publish with purpose—combining precision editing, regional translation, and flagship Destiny Communications imprints.',
    visualType: 'publishing',
    accentKey: 'lime',
    spanClass: 'lg:col-span-7',
    highlights: [
      {
        title: 'The Man You Must Meet',
        tag: 'Destiny Imprint',
        summary: 'Flagship Destiny Communications publication crafted for clarity, reflection, and wide readership.',
        metric: 'Print & Digital',
      },
      {
        title: 'Choruses: Songs of Comfort & Praise',
        tag: 'Destiny Imprint',
        summary: 'Curated hymnal and chorus collection typeset for congregations, choirs, and personal devotion.',
        metric: 'Editorial Edition',
      },
      {
        title: 'The Life Story of Lord Jesus Christ (In the Way)',
        tag: 'Destiny Imprint',
        summary: 'Accessible narrative edition designed to inspire readers across generations and languages.',
        metric: 'Multilingual Ready',
      },
      {
        title: 'End-to-End Print & Translation',
        tag: 'Publishing Suite',
        summary: 'Manuscript editing, layout typesetting, regional translation, cover design, and print logistics.',
        metric: 'Full Production',
      },
    ],
    footerNote: 'Calculate copy runs and translation estimates inside AI Studio.',
  },
  {
    id: 'ld',
    name: 'Destiny L&D',
    category: 'Learning & Development',
    eyebrow: 'Training & Leadership',
    headline: 'Equipping Emerging Leaders for Real-World Impact.',
    description:
      'Structured growth tracks spanning Personal Growth, Professional Skills, Community & Impact, and 4-step Leadership Pathways.',
    visualType: 'ld',
    accentKey: 'cyan',
    spanClass: 'lg:col-span-6',
    highlights: [
      {
        title: 'Personal Growth',
        tag: 'Track 01',
        summary: 'Communication fluency, critical thinking, habits, and purposeful self-leadership.',
        metric: 'Foundation',
      },
      {
        title: 'Professional Skills',
        tag: 'Track 02',
        summary: 'Modern workplace tooling, media literacy, practical workflows, and project execution.',
        metric: 'Career Ready',
      },
      {
        title: 'Community & Impact',
        tag: 'Track 03',
        summary: 'Collaborative service initiatives and civic storytelling that uplift neighborhoods.',
        metric: 'Applied Work',
      },
      {
        title: 'Leadership Pathways',
        tag: 'Track 04',
        summary: 'Mentored 4-step equipping journeys turning learners into confident community mentors.',
        metric: '4-Step Path',
      },
    ],
    footerNote: 'Request workshop and cohort details through Talk to the Team.',
  },
  {
    id: 'merch',
    name: 'Destiny Merch',
    category: 'Purpose-Driven Goods',
    eyebrow: 'Apparel & Lifestyle',
    headline: 'Shop with purpose.',
    description:
      'Apparel, Accessories, and Lifestyle Products delivered through a clear four-step custom ordering workflow.',
    visualType: 'merch',
    accentKey: 'violet',
    spanClass: 'lg:col-span-6',
    highlights: [
      {
        title: 'Apparel',
        tag: 'Category',
        summary: 'Tees, hoodies, and event wear carrying clear messages of hope and purpose.',
        metric: 'Custom Wear',
      },
      {
        title: 'Accessories',
        tag: 'Category',
        summary: 'Everyday carry totes, badges, caps, and stationery built for youth & teams.',
        metric: 'Custom Ready',
      },
      {
        title: 'Lifestyle Products',
        tag: 'Category',
        summary: 'Desk essentials, journals, and gift sets designed for creators and community leaders.',
        metric: 'Curated Sets',
      },
      {
        title: '4-Step Fulfillment',
        tag: 'How It Works',
        summary: '1. Choose Your Design → 2. Customize (Optional) → 3. Place Order → 4. Doorstep Delivery.',
        metric: 'Doorstep Delivery',
      },
    ],
    footerNote: 'Custom team and event orders available upon request.',
  },
];

export const WHY_DESTINIONE_POINTS = [
  {
    number: '01',
    title: 'Cross-disciplinary',
    summary:
      'A single ecosystem connecting journalism, multilingual publishing, software engineering, branding, learning pathways, and custom merchandise.',
  },
  {
    number: '02',
    title: 'AI-enabled',
    summary:
      'Interactive translation previews, editorial clarity checks, and production scoping tools accelerate preparation before human experts take over.',
  },
  {
    number: '03',
    title: 'Impact-driven',
    summary:
      'Committed to responsible media that educates and inspires youth, nurturing thoughtful future leaders and constructive social change.',
  },
  {
    number: '04',
    title: 'Built for execution',
    summary:
      'From regional print runs and book imprints to IoT hardware, RPA bots, and web platforms, deliverables move cleanly from brief to release.',
  },
  {
    number: '05',
    title: 'Human-led',
    summary:
      'Seasoned editors, translators, engineers, and strategists review every manuscript, campaign, and build with precision and care.',
  },
];

export const AI_PROMPT_CATEGORIES = [
  {
    id: 'Campaign',
    example: 'I need a multi-platform youth awareness campaign across YouTube and Instagram',
    division: 'Destiny Branding',
    outputs: [
      'Narrative anchor & editorial voice brief',
      'Video feature + short-form reel cadence (YouTube, Instagram, Facebook)',
      'Special report companion article for Destiny News',
    ],
  },
  {
    id: 'Website',
    example: 'I need a modern web platform with IoT sensor telemetry or automated workflows',
    division: 'Destiny Tech',
    outputs: [
      'React / modern web architecture & responsive UI layout',
      'IoT / Embedded telemetry or RPA workflow automation scope',
      'Graphic design system & visual identity assets',
    ],
  },
  {
    id: 'Brand',
    example: 'I need a complete visual identity, custom merch kit, and launch storytelling',
    division: 'Destiny Branding',
    outputs: [
      'Brand identity guidelines & visual kit via Destiny Tech + Branding',
      'Custom apparel & lifestyle welcome packs via Destiny Merch',
      'Launch feature story & community rollout plan',
    ],
  },
  {
    id: 'Content',
    example: 'I need to edit, translate into Telugu or Hindi, and print a 140-page publication',
    division: 'Destiny Publishing',
    outputs: [
      'Manuscript editing, proofreading & regional translation',
      'Typesetting, cover layout & print run production schedule',
      'Readability check & cross-channel release notes',
    ],
  },
];

export const AI_TRANSLATION_SAMPLES = {
  English:
    'Destiny Communications empowers youth and communities through responsible journalism, multilingual publishing, and modern technology.',
  Telugu:
    'డెస్టినీ కమ్యూనికేషన్స్ బాధ్యతాయుతమైన జర్నలిజం, బహుభాషా ప్రచురణ మరియు ఆధునిక సాంకేతికత ద్వారా యువతను మరియు సమాజాలను శక్తివంతం చేస్తుంది.',
  Hindi:
    'डेस्टिनी कम्युनिकेशंस जिम्मेदार पत्रकारिता, बहुभाषी प्रकाशन और आधुनिक तकनीक के माध्यम से युवाओं और समुदायों को सशक्त बनाता है।',
  Tamil:
    'டெஸ்டினி கம்யூனிகேஷன்ஸ் பொறுப்பான இதழியல், பன்மொழி பதிப்பு மற்றும் நவீன தொழில்நுட்பத்தின் மூலம் இளைஞர்களையும் சமூகங்களையும் வலுப்படுத்துகிறது.',
};

export const AI_ANALYSIS_PRESETS = [
  {
    id: 'youth-tech',
    label: 'Youth Digital Literacy',
    text: 'Hyderabad student innovators are combining IoT sensors, local-language news briefs, and community workshops to solve civic water and energy challenges across Telangana.',
    clarityScore: 94,
    tone: 'Constructive · Future-Focused',
    recommendedHeadline: 'How Telangana Youth Are Pairing IoT & Local Media to Solve Civic Challenges',
    takeaways: [
      'Connects practical IoT & Data Science with community-level storytelling.',
      'Natural crossover feature for Destiny Tech and Destiny News (Latest In India).',
      'Strong candidate for a short Destiny Branding video feature.',
    ],
  },
  {
    id: 'print-revival',
    label: 'Multilingual Publishing',
    text: 'Translated print editions and curated study guides continue to anchor deep reading habits among regional campuses, bridging digital speed with lasting comprehension.',
    clarityScore: 91,
    tone: 'Reflective · Purpose-Driven',
    recommendedHeadline: 'Beyond the Scroll: Why Multilingual Print Still Shapes Deep Thinkers',
    takeaways: [
      'Pairs Destiny Publishing imprints with Destiny L&D reading pathways.',
      'Well-suited for Telugu and Hindi bilingual print editions.',
      'Can be bundled with Destiny Merch study kits for campus workshops.',
    ],
  },
];

export const MODAL_LOOKING_FOR_OPTIONS = [
  { id: 'Media', division: 'Destiny News', hint: 'News coverage, analysis, or editorial features' },
  { id: 'Technology', division: 'Destiny Tech', hint: 'Web dev, IoT, Embedded, RPA, Data Science, or Graphic Design' },
  { id: 'Branding', division: 'Destiny Branding', hint: 'Video features, social channels, or special reports' },
  { id: 'Publishing', division: 'Destiny Publishing', hint: 'Editing, regional translation, typesetting, or book printing' },
  { id: 'Learning', division: 'Destiny L&D', hint: 'Personal growth, professional skills, or leadership pathways' },
  { id: 'Something else', division: 'Destiny Merch', hint: 'Custom apparel, lifestyle kits, or multi-division projects' },
];
