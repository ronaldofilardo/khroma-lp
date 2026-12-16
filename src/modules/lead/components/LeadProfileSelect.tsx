'use client';

import type {
  ConsumerUnitType,
  LeadAudienceProfile,
  PartnerInterestProfile,
} from '../domain/lead-schema-rules';
import type { LeadFormValues } from '../hooks/use-lead-form';

interface LeadProfileSelectProps {
  audienceProfile: LeadAudienceProfile;
  partnerProfile: PartnerInterestProfile;
  consumerUnitType: ConsumerUnitType;
  onChange: <Key extends keyof LeadFormValues>(field: Key, value: LeadFormValues[Key]) => void;
}

const selectStyle = {
  backgroundColor: 'var(--surface-canvas)',
  color: 'var(--ink-primary)',
  border: 'var(--border-frame) solid var(--border-subtle)',
  borderRadius: 'var(--radius-sm)',
};

export function LeadProfileSelect({
  audienceProfile,
  partnerProfile,
  consumerUnitType,
  onChange,
}: LeadProfileSelectProps) {
  if (audienceProfile === 'PARTNER_B2B') {
    return (
      <div>
        <label htmlFor="lead-partner-profile" className="block text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
          Perfil de atuação
        </label>
        <select
          id="lead-partner-profile"
          name="partnerProfile"
          value={partnerProfile}
          onChange={(event) => onChange('partnerProfile', event.target.value as PartnerInterestProfile)}
          className="mt-1.5 min-h-[44px] w-full cursor-pointer px-3.5 py-2.5 text-base"
          style={selectStyle}
        >
          <option value="INTEGRADOR">Integrador (implantação e carteira de clientes)</option>
          <option value="GESTOR">Master (desenvolvimento regional e rede de integradores)</option>
          <option value="DISTRIBUIDOR">Master com Estoque (Distribuidor Autorizado)</option>
        </select>
      </div>
    );
  }

  return (
    <div>
      <label htmlFor="lead-consumer-unit-type" className="block text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
        Segmento de interesse (CPF ou CNPJ)
      </label>
      <select
        id="lead-consumer-unit-type"
        name="consumerUnitType"
        value={consumerUnitType}
        onChange={(event) => onChange('consumerUnitType', event.target.value as ConsumerUnitType)}
        className="mt-1 w-full border px-3 py-2 text-base"
        style={selectStyle}
      >
        <option value="CONDOMINIO">Condomínio (residencial ou empresarial)</option>
        <option value="RESIDENCIA">Residência</option>
        <option value="EMPRESA">Empresa</option>
        <option value="INDUSTRIA">Indústria</option>
        <option value="COMERCIO">Comércio</option>
        <option value="PROPRIEDADE_RURAL">Propriedade rural</option>
      </select>
    </div>
  );
}
