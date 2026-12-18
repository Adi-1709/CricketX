import { NextResponse } from 'next/server';
import { getSettings, saveSettings, type SiteSettings } from '@cricketx/shared';

export async function GET() {
  const settings = await getSettings();
  return NextResponse.json({ settings });
}

export async function PUT(req: Request) {
  const body = (await req.json()) as SiteSettings;
  const saved = await saveSettings(body);
  return NextResponse.json({ settings: saved });
}
