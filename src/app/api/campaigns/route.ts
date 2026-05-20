import { NextResponse } from 'next/server';

// In-memory store for MVP demo purposes
const campaignsDb: Record<string, any> = {};

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const slug = Math.random().toString(36).substring(2, 10);
    
    campaignsDb[slug] = {
      ...data,
      createdAt: new Date().toISOString()
    };
    
    return NextResponse.json({ success: true, slug });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save campaign' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');
  
  if (!slug || !campaignsDb[slug]) {
    return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
  }
  
  return NextResponse.json(campaignsDb[slug]);
}
