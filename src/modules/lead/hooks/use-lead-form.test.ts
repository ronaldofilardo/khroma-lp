import { describe, expect, it, vi } from 'vitest';
import {
  createInitialFormValues,
  runLeadSubmission,
  type LeadFormState,
} from './use-lead-form';

describe('use-lead-form runLeadSubmission', () => {
  it('transita de loading para success e retorna true em envio aceito', async () => {
    const states: LeadFormState[] = [];
    const executor = vi.fn().mockResolvedValue({
      status: 'success',
      message: 'Enviado com sucesso.',
    });
    const values = { ...createInitialFormValues(), name: 'Ana', lgpdAccepted: true };

    const succeeded = await runLeadSubmission(values, 'PARTNER_B2B', executor, (next) =>
      states.push(next),
    );

    expect(succeeded).toBe(true);
    expect(states.map((entry) => entry.status)).toEqual(['loading', 'success']);
  });

  it('transita de loading para error com fieldErrors quando acao rejeita', async () => {
    const states: LeadFormState[] = [];
    const executor = vi.fn().mockResolvedValue({
      status: 'error',
      message: 'Revise os campos.',
      fieldErrors: { phone: 'Telefone invalido' },
    });

    const succeeded = await runLeadSubmission(
      createInitialFormValues(),
      'CONSUMER_CLIENT',
      executor,
      (next) => states.push(next),
    );

    expect(succeeded).toBe(false);
    expect(states.map((entry) => entry.status)).toEqual(['loading', 'error']);
    expect(states[1]?.fieldErrors.phone).toBe('Telefone invalido');
  });

  it('captura falha inesperada e transita para estado error amigavel', async () => {
    const states: LeadFormState[] = [];
    const executor = vi.fn().mockRejectedValue(new Error('Network down'));

    const succeeded = await runLeadSubmission(
      createInitialFormValues(),
      'PARTNER_B2B',
      executor,
      (next) => states.push(next),
    );

    expect(succeeded).toBe(false);
    expect(states[1]?.status).toBe('error');
  });
});
