import fs from 'node:fs';
import path from 'node:path';

const isProductionStage = process.env.NEXT_PUBLIC_SITE_STAGE === 'production';

if (!isProductionStage) {
  console.info('check-production-readiness: etapa nao-producao; checagem estrita ignorada.');
  process.exit(0);
}

const failures = [];
const bingFile = path.join(process.cwd(), 'public', 'BingSiteAuth.xml');

if (!fs.existsSync(bingFile) || fs.readFileSync(bingFile, 'utf8').includes('PENDENTE')) {
  failures.push('public/BingSiteAuth.xml ainda contem hash PENDENTE ou esta ausente.');
}

const deliveryMode =
  process.env.LEAD_DELIVERY_MODE?.trim().toLowerCase() === 'email' ? 'email' : 'crm';

const deliveryVars =
  deliveryMode === 'email'
    ? ['RESEND_API_KEY', 'LEAD_NOTIFY_EMAIL']
    : ['KHROMA_CRM_URL', 'KHROMA_LEAD_INGESTION_SECRET'];

const requiredVars = [
  'NEXT_PUBLIC_ORG_LEGAL_NAME',
  'NEXT_PUBLIC_ORG_TAX_ID',
  'NEXT_PUBLIC_ORG_DPO_EMAIL',
  ...deliveryVars,
];

for (const envName of requiredVars) {
  if (!process.env[envName]?.trim()) {
    failures.push(`Variavel obrigatoria ausente para producao: ${envName}`);
  }
}

if (failures.length > 0) {
  console.error('Falha na validacao de producao:\n- ' + failures.join('\n- '));
  process.exit(1);
}

console.info('check-production-readiness: configuracao de producao validada.');
