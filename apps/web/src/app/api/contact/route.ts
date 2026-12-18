import { NextResponse } from 'next/server';
import { addMessage } from '@cricketx/shared';

export async function POST(req: Request) {
  const body = (await req.json()) as {
    type?: 'contact' | 'work' | 'feedback';
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  };

  if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
    return NextResponse.json(
      { error: 'Name, email, and message are required.' },
      { status: 400 }
    );
  }

  const saved = await addMessage({
    id: `msg-${Date.now()}`,
    type: body.type || 'contact',
    name: body.name.trim(),
    email: body.email.trim(),
    subject: (body.subject || 'General Inquiry').trim(),
    message: body.message.trim(),
    createdAt: new Date().toISOString(),
    status: 'unread',
  });

  return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
}
