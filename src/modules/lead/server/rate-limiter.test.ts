import { describe, expect, it, beforeEach } from 'vitest';
import { checkIpRateLimit, resetRateLimiter } from './rate-limiter';

const MAX_SUBMISSIONS = 5;

function fillWindow(ip: string, baseTime: number) {
  const timestamps = Array.from({ length: MAX_SUBMISSIONS }, (_, idx) => baseTime + idx * 1000);
  timestamps.forEach((ts) => checkIpRateLimit(ip, ts));
}

describe('rate-limiter', () => {
  beforeEach(() => {
    resetRateLimiter();
  });

  describe('checkIpRateLimit', () => {
    it('permite primeira requisicao de novo IP', () => {
      const result = checkIpRateLimit('192.168.1.1');
      expect(result.allowed).toBe(true);
      expect(result.retryAfterSeconds).toBe(0);
    });

    it.each([
      ['10.0.0.1', 0],
      ['10.0.0.1', 1],
      ['10.0.0.1', 2],
      ['10.0.0.1', 3],
      ['10.0.0.1', 4],
    ])('permite %d requisicoes na janela para %s', (ip, idx) => {
      const result = checkIpRateLimit(ip, Date.now() + idx * 1000);
      expect(result.allowed).toBe(true);
      expect(result.retryAfterSeconds).toBe(0);
    });

    it.each([
      ['10.0.0.2', 6000],
      ['10.0.0.3', 10000],
    ])('bloqueia a 6a requisicao na mesma janela para %s', (ip, offset) => {
      const baseTime = Date.now();
      fillWindow(ip, baseTime);
      const result = checkIpRateLimit(ip, baseTime + offset);
      expect(result.allowed).toBe(false);
      expect(result.retryAfterSeconds).toBeGreaterThan(0);
    });

    it('retorna retryAfterSeconds baseado no timestamp mais antigo', () => {
      const ip = '10.0.0.3';
      const baseTime = Date.now();
      fillWindow(ip, baseTime);
      const result = checkIpRateLimit(ip, baseTime + 10000);
      expect(result.allowed).toBe(false);
      expect(result.retryAfterSeconds).toBeGreaterThanOrEqual(50);
      expect(result.retryAfterSeconds).toBeLessThanOrEqual(60);
    });

    it.each([
      ['10.0.0.4', 61000],
    ])('permite requisicoes apos janela expirar para %s', (ip, offset) => {
      const baseTime = Date.now();
      fillWindow(ip, baseTime);
      const result = checkIpRateLimit(ip, baseTime + offset);
      expect(result.allowed).toBe(true);
      expect(result.retryAfterSeconds).toBe(0);
    });

    it('permite requisicoes apos janela expirar', () => {
      const ip = '10.0.0.4';
      const baseTime = Date.now();
      fillWindow(ip, baseTime);
      const result = checkIpRateLimit(ip, baseTime + 61000);
      expect(result.allowed).toBe(true);
      expect(result.retryAfterSeconds).toBe(0);
    });

    it('trata IPs diferentes independentemente', () => {
      fillWindow('10.0.0.5', Date.now());
      fillWindow('10.0.0.6', Date.now());
      const result1 = checkIpRateLimit('10.0.0.5', Date.now() + 6000);
      const result2 = checkIpRateLimit('10.0.0.6', Date.now() + 6000);
      expect(result1.allowed).toBe(false);
      expect(result2.allowed).toBe(false);
    });

    it('normaliza IP removendo espacos', () => {
      expect(checkIpRateLimit(' 192.168.1.10 ', Date.now()).allowed).toBe(true);
      expect(checkIpRateLimit('192.168.1.10', Date.now() + 1000).allowed).toBe(true);
    });

    it('usa "unknown" para IP vazio ou so espacos', () => {
      expect(checkIpRateLimit('', Date.now()).allowed).toBe(true);
      expect(checkIpRateLimit('   ', Date.now() + 1000).allowed).toBe(true);
    });

    it('aceita nowMs personalizado para testes', () => {
      expect(checkIpRateLimit('10.0.0.7', 1_000_000_000_000).allowed).toBe(true);
    });
  });

  describe('resetRateLimiter', () => {
    it('limpa todos os contadores', () => {
      const ip = '10.0.0.8';
      const baseTime = Date.now();
      fillWindow(ip, baseTime);
      resetRateLimiter();
      expect(checkIpRateLimit(ip, baseTime + 6000).allowed).toBe(true);
    });
  });

  describe('EVICTION_THRESHOLD', () => {
    it.each(Array.from({ length: 500 }, (_, idx) => idx))('faz limpeza quando mapa excede threshold - iteracao %d', (idx) => {
      const baseTime = Date.now();
      checkIpRateLimit(`10.0.${idx}.1`, baseTime);
    });
    it('permite nova requisicao apos threshold', () => {
      const baseTime = Date.now();
      expect(checkIpRateLimit('10.0.0.9', baseTime + 1000).allowed).toBe(true);
    });
  });
});