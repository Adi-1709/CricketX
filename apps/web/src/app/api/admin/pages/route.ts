import { NextResponse } from 'next/server';
import { getPages, savePage, type StaticPage } from '@cricketx/shared';

export async function GET() {
  const pages = await getPages();
  return NextResponse.json({ pages });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<StaticPage>;
  if (!body.slug?.trim() || !body.title?.trim()) {
    return NextResponse.json(
      { error: 'Slug and title are required' },
      { status: 400 }
    );
  }

  const saved = await savePage({
    slug: body.slug.trim(),
    title: body.title.trim(),
    subtitle: body.subtitle?.trim() || '',
    content: body.content || '',
    updatedAt: new Date().toISOString(),
  });

  return NextResponse.json({ page: saved });
}
