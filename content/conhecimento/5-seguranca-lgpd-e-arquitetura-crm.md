---
dateModified: 2026-12-11
version: "1.1"
---

# 5. Segurança, LGPD e Arquitetura de Dados do CRM

> **Em resumo:** O CRM Khroma protege dados pessoais com criptografia avançada (AES-256-GCM), trilha imutável de alterações e consentimento registrado LGPD, isolando a administração de licenças da operação de áudio, vídeo e analíticos executada pelos parceiros.

## Controles de Segurança e Privacidade (LGPD)

| Controle de Proteção | Como Protege Parceiros e Clientes |
| :--- | :--- |
| **Criptografia AES-256-GCM** | Proteção em repouso de dados cadastrais sensíveis (CPF, CNPJ e documentos) com mascaramento em tela. |
| **Proteção de Credenciais (Argon2id)** | Acesso protegido para parceiros e separação rígida de dados entre carteiras e clientes. |
| **Registro Imutável de Alterações** | Histórico preservado de mudanças críticas em carteira, contratos e cobranças (auditoria append-only). |
| **Consentimento Registrado** | Comprovação da finalidade autorizada pelo titular conforme exige a LGPD. |

## Separação Entre Gestão Administrativa e Serviços com Vídeo

- **No painel administrativo do CRM (arquitetura de isolamento de mídia):** o CRM trafega apenas estados operacionais (equipamento ativo, indisponível ou liberação de acesso), sem centralizar gravações nem fotos pessoais no banco administrativo.
- **Nos serviços contratados pelo cliente:** soluções como [Portaria Inteligente, Vigilância Colaborativa, LPR e Biometria Facial](/conhecimento/7-catalogo-de-servicos-e-analiticos-ia) operam com áudio, imagem e vídeo na infraestrutura do parceiro regional credenciado, garantindo o funcionamento completo do serviço dentro das normas da LGPD.

## Perguntas Frequentes

### Onde ficam armazenadas as imagens de câmeras e biometria facial?
As imagens e transmissões de vídeo são processadas exclusivamente na camada operacional do parceiro credenciado contratado pelo cliente, nunca no banco administrativo do CRM.

### Como o cliente final ou titular exerce seus direitos previstos na LGPD?
Os pedidos de acesso, correção ou eliminação de dados seguem a Política de Privacidade oficial da Khroma e do integrador responsável pelo atendimento local.

Consulte também o [Glossário Técnico](/glossario) para definições claras.
