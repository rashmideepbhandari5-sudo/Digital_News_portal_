// Frontend-only sample content. No backend: everything lives in this file.

export const CATEGORIES = [
  {
    slug: "sports",
    name: "Sports",
    description: "Match reports, transfer news and athlete profiles from the pitch, the track and the arena. Follow the results that matter, the rivalries that define a season and the people behind the performances.",
    imageId: "1579952363873-27f3bade9f55",
    color: "#0369a1",
    tint: "#e0f2fe",
    gradient: "linear-gradient(135deg, #38bdf8 0%, #0369a1 100%)",
  },
  {
    slug: "politics",
    name: "Politics",
    description: "Clear coverage of parliament, elections and government policy. Understand the new laws, the debates behind them and the decisions that shape public life in your country and beyond.",
    imageId: "1529107386315-e1a2ed48a620",
    color: "#6d28d9",
    tint: "#ede9fe",
    gradient: "linear-gradient(135deg, #a78bfa 0%, #5b21b6 100%)",
  },
  {
    slug: "economy",
    name: "Economy",
    description: "Markets, interest rates, jobs and business growth explained in plain language. See how economic change reaches household budgets, small businesses and the wider job market.",
    imageId: "1611974789855-9c2a0a7236a3",
    color: "#047857",
    tint: "#d1fae5",
    gradient: "linear-gradient(135deg, #34d399 0%, #047857 100%)",
  },
  {
    slug: "social",
    name: "Social",
    description: "Stories about communities, education, health and everyday life. Meet the volunteers, teachers and neighbours making a difference, and follow the issues closest to home.",
    imageId: "1593113598332-cd288d649433",
    color: "#c2410c",
    tint: "#ffedd5",
    gradient: "linear-gradient(135deg, #fdba74 0%, #c2410c 100%)",
  },
];

export const ARTICLES = [
  {
    id: 1,
    category: "politics",
    title: "Parliament passes landmark digital privacy bill after month-long debate",
    summary:
      "The new law sets clear limits on how companies collect and store personal data, with fines for repeat violations.",
    body: [
      "After four weeks of committee hearings and amendments, lawmakers approved the Digital Privacy Bill with a clear majority. The law requires explicit consent before personal data is sold to third parties and gives citizens the right to request a full copy of what is held about them.",
      "Supporters say the measure closes gaps that have existed for a decade. Critics argued that small businesses will struggle with compliance costs, and the government has promised a support fund and a six-month grace period for firms with fewer than fifty staff.",
    ],
    author: "Amara Osei",
    date: "2026-12-10",
    readTime: 5,
    tags: ["privacy", "parliament", "law", "data"],
    featured: true,
    trending: true,
  },
  {
    id: 2,
    category: "politics",
    title: "Turnout rises in urban districts for the first time in a decade",
    summary:
      "Electoral officials report the highest city participation since the last redistricting, especially among first-time voters.",
    body: [
      "Preliminary figures from the electoral commission show turnout in the largest urban districts climbed by nearly eight points compared with the previous local vote.",
      "Analysts point to a long campaign focused on housing and transport, along with a registration drive in schools and community centres.",
    ],
    author: "Daniel Reyes",
    date: "2026-12-08",
    readTime: 4,
    tags: ["elections", "voting", "urban"],
    featured: false,
    trending: false,
  },
  {
    id: 3,
    category: "politics",
    title: "Opposition calls for full transparency on infrastructure spending",
    summary:
      "A cross-party group wants every major contract published online before work begins, not after it is signed.",
    body: [
      "The group tabled a motion asking ministries to publish tender documents, budgets and progress reports in an open format.",
      "The government said it already publishes most contracts and will review the request in the spring session.",
    ],
    author: "Lena Hart",
    date: "2026-12-06",
    readTime: 3,
    tags: ["government", "transparency", "infrastructure"],
    featured: false,
    trending: false,
  },
  {
    id: 4,
    category: "economy",
    title: "Central bank holds interest rates steady as inflation cools",
    summary:
      "Policymakers kept the benchmark rate unchanged, saying price pressures are easing but remain above target.",
    body: [
      "The central bank left its benchmark rate unchanged, citing a steady fall in food and energy prices over the last quarter.",
      "Economists expect borrowing costs to stay flat into the new year, giving mortgage holders some predictability after a volatile twelve months.",
    ],
    author: "Priya Nair",
    date: "2026-12-09",
    readTime: 6,
    tags: ["inflation", "interest rates", "central bank", "economy"],
    featured: true,
    trending: true,
  },
  {
    id: 5,
    category: "economy",
    title: "Small businesses report record hiring in the third quarter",
    summary:
      "A national survey of 4,000 firms shows the strongest hiring intentions since records began, led by retail and services.",
    body: [
      "Owners said they expect to add staff over the coming months, with many citing steady customer demand and easier access to credit.",
      "Wage growth was moderate, and the survey found that training budgets rose for the first time in three years.",
    ],
    author: "Samuel Obi",
    date: "2026-12-07",
    readTime: 4,
    tags: ["business", "jobs", "hiring", "small business"],
    featured: false,
    trending: true,
  },
  {
    id: 6,
    category: "economy",
    title: "Startup funding shifts toward climate and health ventures",
    summary:
      "Venture investors directed a larger share of capital to climate tech and health care this year than to consumer apps.",
    body: [
      "Deal data for the year shows climate and health companies took the largest share of early-stage funding, a sharp change from the previous cycle.",
      "Investors cite policy support and clearer paths to revenue as the main reasons behind the shift.",
    ],
    author: "Mei Lin",
    date: "2026-12-03",
    readTime: 5,
    tags: ["startups", "funding", "climate", "health", "technology"],
    featured: false,
    trending: false,
  },
  {
    id: 7,
    category: "sports",
    title: "Harbor FC clinch cup final with a dramatic extra-time winner",
    summary:
      "A header in the 118th minute sent the home crowd into celebration and sets up a final against last season's champions.",
    body: [
      "Trailing for most of the second half, Harbor FC found an equaliser in stoppage time before a late header settled the semi-final.",
      "The club will now face the defending champions in the final next month, its first appearance in the competition since the early 2000s.",
    ],
    author: "Tomas Berg",
    date: "2026-12-09",
    readTime: 3,
    tags: ["football", "cup", "final", "match"],
    featured: false,
    trending: true,
  },
  {
    id: 8,
    category: "sports",
    title: "Young sprinter breaks national record at regional championships",
    summary:
      "The 19-year-old clocked a personal best in the 100 metres, earning a place on the national squad for next year's games.",
    body: [
      "Racing in heavy rain, the sprinter took the lead early and held off a strong finish from the favourite to win in a new national record time.",
      "Coaches say the result reflects two years of focused work on start technique and strength training.",
    ],
    author: "Grace Kim",
    date: "2026-12-05",
    readTime: 3,
    tags: ["athletics", "sprint", "record", "championship"],
    featured: false,
    trending: false,
  },
  {
    id: 9,
    category: "sports",
    title: "Coaches weigh in on the new rules for the upcoming league season",
    summary:
      "Changes to substitutions and video review are set to alter tactics, with several managers welcoming the shift.",
    body: [
      "The league confirmed that teams will have five substitutions in matches that go to extra time, and that video review will be extended to penalty decisions.",
      "Managers are split: some say the changes make matches fairer, while others worry about the added pressure on squad depth.",
    ],
    author: "Rafael Costa",
    date: "2026-12-02",
    readTime: 4,
    tags: ["league", "rules", "coaches", "tactics"],
    featured: false,
    trending: false,
  },
  {
    id: 10,
    category: "social",
    title: "Community kitchens expand as volunteers step up in five cities",
    summary:
      "Neighbourhood kitchens now serve more than 20,000 meals a week, with new sites opening in schools and libraries.",
    body: [
      "Volunteer networks have grown rapidly this autumn, supported by local businesses donating ingredients and equipment.",
      "Organisers say the biggest need now is for regular drivers and cooks who can commit to weekly shifts.",
    ],
    author: "Fatima Ali",
    date: "2026-12-10",
    readTime: 4,
    tags: ["community", "volunteers", "food", "charity"],
    featured: true,
    trending: true,
  },
  {
    id: 11,
    category: "social",
    title: "Schools launch digital literacy program for rural students",
    summary:
      "Mobile learning labs will visit 120 rural schools over the next year, teaching coding basics and online safety.",
    body: [
      "The program combines portable devices with teacher training, so lessons continue after the visiting team leaves.",
      "Early pilots in three districts reported higher attendance and stronger interest in science subjects.",
    ],
    author: "Hannah Brooks",
    date: "2026-12-04",
    readTime: 3,
    tags: ["education", "schools", "digital", "rural"],
    featured: false,
    trending: false,
  },
  {
    id: 12,
    category: "social",
    title: "Public libraries become hubs for job seekers and older residents",
    summary:
      "Many libraries now run CV workshops, digital skills classes and free tech help, drawing record visits this year.",
    body: [
      "Library staff say demand for one-to-one help has doubled since the start of the year, particularly from people applying for jobs online for the first time.",
      "Older residents are also taking up weekly classes on video calls and online banking.",
    ],
    author: "Owen Walsh",
    date: "2026-12-01",
    readTime: 4,
    tags: ["libraries", "jobs", "seniors", "skills"],
    featured: false,
    trending: true,
  },
];

export function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}
