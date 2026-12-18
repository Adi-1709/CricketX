import { NextResponse } from 'next/server';
import { addComment, getPostById } from '@cricketx/shared';

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = (await req.json()) as { authorName?: string; content?: string };
  const authorName = (body.authorName || '').trim();
  const content = (body.content || '').trim();

  if (!authorName || !content) {
    return NextResponse.json(
      { error: 'Name and comment are required.' },
      { status: 400 }
    );
  }

  const post = await getPostById(id);
  const comment = await addComment({
    id: `cmt-${Date.now()}`,
    postId: id,
    postTitle: post?.title,
    authorName: authorName.slice(0, 60),
    content: content.slice(0, 1000),
    createdAt: new Date().toISOString(),
    approved: true,
  });

  return NextResponse.json({ comment }, { status: 201 });
}
