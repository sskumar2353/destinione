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
    example: 'I need a complete visual identity, custom merchandise kit, and launch storytelling',
    division: 'Destiny Branding',
    outputs: [
      'Brand identity guidelines & visual kit via Destiny Tech + Branding',
      'Custom apparel & lifestyle welcome packs via Destiny Merchandise',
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
      'Can be bundled with Destiny Merchandise study kits for campus workshops.',
    ],
  },
];
