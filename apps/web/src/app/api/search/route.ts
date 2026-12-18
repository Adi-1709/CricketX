import { NextResponse } from 'next/server';
import { getPosts } from '@cricketx/shared';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') || '').trim().toLowerCase();
  const posts = await getPosts();

  const filtered = q
    ? posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.formatTag.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
    : posts.slice(0, 8);

  return NextResponse.json({
    results: filtered.slice(0, 12).map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      categoryName: p.categoryName,
      formatTag: p.formatTag,
      publishedAt: p.publishedAt,
      coverImage: p.coverImage,
    })),
  });
}
