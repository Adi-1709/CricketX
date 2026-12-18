import { NextResponse } from 'next/server';
import {
  deleteMediaItem,
  getMediaItems,
  uploadMediaFile,
} from '@cricketx/shared';

export async function GET() {
  const media = await getMediaItems();
  return NextResponse.json({ media });
}

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get('file');
  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
  }

  const arrayBuffer = await file.arrayBuffer();
  const item = await uploadMediaFile({
    fileName: file.name,
    mimeType: file.type || 'image/jpeg',
    buffer: new Uint8Array(arrayBuffer),
    publicBaseUrl: process.env.NEXT_PUBLIC_WEB_URL || 'http://localhost:3000',
  });

  return NextResponse.json({ item }, { status: 201 });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await deleteMediaItem(id);
  return NextResponse.json({ ok: true });
}
