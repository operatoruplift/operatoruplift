// Every claim on the profile lives here, sourced from rvaclassic.xyz (26 December 2026).
// *Stars* set a word in the italic.
// Brand rule: keep prize pools, accounts and personal earnings separate, and link finished work.

// Published image location; the profile repo must be public with these files on main.
export const RAW_BASE = 'https://raw.githubusercontent.com/operatoruplift/operatoruplift/main/img/';

export const EMAIL = 'operatoruplift@gmail.com';

export const LINKS = {
  site: 'https://rvaclassic.xyz/',
  builder: 'https://rvaclassic.xyz/#builder',
  founder: 'https://rvaclassic.xyz/#founder',
  events: 'https://rvaclassic.xyz/#events',
  creator: 'https://rvaclassic.xyz/#creator',
  press: 'https://rvaclassic.xyz/#press',
  articles: 'https://rvaclassic.xyz/#articles',
  services: 'https://rvaclassic.xyz/#services',
  partners: 'https://rvaclassic.xyz/#partnerships',
  pond: 'https://rvaclassic.xyz/#pond',
  candles: 'https://www.buycandles.xyz/',
  consensus: 'https://consensus.rvaclassic.xyz/',
  film: 'https://x.com/RVAClassic/status/2135783075942670346',
  posts: 'https://rvaclassic.xyz/#on-x',
  uplift: 'https://operatoruplift.com/',
  call: 'https://cal.com/rvaclassic/15min',
  email: `mailto:${EMAIL}`,
  repos: 'https://github.com/operatoruplift?tab=repositories',
  recommendation: 'https://www.linkedin.com/in/rvaclassic/',
};

// Facts that appear on more than one card.
const PRIZE_FINISHES = '20';
const DOOR_SALES = '$1M+';
const X_VIEWS = '1.2M+'; // the public counts of 200 of his own posts, added up on 26 December 2026

export const HERO = {
  hello: 'Hey, I am Matt.',
  // The portfolio's opening line, one entry per line.
  lines: ['Cool products,', 'great services,', 'content that *converts.*'],
  roles: ['Binance KOL', 'OKX KOL', 'Toshi.bet partner', 'Solflare Guardian', 'KAST KOL', 'Nansen Community Ambassador',
    'Founder of Operator Uplift', 'Ex-Velocity Esports', `${PRIZE_FINISHES} hackathon prize finishes`,
    'Based in Southeast Asia'],
};

export const INTRO = {
  lead: 'I *build* products on Solana, I *compete* at hackathons, and I *create* the films and events that launch them.',
  next: 'Everything below links to something you can open.',
};

export const PARTNERS = {
  title: 'Partnerships & platforms',
  also: 'Also a Superteam Vietnam contributor and a Superteam Talent scout.',
  list: [
    { logo: 'binance-logo.png', name: 'Binance', role: 'KOL' },
    { logo: 'okx-logo.svg', name: 'OKX', role: 'KOL' },
    { logo: 'toshibet-mark.webp', name: 'Toshi.bet', role: 'Toshi.bet partner' },
    { logo: 'solflare-logo.svg', name: 'Solflare', role: 'KOL and Guardian' },
    { logo: 'kast-logo.svg', name: 'KAST', role: 'KOL' },
    { logo: 'nansen-logo.png', name: 'Nansen', role: 'KOL and Ambassador' },
    { logo: 'redotpay-logo.svg', name: 'RedotPay', role: 'KOL' },
    { logo: 'candles-logo.webp', name: 'Candles', role: 'Former Lead Engineer' },
    { logo: 'epic-logo.png', name: 'Epic Games', role: 'Creator partnership' },
    { logo: 'mlg-logo.svg', name: 'Major League Gaming', role: 'Velocity / MLG.tv' },
    { logo: 'quest-logo.png', name: 'Quest Nutrition', role: 'Velocity partnership' },
    { logo: 'solana-logo.svg', name: 'Solana', role: 'Built on Solana' },
  ],
};

export const NUMBERS = [
  { art: 'face-wins.webp', label: 'Hackathon prize finishes', value: PRIZE_FINISHES },
  { art: 'face-accounts.webp', label: 'Operator Uplift accounts', value: '7,150+', dark: true },
  { art: 'face-dinner.webp', label: 'RSVPs for one dinner', value: '600' },
  { art: 'face-nightshot.webp', label: 'Views on one TikTok', value: '66K+' },
];

export const SECTIONS = {
  build: { word: 'Build', line: 'What I’m building now, and what I shipped on the way.', link: LINKS.builder },
  compete: { word: 'Compete', line: 'Hackathons now. Before that: esports, sales floors and wrestling mats.', link: LINKS.builder },
  create: { word: 'Create', line: 'Events, films and founder interviews.', link: LINKS.creator },
};

export const UPLIFT = {
  kicker: 'Now building',
  name: 'Operator Uplift.',
  tagline: ['Keep your word.', 'Prove your growth.'],
  body: 'Pick one small goal, show what you did each day, and build a streak with friends. Free challenges need no wallet, deposit or fee.',
  badges: ['Built on Solana', 'Live in the Seeker dApp Store', 'Daily photo proof', 'AI proof review'],
  cta: 'operatoruplift.com',
  screens: ['01-goal.jpg', '02-today.jpg', '03-journey.jpg'],
};

export const CANDLES = {
  kicker: 'Lead Engineer, Nov to Dec 2026',
  name: 'Candles.',
  tagline: 'Trade everything.',
  body: 'One app for stocks, perps, predictions, trading cards and more, on iOS and Android. 400k+ traders have joined.',
  place: { value: 'Top 15', label: 'in the US App Store’s Finance chart' },
  cta: 'buycandles.xyz',
  note: '18+. Crypto trading involves risk.',
};

export const RECEIPTS = [
  { title: 'Seeker dApp Store', sub: 'the Android app is live on Solana Mobile', value: 'Live' },
  { title: 'Hackathon win', sub: 'Superteam Thailand × DFlow, with Operator Uplift', value: 'Winner' },
  { title: 'Solana Foundation grant', sub: 'awarded through Superteam Malaysia', value: '$1K' },
  { title: 'To start', sub: 'free challenges need no wallet, deposit or fee', value: '$0' },
];

export const BUILDS_INTRO = {
  title: 'More products *I’ve built.*',
  line: 'Solana tools, client sites and hackathon builds. Each card opens the project.',
};

// repo: public repos on this account. Private ones link to the live site instead.
export const BUILDS = [
  {
    slug: 'cold', name: 'COLD', tag: 'AI outbound · open source',
    desc: 'Break the ice: cold DMs, emails, calls and prospect research, with every touch kept in Twenty CRM.',
    url: 'https://coldthecompany.vercel.app', repo: 'operatoruplift/cold',
  },
  {
    slug: 'dragon-connector', name: 'Dragon Connector', tag: 'Hackathon app · open source',
    desc: 'Participant app for a Solana mobile hackathon planned for Da Nang: quests, QR check-in, teams.',
    url: 'https://dragonconnectorapp.vercel.app', repo: 'operatoruplift/dragonconnector',
  },
  {
    slug: 'allowance', name: 'Allowance', tag: 'AI agents · x402 · Solana',
    desc: 'Give your agent a budget. Human-approved spending for AI agents, with a receipt for every call.',
    url: 'https://allowanceonsolana.vercel.app', repo: 'operatoruplift/allowance',
  },
  {
    slug: 'buffer', name: 'Buffer', tag: 'Solana risk tooling',
    desc: 'Every position, every price move. Read-only scenarios for Solana perpetual positions.',
    url: 'https://bufferonsolana.vercel.app', repo: 'operatoruplift/buffer',
  },
  {
    slug: 'lotline', name: 'Lotline', tag: 'xStocks · Solana',
    desc: 'A read-only xStocks contribution planner: exact USDC splits, live estimates, exportable plans.',
    url: 'https://lotline.dev', repo: 'operatoruplift/lotline',
  },
  {
    slug: 'rwa-lens', name: 'RWA Lens', tag: 'Token-2022 · Solana',
    desc: 'Know what your real-world token means: identity, balances, controls and exportable evidence.',
    url: 'https://rwalensonsolana.vercel.app', repo: 'operatoruplift/rwa-lens',
  },
  {
    slug: 'dlmm', name: 'DLMM, zero to hero', tag: 'Meteora · learning',
    desc: 'A beginner-friendly Meteora DLMM guide with visual lessons, quizzes and a liquidity playground.',
    url: 'https://road-to-bp2026-dlmm.vercel.app', repo: 'operatoruplift/road-to-bp2026-dlmm',
  },
  {
    slug: 'eva-tarot', name: 'Eva Tarot', tag: 'Client build',
    desc: 'A bilingual tarot experience for a local Vietnamese business, with its launch video and social plan.',
    url: 'https://evatarot.xyz', repo: null,
  },
  {
    slug: 'velocity-ai', name: 'Velocity AI', tag: '1st place · OmniDimension Voice AI',
    desc: 'Voice-AI speed to lead: it calls, qualifies and routes inbound leads.',
    url: 'https://omnivoiceai.vercel.app', repo: null,
  },
  {
    slug: 'striker-terminal', name: 'Striker Terminal', tag: 'Hackathon build',
    desc: 'A World Cup prediction terminal with programmable orders and collectible prediction receipts.',
    url: 'https://strikerterminal.vercel.app', repo: null,
  },
];

export const MORE_BUILDS = [
  { name: 'Uplift Pulse', line: 'Operator Uplift as an Android app for Solana Seeker' },
  { name: 'Proof Market', line: 'Bittensor subnets review proof photos, hackathon entry' },
  { name: 'Uplift Commitments', line: 'commitment deposits on gno.land, Gnome Tavern entry' },
  { name: 'Commitment Escrow', line: 'Solidity escrow on Avalanche Fuji and BNB testnet' },
  { name: 'Margin Protector AI', line: 'Shopify profit-leak audit dashboard' },
  { name: 'Superteam Malaysia', line: 'community site, 2nd place' },
  { name: 'Sphere', line: 'referral workspace for real estate agents' },
  { name: 'Breakpoint APAC', line: 'chapter-themed Breakpoint card studio' },
  { name: 'LOFI 247', line: '24/7 lofi radio station that streams live to X' },
  { name: 'Send Matt to Breakpoint', line: 'my Consensus Hong Kong sponsor page and portfolio' },
];

export const WINS = {
  count: PRIZE_FINISHES,
  title: 'hackathon *prize finishes.*',
  line: 'Three first places, wins at DFlow and NEAR Intents, and a Solana Foundation grant along the way.',
  rows: [
    { place: '1st', event: 'Superteam UK × HelpBnk', org: 'HelpBnk', pool: '$10,000 pool' },
    { place: '1st', event: 'MuShanghai Filecoin Hackathon', org: 'Filecoin', pool: '$1,500 pool' },
    { place: '1st', event: 'OmniDimension Voice AI Hackathon', org: 'OmniDimension', pool: '$1,000 pool' },
    { place: 'Winner', event: 'Superteam Thailand × DFlow', org: 'DFlow', pool: '$1,500 pool' },
    { place: 'Winner', event: 'NEAR Intents Pitch Hackathon', org: 'NEAR', pool: 'San Francisco' },
    { place: '2nd', event: 'Superteam Malaysia Website', org: 'Superteam', pool: '$3,000 pool' },
    { place: '3rd', event: 'Stack Auth Hackathon', org: 'Stack Auth', pool: '$1,750 pool' },
    { place: 'Prize', event: 'Render Hackathon', org: 'Growzilla', pool: '$100,000 pool' },
    { place: 'Prize ×3', event: 'Breakpoint London hackathons', org: 'Solana Foundation', pool: '$3,300 pool each' },
    { place: 'Mention', event: 'CertiK × Colosseum Security Side Track', org: 'CertiK', pool: 'AI Auditor credits' },
  ],
  // Listed apart from the hackathons: these do not count toward PRIZE_FINISHES.
  trading: {
    title: 'Trading competitions',
    rows: [
      { place: '1st', event: 'Minara trading competition', org: 'Dec 2026', pool: '$1,000 to $49,758, virtual dollars' },
      { place: '3rd', event: 'Aster Open Qualifier', org: 'Binance Blockchain Week', pool: 'Qualifier #2' },
    ],
  },
  note: `Pools are event totals, not my payouts. All ${PRIZE_FINISHES} finishes are listed on rvaclassic.xyz.`,
};

export const BEFORE = {
  title: 'Before *Solana.*',
  note: 'Also four military-school programs, JROTC squad leader, and varsity wrestler at Fishburne: 2nd at regionals, with placements at district and state championships.',
  line: 'Esports at 14, a sales floor, three apparel brands, and years of community work.',
  rows: [
    {
      value: '14', title: 'Founded Velocity Esports',
      body: 'Bootstrapped from zero in 2014. Partnerships with MLG and Quest Nutrition, and an MLG.tv contract at 14.',
      photo: 'site/velocity-team.webp', caption: 'Velocity Esports, 2015. Photo: Andrew Sim.',
    },
    {
      value: DOOR_SALES, title: 'Sold door to door',
      body: '$25K a month at peak. Trained and led a team of 5 to 10 reps.',
      photo: 'site/sales-team.webp', caption: 'Sales team outing.',
    },
    {
      value: '1st', title: 'Competed to win',
      body: 'Won the Apex Legends Microsoft Store LAN and Halo Infinite CMG 4v4 #CHAMPS. Top 5 global seasonal rankings in Fortnite and Halo 5. 13 years in esports content and competing.',
      photo: 'site/halo-tournament.webp', caption: 'On the esports tournament floor.',
    },
    {
      value: '3', title: 'Clothing brands',
      body: 'HappyHerbCo, Luhu Clothing and SummerLyfe.',
      photo: 'site/luhu-apparel.webp', caption: 'HappyHerbCo and Luhu Clothing.', focus: 'top',
    },
    {
      value: 'Why', title: 'Peer counselor',
      body: 'House Leader at the McShin Foundation, certified in mental health and addiction peer support. It’s why I build around accountability.',
      photo: 'site/mcshin-community.webp', caption: 'Community work with the McShin Foundation.',
    },
  ],
};

// Residencies and hacker houses, under the koi.
export const POND = {
  title: 'Kept showing *up.*',
  tip: 'Feed them on rvaclassic.xyz',
  facts: [
    'After an initial rejection from The Residency, I joined Actioners and was later selected for The Residency.',
    'Accepted into EMpower Founders Residency in Da Nang after an initial rejection.',
    'Worked from Founders Inc for about 2.5 months after my program application was declined.',
    'Accepted into the London Solana Hacker House.',
    'Accepted into CastleDAO / Superteam Ireland and selected for a Solana gaming hacker house in Ho Chi Minh City.',
  ],
};

export const EVENTS = {
  title: 'I bring founders *together.*',
  line: 'From finding the venue to getting people in the room, then the film that carries the event further.',
  total: { value: '900+', label: 'events attended in one year' },
  next: { poster: 'films/afterglow-danang.webp', kicker: 'Co-host · Sunday 10 January 2027', name: 'Afterglow *Da Nang.*', line: 'A rooftop night with Flap Vietnam for traders, builders and KOLs, at BlackOut, Radisson RED Danang.' },
  columns: ['Event', 'Scale', 'My role'],
  rows: [
    { title: 'Private GTM dinner', org: 'Photon', value: '600', unit: 'RSVPs', people: '120 accepted guests', role: 'Co-hosted with one week to plan, with food and venue sponsored.' },
    { title: 'Hacker house launch', org: 'The Residency', value: '500', unit: 'RSVPs', people: '100 to 200 people over the night', role: 'Hosted and ran it.' },
    { title: 'Networking & pitch competition', org: 'icm.run', value: '400', unit: 'RSVPs', people: '75 attendees', role: 'Set up in four days. Managed the logistics and created the content.' },
    { title: 'Solana Story Circle', org: 'Operator Uplift', value: '80', unit: 'RSVPs', people: '40 attendees', role: 'Hosted through Operator Uplift.' },
    { title: 'Holiday Soirée', org: 'NOIR', value: '75+', unit: 'RSVPs', people: 'About 20 attendees', role: 'Co-hosted.' },
    { title: 'Popup hackathon', org: 'Lovable', value: '24', unit: 'teams', people: '$500 prize pool', role: 'Set up in under 24 hours. Ran it end to end.' },
  ],
  stages: [
    { src: 'films/grok-meetup-danang.webp', caption: 'SpaceX & GrokBot meetup, main stage, 12 Dec 2026' },
    { src: 'films/aster-bbw.webp', caption: '3rd in Aster’s Qualifier #2, on the main stage at Binance Blockchain Week, Nov 2026' },
    { src: 'films/ai-tinkerers-danang.webp', caption: 'AI Tinkerers Da Nang, main stage, 5 Dec 2026' },
  ],
  photos: [
    { src: 'site/photon-private-dinner.webp', caption: 'Photon private dinner' },
    { src: 'site/solana-circle.webp', caption: 'Solana Story Circle' },
    { src: 'site/lovable-event.webp', caption: 'Lovable popup hackathon' },
  ],
};

// Matt's own film: twenty-five minutes, posted on X on 23 December 2026. Views read on 26 December.
export const FILM = {
  still: 'films/last-alive.webp',
  kicker: 'Anime film, 25 minutes · 9,700+ views on X',
  title: 'My life *as an anime.*',
  line: 'Last Alive tells my whole story so far, from homeless in America to building a new life in Asia.',
  cta: 'Watch the film',
};

// Posts on X, most viewed first. The same pictures and counts as the portfolio's On X row.
export const POSTS = {
  title: `${X_VIEWS} views *on X.*`,
  line: 'Added up across 200 of my own posts. These did best.',
  cards: [
    { still: 'posts/sf-snow.webp', title: 'Just move to SF', views: '156K views' },
    { still: 'posts/one-way.webp', title: 'Leaving it all behind', views: '99K views', focus: '50% 12%' },
    { still: 'posts/toly.webp', title: 'Same same but different', views: '38.7K views, with @toly', wide: true, focus: '50% 12%' },
    { still: 'posts/halo-montage.webp', title: 'We back', views: '28.6K views' },
    { still: 'posts/binance-danang.webp', title: 'Binance in Da Nang', views: '27.8K views' },
    { still: 'posts/bags-sponsor.webp', title: 'Bags joins as our sponsor', views: '28.5K views', wide: true, focus: '50% 0' },
    { still: 'posts/clix-headshot.webp', title: 'I sniped Clix on stream', views: '25.4K views' },
    { still: 'site/interview-bephrem.webp', title: 'Turning my life around', views: '17.9K views' },
    { still: 'posts/london.webp', title: 'Three wins in 24 hours', views: '16.3K views' },
    { still: 'posts/dflow-stage.webp', title: 'DFlow hackathon win', views: '13K views' },
  ],
  more: [
    { title: 'What are you hiding, Spacestation?', note: 'Halo esports, Nov 2023', views: '42K' },
    { title: 'Day 59: shipping in stealth', note: 'Nov 2025', views: '15.3K' },
    { title: 'From the trenches to $11m mansions', note: 'Nov 2025', views: '13.8K' },
    { title: 'Day 183: meeting Superteam Thailand', note: 'Sep 2026', views: '13K' },
    { title: 'Captain in the $20,000 Peach Playoffs', note: 'Fortnite Ballistic, Dec 2024', views: '11K' },
    { title: 'Dope', note: 'Halo Infinite clip, Oct 2023', views: '10.6K' },
    { title: 'Zero Build money scrims, hosted by me', note: 'Fortnite, Feb 2025', views: '10.2K' },
    { title: 'Day 116: a Superteam Malaysia grant', note: 'Network School, Jun 2026', views: '9.3K' },
  ],
  note: 'Views counted 26 December 2026. “Turning my life around” was posted by @bephrem. Every post is linked on rvaclassic.xyz.',
};

export const MEDIA = {
  title: 'On camera, *and behind it.*',
  // Read on 26 December 2026; LinkedIn in October.
  reach: [
    { value: '9,796', label: 'X followers' },
    { value: '2,154', label: 'TikTok followers' },
    { value: '7K', label: 'LinkedIn followers' },
    { value: X_VIEWS, label: 'views on my X posts' },
  ],
  clips: [
    { still: 'films/interview-highlights.webp', title: 'Interview highlights', views: '35K views' },
    { still: 'films/consensus-hk-recap.webp', title: 'Hong Kong Consensus recap', views: '29.3K views', wide: true },
    { still: 'films/tiktok-nightshot.webp', title: 'Nightshot', views: '66K+ views' },
    { still: 'films/tiktok-night-out.webp', title: 'Night out', views: '62K+ views' },
    { still: 'films/tiktok-only-possible.webp', title: 'Only possible on Solana', views: '46K+ views' },
  ],
  clipsNote: 'All five on TikTok.',
  interviewsTitle: 'Interviews',
  interviews: [
    { thumb: 'site/interview-yatf.webp', outlet: 'YATF! podcast, episode 1', title: 'Homeless to Silicon Valley in 1 year' },
    { thumb: 'site/interview-superteam-spotlight.webp', outlet: 'Superteam Spotlight', title: 'On the Spotlight set at Breakpoint London' },
    { thumb: 'site/interview-bephrem.webp', outlet: 'Benyam Ephrem', title: 'From hacker houses to building my own path' },
    { thumb: 'site/interview-1.webp', outlet: 'Web3 TV', title: 'Founder of Operator Uplift at Breakpoint 2025' },
    { thumb: 'site/interview-2.webp', outlet: 'Ivy Tier', title: 'Starting Virginia Velocity at 14' },
    { thumb: 'site/interview-3.webp', outlet: 'Web3 Educator', title: 'Showcase with Yinusa: Operator Uplift' },
  ],
  lists: [
    { title: 'Speaking', items: ['SpaceX & GrokBot meetup (main stage)', 'AI Tinkerers (main stage)', 'Team1 Builders Demo Day', 'Google', 'The Residency', 'Road to Colosseum', 'DAVAS', 'Web3 Builders Summit', 'Unchained Summit', 'Network School', 'MuShanghai'] },
    { title: 'Podcasts', items: ['Outpost Lookout: “Keep Your Word, Bet on Yourself”', 'Secret Experts Podcast: “The Future of AI Agents”'] },
    { title: 'Client films', items: ['Launch video and product demo for Helm Trading', 'swap.io', 'Solana Spaces at Breakpoint'] },
    { title: 'Event films', items: ['Binance Blockchain Week Bangkok recap', 'OKX Vietnam unboxing', 'Binance unboxing', 'Photon private dinner', 'Founders mixer'] },
    { title: 'Portfolios', items: ['Photography and apparel shoots', 'Graphic design', 'Gaming montages'] },
    { title: 'Highlights', items: ['Binance Blockchain Week Bangkok, November 2026', 'WISE HCMC+ 2026, sponsored booth', 'Cookies Global, two Breakpoints', 'Make APAC Great Again member spotlight'] },
  ],
};

// The portfolio marks these as branded content, and the brand guide says paid placements are identified.
export const PRESS = {
  title: 'Featured *in*',
  tag: 'Branded content',
  articles: [
    { logo: 'site/press-ceo-weekly-logo.png', outlet: 'CEO Weekly', title: 'Matt Sim on What Elite Esports Taught Him About Performance' },
    { logo: 'site/press-voyage-logo.png', outlet: 'Voyage New York', title: 'Matt Sim and the Case for Depth Over Breadth' },
    { logo: 'site/press-ny-weekly-logo.png', outlet: 'New York Weekly', title: 'Matt Sim and the Idea That Discipline Is Built, Not Born' },
  ],
};

export const QUOTES = [
  { text: 'Matt is a rare global entrepreneur who can operate successfully across multiple regions.', name: 'Royston G. King', role: 'Founder, MasterScaling' },
  { text: 'That kind of entrepreneurial spirit is rare…', name: 'Snow Wong', role: 'LinkedIn recommendation' },
];

export const CTA = {
  title: 'Let’s build *something.*',
  line: 'From the product to the story that launches it.',
  offers: [
    { name: 'Custom product, GTM and launch video partner', price: '$2,500+', note: 'Scope, milestones and delivery agreed before kickoff.' },
    { name: 'Starter Launch Drop: website + launch video', price: '$100', note: 'One time, then $50/month for hosting and maintenance.' },
    { name: 'Brand sponsorship: Consensus Hong Kong', price: '$300+', note: 'Filmed on the ground, 2 and 3 Feb 2027. Spotlight $300, Feature $600.' },
  ],
  button: 'Book a 15-min call',
};

export const FIND_ME = {
  title: 'Find me',
  line: 'Building in public from Southeast Asia.',
};

export const SOCIALS = [
  { id: 'x', label: '@RVAClassic', url: 'https://x.com/rvaclassic', alt: 'X: @RVAClassic' },
  { id: 'linkedin', label: 'Matt Sim', url: 'https://www.linkedin.com/in/rvaclassic/', alt: 'LinkedIn: Matt Sim' },
  { id: 'email', label: EMAIL, url: LINKS.email, alt: `Email: ${EMAIL}` },
  { id: 'tiktok', label: '@rvaclassic', url: 'https://www.tiktok.com/@rvaclassic', alt: 'TikTok: @rvaclassic' },
  { id: 'youtube', label: '@rvaclassic', url: 'https://www.youtube.com/@rvaclassic', alt: 'YouTube: @rvaclassic' },
  { id: 'instagram', label: '@rvaclassic', url: 'https://www.instagram.com/rvaclassic/', alt: 'Instagram: @rvaclassic' },
  { id: 'telegram', label: '@operatoruplift', url: 'https://t.me/operatoruplift', alt: 'Telegram: @operatoruplift' },
  { id: 'site', label: 'rvaclassic.xyz', url: 'https://rvaclassic.xyz/', alt: 'Portfolio: rvaclassic.xyz' },
  { id: 'consensus', label: 'consensus.rvaclassic.xyz', url: LINKS.consensus, alt: 'Consensus Hong Kong sponsorship: consensus.rvaclassic.xyz' },
  { id: 'uplift', label: 'operatoruplift.com', url: 'https://operatoruplift.com/', alt: 'Operator Uplift: operatoruplift.com' },
];
