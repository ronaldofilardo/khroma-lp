import { buildLlmsFullContent } from '@/modules/seo/llms-full-builder';

export const dynamic = 'force-static';

export function GET() {
  return new Response(buildLlmsFullContent(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
