import type { DatabaseSchema } from './types';

export const DEFAULT_SEED: DatabaseSchema = {
  settings: {
    siteName: 'CricketX',
    tagline: 'Cricket news, stats, opinions and viral stories — faster and sharper.',
    heroBadge: "Editor's Pick",
    logoUrl: '',
    tickerBadgeText: 'Breaking News',
    aboutSummary:
      'CricketX is a next-generation digital media platform covering cricket, IPL, international tours, records & stats, fan reactions, and current affairs. Built for fans who want sharp analysis, breaking updates, and viral moments in one place.',
    contactEmail: 'contact@cricketx.com',
    legalEmail: 'legal@cricketx.com',
    twitterUrl: 'https://x.com',
    instagramUrl: 'https://instagram.com',
    youtubeUrl: 'https://youtube.com',
    threadsUrl: 'https://threads.net',
    telegramUrl: 'https://t.me',
    accentColor: '#10b981',
    socialStats: [
      { id: 'soc-1', platform: 'X (Twitter)', handle: '@cricketx', count: '45K+', url: 'https://x.com' },
      { id: 'soc-2', platform: 'Instagram', handle: '@cricketx.official', count: '280K+', url: 'https://instagram.com' },
      { id: 'soc-3', platform: 'Threads', handle: '@cricketx.official', count: '65K+', url: 'https://threads.net' },
      { id: 'soc-4', platform: 'YouTube', handle: 'CricketX Media', count: '120K+', url: 'https://youtube.com' },
    ],
    growthStats: [
      { id: 'gr-1', label: 'Impressions', value: '1.5B+' },
      { id: 'gr-2', label: 'Likes', value: '20M+' },
      { id: 'gr-3', label: 'Site Visits', value: '10M+' },
      { id: 'gr-4', label: 'Engagement', value: '100M+' },
      { id: 'gr-5', label: 'Countries', value: '15+' },
    ],
    partners: [
      { id: 'pt-1', name: 'Swiggy', websiteUrl: '#' },
      { id: 'pt-2', name: 'Probo', websiteUrl: '#' },
      { id: 'pt-3', name: 'Polymarket', websiteUrl: '#' },
      { id: 'pt-4', name: 'SportsClaus', websiteUrl: '#' },
      { id: 'pt-5', name: 'Netflix', websiteUrl: '#' },
      { id: 'pt-6', name: 'OddsPlay', websiteUrl: '#' },
    ],
  },
  categories: [
    {
      id: 'cat-ipl',
      name: 'IPL',
      slug: 'ipl',
      parentSection: 'cricket',
      description: 'Indian Premier League transfers, auction strategy, match analysis, and franchise news.',
      order: 1,
      featured: true,
    },
    {
      id: 'cat-intl',
      name: 'International Cricket',
      slug: 'international-cricket',
      parentSection: 'cricket',
      description: 'Bilateral series, ICC tournaments, squad announcements, and global cricket updates.',
      order: 2,
      featured: true,
    },
    {
      id: 'cat-stats',
      name: 'Records & Stats',
      slug: 'records-stats',
      parentSection: 'cricket',
      description: 'Deep-dive numbers, milestones, career comparisons, and historical breakthroughs.',
      order: 3,
      featured: true,
    },
    {
      id: 'cat-opinions',
      name: 'Opinions and Reactions',
      slug: 'opinion-fan-reactions',
      parentSection: 'cricket',
      description: 'Editorials, tactical breakdowns, and the loudest fan reactions from across the game.',
      order: 4,
      featured: true,
    },
    {
      id: 'cat-other',
      name: 'Other News',
      slug: 'cricket-other-news',
      parentSection: 'cricket',
      description: 'Viral moments, off-field stories, domestic cricket, and emerging cricket nations.',
      order: 5,
      featured: true,
    },
    {
      id: 'cat-politics',
      name: 'Politics & Current Affairs',
      slug: 'politics',
      parentSection: 'politics',
      description: 'Indian politics, global affairs, elections, policy updates, and sharp commentary.',
      order: 6,
      featured: true,
    },
  ],
  ticker: [
    { id: 'tk-1', label: 'IPL 2027 Trade Window: Blockbuster franchise swaps heating up', href: '/category/ipl', badge: 'HOT', active: true, order: 1 },
    { id: 'tk-2', label: 'International: India vs New Zealand ODI series tactical breakdown', href: '/category/international-cricket', badge: 'LIVE', active: true, order: 2 },
    { id: 'tk-3', label: 'Records & Stats: Fastest to 10,000 international runs analysed', href: '/category/records-stats', badge: 'STATS', active: true, order: 3 },
    { id: 'tk-4', label: 'Fan Reactions: Stadium moments going viral across X & Instagram', href: '/category/opinion-fan-reactions', badge: 'VIRAL', active: true, order: 4 },
    { id: 'tk-5', label: 'Politics: Key election updates and policy debates this week', href: '/politics', badge: 'NEWS', active: true, order: 5 },
  ],
  posts: [
    {
      id: 'post-1',
      title: 'India Eye Bold Tactical Reset Ahead of 2027 World Cup Cycle',
      slug: 'india-eye-bold-tactical-reset-2027-world-cup',
      excerpt:
        'Selection committee discussions signal a major transition in white-ball leadership and middle-order roles as the next ODI cycle begins.',
      content: `## A Defining Transition in Indian White-Ball Cricket

With the 2027 ODI World Cup cycle gathering pace, India's selection panel and team management are weighing bold structural changes across the top and middle order.

### Key Areas Under Review
- **Powerplay Tempo:** Increasing boundary percentage in overs 1–10 without compromising wicket preservation.
- **All-Rounder Depth:** Balancing seam-bowling all-rounders for overseas conditions.
- **Workload Rotation:** Managing premier fast bowlers across Test and ODI calendars.

> "Every World Cup cycle demands clarity early. You cannot wait until six months before the tournament to lock down roles."

Fans and analysts remain divided on how quickly the transition should happen, especially with senior match-winners still delivering in high-pressure chases.`,
      coverImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1400&q=80',
      categoryId: 'cat-intl',
      categoryName: 'International Cricket',
      categorySlug: 'international-cricket',
      section: 'cricket',
      formatTag: 'ODI',
      tags: ['Team India', 'World Cup 2027', 'ODI', 'Selectors'],
      authorName: 'Aarav Mehta',
      authorRole: 'Senior Cricket Editor',
      readTimeMinutes: 4,
      publishedAt: '2026-12-10T09:30:00Z',
      updatedAt: '2026-12-10T09:30:00Z',
      status: 'published',
      isTopStory: true,
      isTrending: true,
      isBestStory: true,
      likes: 412,
      views: 18420,
      commentsCount: 2,
    },
    {
      id: 'post-2',
      title: 'Blockbuster IPL 2027 Trade Talks: Franchises Target Core All-Rounders',
      slug: 'blockbuster-ipl-2027-trade-talks-core-all-rounders',
      excerpt:
        'Behind-the-scenes negotiations between top IPL franchises could reshape bowling attacks and leadership groups before the next season.',
      content: `## Franchise Strategy Shifts Before the Auction

IPL franchises are increasingly using the pre-auction trade window to lock in Indian pace-bowling all-rounders and death-over specialists.

### Why All-Rounders Command Peak Value
1. **Impact Player Flexibility:** Teams can lengthen batting to No. 8 while keeping six bowling options.
2. **Overseas Slot Optimization:** A domestic all-rounder frees up an overseas slot for a specialist express pacer or wrist spinner.

Expect official announcements once retention lists are ratified.`,
      coverImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
      categoryId: 'cat-ipl',
      categoryName: 'IPL',
      categorySlug: 'ipl',
      section: 'cricket',
      formatTag: 'IPL',
      tags: ['IPL 2027', 'Transfers', 'Mumbai Indians', 'CSK'],
      authorName: 'Rohan Kulkarni',
      authorRole: 'IPL Correspondent',
      readTimeMinutes: 3,
      publishedAt: '2026-12-09T14:15:00Z',
      updatedAt: '2026-12-09T14:15:00Z',
      status: 'published',
      isTopStory: false,
      isTrending: true,
      isBestStory: true,
      likes: 289,
      views: 14110,
      commentsCount: 1,
    },
    {
      id: 'post-3',
      title: 'European Cricket Is Improving Fast, and Major Boards Are Taking Notice',
      slug: 'european-cricket-improving-fast-major-boards-notice',
      excerpt:
        'From Scotland and Netherlands to Italy and Germany, emerging European sides are pushing full members closer than ever before.',
      content: `## The Rise of Continental Cricket in Europe

Over the past three seasons, associate nations across Europe have invested heavily in turf wickets, domestic T20 leagues, and high-performance coaching.

### What Changed?
- Year-round indoor & hybrid training facilities
- Competitive tri-series against Full Member A-teams
- Growing grassroots academies in urban centers

A structured European Championship could be the next big catalyst for global cricket growth.`,
      coverImage: 'https://images.unsplash.com/photo-1593766788306-28561086694e?auto=format&fit=crop&w=1200&q=80',
      categoryId: 'cat-opinions',
      categoryName: 'Opinions and Reactions',
      categorySlug: 'opinion-fan-reactions',
      section: 'cricket',
      formatTag: 'Opinion',
      tags: ['European Cricket', 'Associate Nations', 'Opinion'],
      authorName: 'Vikram Nair',
      authorRole: 'Columnist',
      readTimeMinutes: 3,
      publishedAt: '2026-12-08T11:00:00Z',
      updatedAt: '2026-12-08T11:00:00Z',
      status: 'published',
      isTopStory: false,
      isTrending: true,
      isBestStory: false,
      likes: 175,
      views: 9240,
      commentsCount: 0,
    },
    {
      id: 'post-4',
      title: 'By the Numbers: Why Modern Test Spinners Are Outperforming Fast Bowlers in Asia',
      slug: 'modern-test-spinners-outperforming-fast-bowlers-asia',
      excerpt:
        'A five-year statistical breakdown of strike rates, drift, and fourth-innings impact across subcontinent Test venues.',
      content: `## Spin Dominance Backed by Hawk-Eye Data

Across the last 40 Test matches played in Asia, finger spinners who vary pace between 84 km/h and 94 km/h have recorded a 19% better strike rate than slower classical flight bowlers.

### Key Metrics
- **Average Strike Rate (2022–2026):** 43.2 balls per wicket
- **Fourth-Innings Economy:** 2.68 RPO
- **Dot-Ball Pressure:** 74% on Day 3 & Day 4 surfaces`,
      coverImage: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=1200&q=80',
      categoryId: 'cat-stats',
      categoryName: 'Records & Stats',
      categorySlug: 'records-stats',
      section: 'cricket',
      formatTag: 'Test',
      tags: ['Test Cricket', 'Stats', 'Spin Bowling', 'Analytics'],
      authorName: 'Siddharth Rao',
      authorRole: 'Data Analyst',
      readTimeMinutes: 5,
      publishedAt: '2026-12-07T08:45:00Z',
      updatedAt: '2026-12-07T08:45:00Z',
      status: 'published',
      isTopStory: false,
      isTrending: true,
      isBestStory: true,
      likes: 230,
      views: 11300,
      commentsCount: 0,
    },
    {
      id: 'post-5',
      title: 'Viral Stadium Moment: Young Fan’s Reaction to Last-Ball Six Breaks the Internet',
      slug: 'viral-stadium-moment-young-fan-last-ball-six',
      excerpt:
        'Over 12 million views in 24 hours as pure stadium emotion reminds everyone why T20 finishes are unmatched.',
      content: `## When One Shot Stops an Entire Stadium

Sometimes a single clip captures the soul of the sport better than a thousand-word match report.

Fans across X, Instagram, and Threads shared the wholesome reaction within seconds of the final delivery clearing the boundary.`,
      coverImage: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&w=1200&q=80',
      categoryId: 'cat-other',
      categoryName: 'Other News',
      categorySlug: 'cricket-other-news',
      section: 'cricket',
      formatTag: 'T20',
      tags: ['Viral Moments', 'T20', 'Fan Reactions'],
      authorName: 'CricketX Desk',
      authorRole: 'Viral Desk',
      readTimeMinutes: 2,
      publishedAt: '2026-12-06T17:20:00Z',
      updatedAt: '2026-12-06T17:20:00Z',
      status: 'published',
      isTopStory: false,
      isTrending: true,
      isBestStory: false,
      likes: 518,
      views: 25600,
      commentsCount: 0,
    },
    {
      id: 'post-6',
      title: 'Sports Infrastructure Budget & Youth Policy: What New Reforms Mean for Stadiums',
      slug: 'sports-infrastructure-budget-youth-policy-reforms',
      excerpt:
        'A closer look at new public-private stadium funding announcements and grassroots sports allocations.',
      content: `## Policy Meets Grassroots Sports

The latest parliamentary session highlighted a sharp increase in funding for tier-2 and tier-3 city multi-sport complexes, aiming to bridge the gap between district academies and national facilities.`,
      coverImage: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80',
      categoryId: 'cat-politics',
      categoryName: 'Politics & Current Affairs',
      categorySlug: 'politics',
      section: 'politics',
      formatTag: 'Politics',
      tags: ['Indian Politics', 'Policy', 'Sports Infrastructure'],
      authorName: 'Ananya Verma',
      authorRole: 'Policy & Affairs Editor',
      readTimeMinutes: 4,
      publishedAt: '2026-12-05T10:10:00Z',
      updatedAt: '2026-12-05T10:10:00Z',
      status: 'published',
      isTopStory: false,
      isTrending: false,
      isBestStory: false,
      likes: 112,
      views: 6890,
      commentsCount: 0,
    },
    {
      id: 'post-7',
      title: 'Fastest to 10,000 International Runs: Where Modern Batters Rank',
      slug: 'fastest-to-10000-international-runs-modern-batters',
      excerpt:
        'Comparing innings-per-milestone efficiency across eras as white-ball strike rates continue to climb.',
      content: `## Era-Adjusted Milestone Analysis

Scoring 10,000 international runs remains one of cricket's defining benchmarks, yet the pace at which top-order batters reach it has accelerated sharply in the T20 era.

### Key Takeaways
- Strike rates above 95 in ODIs have reduced innings required per thousand runs.
- Multi-format consistency separates elite anchors from format specialists.`,
      coverImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80',
      categoryId: 'cat-stats',
      categoryName: 'Records & Stats',
      categorySlug: 'records-stats',
      section: 'cricket',
      formatTag: 'Stats',
      tags: ['Records', 'Stats', 'Batting Milestones', 'ODI'],
      authorName: 'Siddharth Rao',
      authorRole: 'Data Analyst',
      readTimeMinutes: 4,
      publishedAt: '2026-12-04T12:00:00Z',
      updatedAt: '2026-12-04T12:00:00Z',
      status: 'published',
      isTopStory: false,
      isTrending: true,
      isBestStory: true,
      likes: 304,
      views: 15900,
      commentsCount: 0,
    },
    {
      id: 'post-8',
      title: 'Domestic Red-Ball Stars Pushing for Senior Test Call-Ups This Winter',
      slug: 'domestic-red-ball-stars-pushing-senior-test-call-ups',
      excerpt:
        'A wave of Ranji and A-team performers are forcing selectors to take notice ahead of the next Test series.',
      content: `## Form That Cannot Be Ignored

Consistent first-class hundreds and relentless new-ball spells in domestic cricket have put several uncapped players on the national selection radar.`,
      coverImage: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=1200&q=80',
      categoryId: 'cat-intl',
      categoryName: 'International Cricket',
      categorySlug: 'international-cricket',
      section: 'cricket',
      formatTag: 'Test',
      tags: ['Test Cricket', 'Domestic Cricket', 'Selectors'],
      authorName: 'Aarav Mehta',
      authorRole: 'Senior Cricket Editor',
      readTimeMinutes: 3,
      publishedAt: '2026-12-03T09:00:00Z',
      updatedAt: '2026-12-03T09:00:00Z',
      status: 'published',
      isTopStory: false,
      isTrending: false,
      isBestStory: false,
      likes: 148,
      views: 7820,
      commentsCount: 0,
    },
    {
      id: 'post-9',
      title: 'Why Death-Over Bowling Economics Decide Modern T20 Championships',
      slug: 'death-over-bowling-economics-decide-t20-championships',
      excerpt:
        'Yorker accuracy, wide-line slower balls, and matchup bowling in overs 16–20 separate title winners from the rest.',
      content: `## Winning the Final Four Overs

In franchise and international T20s alike, teams that concede under 9.2 runs per over at the death win over 72% of close chases.`,
      coverImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
      categoryId: 'cat-ipl',
      categoryName: 'IPL',
      categorySlug: 'ipl',
      section: 'cricket',
      formatTag: 'T20',
      tags: ['IPL', 'T20', 'Bowling', 'Tactics'],
      authorName: 'Rohan Kulkarni',
      authorRole: 'IPL Correspondent',
      readTimeMinutes: 4,
      publishedAt: '2026-12-02T15:30:00Z',
      updatedAt: '2026-12-02T15:30:00Z',
      status: 'published',
      isTopStory: false,
      isTrending: true,
      isBestStory: true,
      likes: 265,
      views: 13450,
      commentsCount: 0,
    },
  ],
  media: [
    {
      id: 'med-1',
      name: 'cricket-stadium-hero.jpg',
      url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1400&q=80',
      mimeType: 'image/jpeg',
      size: 245000,
      createdAt: '2026-12-01T00:00:00Z',
    },
    {
      id: 'med-2',
      name: 'ipl-night-lights.jpg',
      url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
      mimeType: 'image/jpeg',
      size: 198000,
      createdAt: '2026-12-01T00:00:00Z',
    },
  ],
  comments: [
    {
      id: 'cmt-1',
      postId: 'post-1',
      postTitle: 'India Eye Bold Tactical Reset Ahead of 2027 World Cup Cycle',
      authorName: 'Karan S.',
      content: 'Locking down the No. 4 and No. 5 roles early is the smartest move they can make.',
      createdAt: '2026-12-10T11:00:00Z',
      approved: true,
    },
    {
      id: 'cmt-2',
      postId: 'post-1',
      postTitle: 'India Eye Bold Tactical Reset Ahead of 2027 World Cup Cycle',
      authorName: 'Meera P.',
      content: 'Experience still matters in knockout games—hope they keep a balanced mix.',
      createdAt: '2026-12-10T12:15:00Z',
      approved: true,
    },
    {
      id: 'cmt-3',
      postId: 'post-2',
      postTitle: 'Blockbuster IPL 2027 Trade Talks: Franchises Target Core All-Rounders',
      authorName: 'Devansh',
      content: 'If MI pulls off a strong domestic all-rounder trade, their XI becomes scary.',
      createdAt: '2026-12-09T16:40:00Z',
      approved: true,
    },
  ],
  messages: [
    {
      id: 'msg-1',
      type: 'work',
      name: 'Rahul Sharma (Brand Partnerships)',
      email: 'partnerships@example.com',
      subject: 'Sponsored IPL 2027 Campaign Inquiry',
      message: 'Hi CricketX team, we would love to discuss a sponsored content series for the upcoming IPL season.',
      createdAt: '2026-12-11T09:00:00Z',
      status: 'unread',
    },
  ],
  pages: [
    {
      slug: 'about',
      title: 'About CricketX',
      subtitle: 'Built for fans who live every ball, stat, and story.',
      content: `CricketX is an independent digital media platform covering cricket, IPL, international tours, records & stats, fan reactions, and current affairs.

Our mission is to deliver fast, engaging, and accurate sports journalism alongside the viral moments and sharp opinions that define modern cricket culture.

### What We Cover
- **Breaking Cricket News:** Squad updates, injuries, selections, and tournament schedules.
- **IPL & Franchise Leagues:** Trade rumours, tactical previews, and auction breakdowns.
- **Records & Stats:** Data-driven stories that uncover what the scoreboard alone doesn't show.
- **Opinions & Fan Reactions:** Bold takes and the pulse of the global cricket community.
- **Politics & Current Affairs:** Concise, readable coverage of major national and global developments.`,
      updatedAt: '2026-12-01T00:00:00Z',
    },
    {
      slug: 'privacy-policy',
      title: 'Privacy Policy',
      subtitle: 'How CricketX collects, uses, and protects your information.',
      content: `We respect your privacy. CricketX collects only the information you voluntarily submit via our contact, feedback, or comment forms. We do not sell personal data to third parties.`,
      updatedAt: '2026-12-01T00:00:00Z',
    },
    {
      slug: 'terms',
      title: 'Terms of Use',
      subtitle: 'Guidelines for using CricketX.',
      content: `By accessing CricketX, you agree to use the platform respectfully, refrain from automated scraping or abusive commenting, and respect intellectual property rights.`,
      updatedAt: '2026-12-01T00:00:00Z',
    },
    {
      slug: 'editorial-policy',
      title: 'Editorial Policy',
      subtitle: 'Our standards for reporting, opinions, and attribution.',
      content: `CricketX separates verified news reporting from opinion columns and fan reactions. All statistical claims are checked against official match records.`,
      updatedAt: '2026-12-01T00:00:00Z',
    },
    {
      slug: 'fact-check-policy',
      title: 'Fact-Check Policy',
      subtitle: 'How we verify breaking news and viral claims.',
      content: `Before publishing breaking updates, our editorial desk cross-verifies primary sources, board announcements, and official broadcast feeds.`,
      updatedAt: '2026-12-01T00:00:00Z',
    },
    {
      slug: 'corrections-policy',
      title: 'Corrections Policy',
      subtitle: 'Transparency when we update or fix a story.',
      content: `If a factual error is identified, we update the article promptly and note material corrections clearly.`,
      updatedAt: '2026-12-01T00:00:00Z',
    },
    {
      slug: 'copyright',
      title: 'Copyright & DMCA',
      subtitle: 'Intellectual property and takedown requests.',
      content: `All original articles, graphics, and editorial compilations on CricketX are protected by copyright. For rights inquiries, email legal@cricketx.com.`,
      updatedAt: '2026-12-01T00:00:00Z',
    },
    {
      slug: 'disclaimer',
      title: 'Disclaimer',
      subtitle: 'General informational disclaimer.',
      content: `Content published on CricketX is for informational and entertainment purposes. Opinions expressed in columns belong to their respective authors.`,
      updatedAt: '2026-12-01T00:00:00Z',
    },
  ],
};
