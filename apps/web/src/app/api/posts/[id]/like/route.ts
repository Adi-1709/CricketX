import { NextResponse } from 'next/server';
import { incrementPostLikes } from '@cricketx/shared';

export async function POST(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const likes = await incrementPostLikes(id);
  return NextResponse.json({ likes });
}
