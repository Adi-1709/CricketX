import { NextResponse } from 'next/server';
import {
  deleteComment,
  deleteMessage,
  getComments,
  getMessages,
  updateMessageStatus,
  type ContactMessage,
} from '@cricketx/shared';

export async function GET() {
  const [messages, comments] = await Promise.all([
    getMessages(),
    getComments(),
  ]);
  return NextResponse.json({ messages, comments });
}

export async function PATCH(req: Request) {
  const body = (await req.json()) as {
    id?: string;
    status?: ContactMessage['status'];
  };
  if (!body.id || !body.status) {
    return NextResponse.json({ error: 'Missing id or status' }, { status: 400 });
  }
  await updateMessageStatus(body.id, body.status);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  if (type === 'comment') await deleteComment(id);
  else await deleteMessage(id);
  return NextResponse.json({ ok: true });
}
