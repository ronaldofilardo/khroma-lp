import { buildLlmsSummaryContent } from '@/modules/seo/llms-summary-builder';

export const dynamic = 'force-static';

export function GET() {
  return new Response(buildLlmsSummaryContent(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
