const SITE_ORIGIN = 'https://www.khroma.com.br';
const INDEXNOW_HOST = 'www.khroma.com.br';
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/IndexNow';
const DEFAULT_SITEMAP_URL = `${SITE_ORIGIN}/sitemap.xml`;

function parseCliArgs(argv) {
  const args = argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const skipVerify = args.includes('--skip-verify');
  const sitemapIdx = args.indexOf('--sitemap');
  const sitemapUrl = sitemapIdx >= 0 && args[sitemapIdx + 1] ? args[sitemapIdx + 1] : DEFAULT_SITEMAP_URL;
  const urls = args.filter((arg, index) => {
    if (arg === '--dry-run' || arg === '--skip-verify' || arg === '--sitemap') return false;
    if (sitemapIdx >= 0 && index === sitemapIdx + 1) return false;
    return !arg.startsWith('--');
  });
  return { dryRun, skipVerify, sitemapUrl, urls };
}

function extractLocsFromSitemapXml(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((match) => match[1]);
}

async function fetchSitemapUrls(sitemapUrl) {
  const response = await fetch(sitemapUrl);
  if (!response.ok) {
    throw new Error(`Falha ao buscar sitemap em ${sitemapUrl}: HTTP ${response.status}`);
  }
  return extractLocsFromSitemapXml(await response.text());
}

async function verifyKeyHosted(keyLocation, indexNowKey) {
  const response = await fetch(keyLocation);
  if (!response.ok) {
    throw new Error(`Chave indisponível em ${keyLocation} (HTTP ${response.status}).`);
  }
  if ((await response.text()).trim() !== indexNowKey) {
    throw new Error(`Conteúdo divergente em ${keyLocation}.`);
  }
}

async function main() {
  const indexNowKey = (process.env.INDEXNOW_KEY || '').trim();
  if (!indexNowKey) {
    throw new Error('Variável INDEXNOW_KEY ausente. Defina a chave real antes de submeter ao IndexNow.');
  }
  const keyLocation = `${SITE_ORIGIN}/${indexNowKey}.txt`;
  const { dryRun, skipVerify, sitemapUrl, urls } = parseCliArgs(process.argv);
  const rawUrls = urls.length > 0 ? urls : await fetchSitemapUrls(sitemapUrl);
  const urlList = [...new Set(rawUrls)].filter((candidateUrl) => {
    try {
      return new URL(candidateUrl).host === INDEXNOW_HOST;
    } catch {
      return false;
    }
  });
  if (urlList.length === 0) {
    throw new Error('Nenhuma URL válida do domínio www.khroma.com.br encontrada.');
  }
  const payload = { host: INDEXNOW_HOST, key: indexNowKey, keyLocation, urlList };
  if (dryRun) {
    console.info('[DRY RUN] Payload IndexNow preparado:', JSON.stringify(payload, null, 2));
    return;
  }
  if (!skipVerify) {
    await verifyKeyHosted(keyLocation, indexNowKey);
  }
  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`Falha IndexNow (${response.status}): ${await response.text().catch(() => '')}`);
  }
  console.info(`URLs submetidas ao IndexNow com sucesso (${urlList.length}).`);
}

main().catch((err) => {
  console.error('Erro IndexNow:', err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
