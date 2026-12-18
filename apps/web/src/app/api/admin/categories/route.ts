import { NextResponse } from 'next/server';
import {
  deleteCategory,
  getCategories,
  saveCategory,
  type Category,
} from '@cricketx/shared';

export async function GET() {
  const categories = await getCategories();
  return NextResponse.json({ categories });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<Category>;
  if (!body.name?.trim()) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 });
  }
  const slug = (body.slug || body.name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const category: Category = {
    id: body.id || `cat-${Date.now()}`,
    name: body.name.trim(),
    slug,
    parentSection: body.parentSection || 'cricket',
    description: body.description?.trim() || '',
    order: Number(body.order) || 1,
    featured: body.featured ?? true,
  };
  await saveCategory(category);
  return NextResponse.json({ category });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await deleteCategory(id);
  return NextResponse.json({ ok: true });
}
