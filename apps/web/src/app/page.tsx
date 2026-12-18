import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  Eye,
  Heart,
  MessageCircle,
} from 'lucide-react';
import { getCategories, getPosts, getSettings, type Post } from '@cricketx/shared';
import { formatPostDate, PostCard } from '@/components/PostCard';

export const dynamic = 'force-dynamic';

function SectionBlock({
  eyebrow,
  title,
  href,
  linkLabel = 'See all',
  posts,
}: {
  eyebrow: string;
  title: string;
  href: string;
  linkLabel?: string;
  posts: Post[];
}) {
  if (posts.length === 0) return null;
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-text)]">
            {eyebrow}
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[var(--fg)]">
            {title}
          </h2>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted)] transition hover:text-[var(--fg)]"
        >
          {linkLabel} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}

export default async function HomePage() {
  const [settings, categories, posts] = await Promise.all([
    getSettings(),
    getCategories(),
    getPosts(),
  ]);

  const topStory = posts.find((p) => p.isTopStory) || posts[0];
  const trendingPosts = posts
    .filter((p) => p.isTrending && p.id !== topStory?.id)
    .slice(0, 5);
  const mostReadPosts = [...posts].sort((a, b) => b.views - a.views).slice(0, 4);
  const latestPosts = posts.filter((p) => p.id !== topStory?.id).slice(0, 6);

  const iplPosts = posts.filter((p) => p.categorySlug === 'ipl').slice(0, 3);
  const intlPosts = posts
    .filter((p) => p.categorySlug === 'international-cricket')
    .slice(0, 3);
  const statsPosts = posts
    .filter((p) => p.categorySlug === 'records-stats')
    .slice(0, 3);
  const opinionPosts = posts
    .filter((p) => p.categorySlug === 'opinion-fan-reactions')
    .slice(0, 3);
  const otherPosts = posts
    .filter((p) => p.categorySlug === 'cricket-other-news')
    .slice(0, 3);
  const bestStories = posts.filter((p) => p.isBestStory).slice(0, 3);
  const politicsPosts = posts.filter((p) => p.section === 'politics').slice(0, 3);

  const tagCounts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags || []) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }
  }
  const trendingTopics = Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-14">
      {/* Quick Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <Link
          href="/search?sort=trending"
          className="shrink-0 rounded-full bg-[var(--brand)] px-4 py-1.5 text-xs font-bold text-[var(--brand-fg)]"
        >
          Trending
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={cat.slug === 'politics' ? '/politics' : `/category/${cat.slug}`}
            className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-xs font-semibold text-[var(--fg)] transition hover:border-[var(--brand)]/50"
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {/* HERO: 2/3 Editor's Pick Top Story + 1/3 Trending Now */}
      <section className="grid gap-6 lg:grid-cols-12">
        {topStory && (
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-text)]">
                {settings.heroBadge || "Editor's pick"}
              </span>
              <span className="text-xs text-[var(--subtle)]">•</span>
              <span className="text-xs font-semibold text-[var(--muted)]">
                Top story
              </span>
            </div>

            <article className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={topStory.coverImage}
                  alt={topStory.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06080c] via-[#06080c]/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--brand)] px-3 py-1 text-xs font-bold text-[var(--brand-fg)]">
                      {topStory.categoryName}
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                      {topStory.formatTag}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                    <Link
                      href={`/posts/${topStory.slug}`}
                      className="after:absolute after:inset-0"
                    >
                      {topStory.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 line-clamp-2 max-w-2xl text-sm text-slate-200 sm:text-base">
                    {topStory.excerpt}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-300">
                    <time>{formatPostDate(topStory.publishedAt)}</time>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {topStory.readTimeMinutes} min
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Heart className="h-3.5 w-3.5" />
                      {topStory.likes}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="h-3.5 w-3.5" />
                      {topStory.commentsCount}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* Right 1/3: Trending Now */}
        <aside className="lg:col-span-4 flex flex-col">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-text)]">
                Right now
              </span>
              <span className="text-xs text-[var(--subtle)]">•</span>
              <h2 className="font-display text-sm font-bold text-[var(--fg)]">
                Trending Now
              </h2>
            </div>
            <Link
              href="/search?sort=trending"
              className="text-xs font-semibold text-[var(--muted)] hover:text-[var(--fg)]"
            >
              See all
            </Link>
          </div>

          <div className="flex-1 divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2">
            {trendingPosts.map((post, idx) => (
              <Link
                key={post.id}
                href={`/posts/${post.slug}`}
                className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-[var(--surface-2)]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--surface-2)] font-display text-xs font-bold text-[var(--muted)] group-hover:bg-[var(--brand)] group-hover:text-white">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-text)]">
                    {post.categoryName}
                  </p>
                  <h3 className="mt-0.5 line-clamp-2 font-display text-sm font-bold leading-snug text-[var(--fg)] group-hover:text-[var(--brand-text)]">
                    {post.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-[var(--subtle)]">
                    {formatPostDate(post.publishedAt)} • {post.readTimeMinutes} min
                  </p>
                </div>
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="h-14 w-16 shrink-0 rounded-lg object-cover"
                />
              </Link>
            ))}
          </div>
        </aside>
      </section>

      {/* Latest News */}
      <SectionBlock
        eyebrow="Fresh off the press"
        title="Latest News"
        href="/blog"
        linkLabel="See all"
        posts={latestPosts}
      />

      {/* Most Read This Week + Trending Topics */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-text)]">
                Most read this week
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[var(--fg)]">
                Popular Stories
              </h2>
            </div>
            <Link
              href="/search?sort=trending"
              className="text-xs font-semibold text-[var(--muted)] hover:text-[var(--fg)]"
            >
              See all
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {mostReadPosts.map((post, idx) => (
              <Link
                key={post.id}
                href={`/posts/${post.slug}`}
                className="group flex items-start gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:border-[var(--brand)]/40"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-2)] font-display text-xs font-extrabold text-[var(--fg)]">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-text)]">
                    {post.categoryName}
                  </span>
                  <h3 className="mt-0.5 line-clamp-2 font-display text-sm font-bold text-[var(--fg)] group-hover:text-[var(--brand-text)]">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-[var(--subtle)]">
                    <Eye className="h-3 w-3" />
                    {post.views.toLocaleString()} reads
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-text)]">
              Explore
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[var(--fg)]">
              Trending Topics
            </h2>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex flex-wrap gap-2">
              {trendingTopics.map(([tag, count]) => (
                <Link
                  key={tag}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs font-semibold text-[var(--fg)] transition hover:border-[var(--brand)] hover:text-[var(--brand-text)]"
                >
                  <span>#{tag}</span>
                  <span className="text-[10px] text-[var(--subtle)]">{count}</span>
                </Link>
              ))}
            </div>
            <Link
              href="/blog"
              className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-text)] hover:underline"
            >
              Browse all categories →
            </Link>
          </div>
        </aside>
      </section>

      {/* Best Stories */}
      <SectionBlock
        eyebrow="Best stories"
        title="Best Stories"
        href="/best-stories"
        posts={bestStories}
      />

      {/* Category Spotlights */}
      <SectionBlock
        eyebrow="Franchise cricket"
        title="IPL"
        href="/category/ipl"
        posts={iplPosts}
      />

      <SectionBlock
        eyebrow="Global tours"
        title="International"
        href="/category/international-cricket"
        posts={intlPosts}
      />

      <SectionBlock
        eyebrow="Milestones"
        title="Records & Stats"
        href="/category/records-stats"
        posts={statsPosts}
      />

      {/* About Us, Our Community & By the Numbers */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-text)]">
              About us
            </span>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--fg)] sm:text-3xl">
              {settings.siteName} — cricket news, stats and stories
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {settings.aboutSummary}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-bold text-[var(--bg)] transition hover:opacity-90"
              >
                Read our full story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact?type=work"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-bold text-[var(--fg)] transition hover:bg-[var(--surface-2)]"
              >
                Work with us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--subtle)]">
                Our community — Active across platforms
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {settings.socialStats.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 text-center transition hover:border-[var(--brand)]/40"
                  >
                    <p className="font-display text-xl font-black text-[var(--fg)]">
                      {soc.count}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[var(--muted)]">
                      {soc.platform}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--subtle)]">
                By the numbers — Stats &amp; growth
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {settings.growthStats.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3 text-center"
                  >
                    <p className="font-display text-lg font-extrabold text-[var(--fg)]">
                      {stat.value}
                    </p>
                    <p className="text-[11px] font-medium text-[var(--muted)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionBlock
        eyebrow="Columns & fan pulse"
        title="Opinions and Reactions"
        href="/category/opinion-fan-reactions"
        posts={opinionPosts}
      />

      <SectionBlock
        eyebrow="Viral & off-field"
        title="Other News"
        href="/category/cricket-other-news"
        posts={otherPosts}
      />

      <SectionBlock
        eyebrow="Current affairs"
        title="Politics"
        href="/politics"
        posts={politicsPosts}
      />

      {/* Partners / Collaborated With */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-text)]">
          Partners
        </p>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-[var(--fg)]">
          Proudly Collaborated With
        </h2>
        <p className="mx-auto mt-1 max-w-xl text-sm text-[var(--muted)]">
          Trusted by marketing teams of leading brands in sports and beyond.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {settings.partners.map((partner) => (
            <a
              key={partner.id}
              href={partner.websiteUrl || '#'}
              className="flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-4 font-display text-sm font-bold text-[var(--fg)] transition hover:border-[var(--brand)]/40"
            >
              {partner.logoUrl ? (
                <img
                  src={partner.logoUrl}
                  alt={partner.name}
                  className="h-7 w-auto object-contain"
                />
              ) : (
                partner.name
              )}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
