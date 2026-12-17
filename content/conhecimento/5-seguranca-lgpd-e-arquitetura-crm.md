---
version: "2.0"
dateModified: "2026-12-16"
description: "Conheça os controles LGPD do CRM KHROMA: criptografia AES-256-GCM, proteção Argon2id, auditoria append-only e isolamento entre gestão e mídia."
---

# 5. Segurança, LGPD e Arquitetura de Dados do CRM

> **Em resumo:** O CRM KHROMA protege dados cadastrais com criptografia AES-256-GCM, proteção de credenciais Argon2id, trilha de auditoria append-only e registro de consentimento LGPD, isolando a camada administrativa da operação de áudio, vídeo e analíticos executada pelos parceiros.

## Controles Técnicos de Proteção de Dados (LGPD)

A arquitetura do CRM KHROMA foi estruturada para separar dados administrativos de fluxos operacionais de mídia, aplicando controles verificáveis em todas as camadas:

| Controle Implementado | Finalidade e Proteção Prática |
| :--- | :--- |
| **Criptografia AES-256-GCM** | Proteção em repouso de CPF, CNPJ e dados sensíveis com busca determinística por hash e mascaramento em interface |
| **Proteção de Credenciais (Argon2id)** | Armazenamento seguro de senhas de parceiros Master e Integradores com isolamento rígido por carteira |
| **Auditoria Append-Only (`before`/`after`)** | Registro imutável de estado anterior e posterior em alterações críticas de carteira, contratos, licenças e apurações |
| **Consentimento Versionado** | Registro formal da finalidade autorizada pelo titular na coleta de leads e cadastros, em conformidade com a LGPD |

## Isolamento Entre CRM Administrativo e Camada de Mídia

- **No CRM administrativo (sinais lógicos):** o sistema trafega e armazena apenas eventos de estado operacional (`ONLINE`, `OFFLINE`, `ERROR`, `ACCESS_GRANTED`) necessários para controlar licenças, estoque por S/N e adimplência. Nenhuma fotografia de morador, placa ou gravação de câmera fica armazenada no banco administrativo do CRM.
- **Na camada operacional dos parceiros:** os serviços contratados pelo cliente — como [Portaria Inteligente, Vigilância Colaborativa, LPR e Biometria Facial](/conhecimento/7-catalogo-de-servicos-e-analiticos-ia) — processam áudio, imagem e vídeo diretamente na infraestrutura operacional do parceiro regional credenciado, respeitando os prazos de retenção (como 7 dias ou 30 dias) e as obrigações da LGPD.

## Governança Multi-Tenant na Rede ORBITAL

Cada parceiro Master acessa exclusivamente os Integradores e indicadores da sua carteira regional, enquanto cada Integrador visualiza apenas os clientes finais vinculados à sua operação. A Landing Page pública não mantém banco de dados próprio: as solicitações enviadas pelos [formulários de atendimento](/para-clientes) são validadas no servidor e encaminhadas via canal autenticado ao CRM para triagem.

## Perguntas Frequentes

### Onde ficam armazenadas as imagens de câmeras e biometria facial?
As imagens, vídeos e leituras biométricas são processadas exclusivamente na camada operacional do parceiro regional contratado pelo cliente, nunca no banco administrativo do CRM KHROMA.

### Um parceiro Master ou Integrador consegue ver dados da carteira de outro parceiro?
Não. A arquitetura garante isolamento estrito entre carteiras e organizações atendidas, registrando qualquer mudança administrativa em trilha de auditoria append-only.

### Como o titular exerce seus direitos de acesso, correção ou eliminação (LGPD)?
As solicitações seguem as diretrizes da Política de Privacidade oficial da KHROMA & Co. e do parceiro regional responsável pelo atendimento local, com registro auditável do atendimento.

## Referências Relacionadas

- Leia a política completa de coleta de dados em [Política de Privacidade](/privacidade).
- Consulte as definições técnicas de isolamento no [Glossário Técnico](/glossario).
- Veja como condomínios e empresas são atendidos com conformidade LGPD em [Controle de Acesso para Condomínios e Empresas](/para-clientes).
