export interface HeroContent {
  eyebrow: string;
  headline: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  trustNote?: string;
}

export const HERO_B2B_CONTENT: HeroContent = {
  eyebrow: 'Plataforma B2B para segurança e automação',
  headline: 'Fornecedor de equipamentos de ponta com IA embarcada e gestão da carteira no CRM',
  subtitle:
    'Resolva em uma só plataforma o fornecimento de equipamentos de ponta com serviços de IA embarcada, o controle de estoque por S/N e a gestão completa da carteira de clientes finais — do cadastro à cobrança via gateway Asaas ou Canal Próprio, com licenciamento 1:1 sem saldo pré-pago.',
  primaryCta: {
    label: 'Quero ser parceiro KHROMA',
    href: '#cadastro-integrador',
  },
  secondaryCta: {
    label: 'Sou cliente final',
    href: '/para-clientes',
  },
  trustNote: 'Triagem direta com a equipe KHROMA · Comodato, locação ou comercialização conforme equipamento',
};

export const KEY_TAKEAWAYS_B2B: readonly string[] = [
  'Fornecedor de equipamentos de ponta em comodato (24, 36 ou 48 meses) com serviços de IA embarcada: Portaria Inteligente, LPR, Biometria Facial, Mapa de Calor, Contador de Objetos, Detecção de Humano, Garupa e Perímetro.',
  'Gestão completa da carteira de clientes finais (Condomínio, Empresa, Indústria ou Residência via CPF/CNPJ), do cadastro inicial até a instalação final.',
  'Controle total do estoque de equipamentos consignados e remessas rastreadas por número de série (S/N) direto no CRM.',
  'Licenciamento 1:1 sem saldo pré-pago: 1ª licença cheia na ativação, acerto proporcional na 2ª cobrança e recorrência mensal a partir da 3ª.',
  'Integração nativa com o gateway de pagamento Asaas para cobrança de cada cliente (ou Canal Próprio sem taxa de boleto) e custódia em conformidade LGPD.',
];
