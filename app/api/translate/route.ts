import { NextRequest, NextResponse } from 'next/server';
import { callGemini } from '@/lib/gemini';
import { realToLinkedIn, linkedInToReal, generateLinkedInPost } from '@/lib/prompts';
import type { TranslateRequest } from '@/lib/types';

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function rateLimit(ip: string, maxRequests = 30, windowMs = 60000): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (entry.count >= maxRequests) {
    return false;
  }

  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';

    if (!rateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Even LinkedIn has limits. Try again in a minute.' },
        { status: 429 }
      );
    }

    const { text, direction, persona }: TranslateRequest = await req.json();

    if (!text || !text.trim()) {
      return NextResponse.json({ error: 'No text provided' }, { status: 400 });
    }

    if (text.length > 5000) {
      return NextResponse.json({ error: 'Text too long (max 5000 chars)' }, { status: 400 });
    }

    let prompt: string;
    let temperature: number;

    switch (direction) {
      case 'to-linkedin':
        prompt = realToLinkedIn(text, persona);
        temperature = 1.0;
        break;
      case 'to-real':
        prompt = linkedInToReal(text);
        temperature = 1.0;
        break;
      case 'generate-post':
        prompt = generateLinkedInPost(text, persona);
        temperature = 1.2;
        break;
      default:
        return NextResponse.json({ error: 'Invalid direction' }, { status: 400 });
    }

    let rawText: string;
    try {
      rawText = await callGemini(prompt, temperature);
    } catch {
      return NextResponse.json({ error: 'Translation failed' }, { status: 500 });
    }

    let result;
    try {
      result = JSON.parse(rawText);
    } catch {
      try {
        rawText = await callGemini(prompt, temperature);
        result = JSON.parse(rawText);
      } catch {
        return NextResponse.json({ error: 'No response from AI' }, { status: 500 });
      }
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Translation error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
