import { NextResponse } from 'next/server';
import {
  deleteTickerItem,
  getTickerItems,
  saveTickerItem,
  type TickerItem,
} from '@cricketx/shared';

export async function GET() {
  const items = await getTickerItems();
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<TickerItem>;
  if (!body.label?.trim()) {
    return NextResponse.json({ error: 'Label is required' }, { status: 400 });
  }
  const item: TickerItem = {
    id: body.id || `tk-${Date.now()}`,
    label: body.label.trim(),
    href: body.href?.trim() || '/',
    badge: body.badge?.trim() || '',
    active: body.active ?? true,
    order: Number(body.order) || 1,
  };
  await saveTickerItem(item);
  return NextResponse.json({ item });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await deleteTickerItem(id);
  return NextResponse.json({ ok: true });
}
