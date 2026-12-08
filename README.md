# TradutorPortuguesToLibras

Projeto de evolução pessoal para traduzir palavras e frases digitadas em português brasileiro para animações de sinais em Libras.

## Visão do MVP
- Entrada de texto em português brasileiro.
- Resolução de palavras conhecidas em sinais ou soletração manual (datilologia) quando o sinal ainda não estiver cadastrado.
- Renderização visual das mãos na tela, iniciando na Web e evoluindo para Android e iOS com Capacitor.

## Arquitetura Inicial
- **Frontend:** React + TypeScript + Vite (futuro empacotamento mobile via Capacitor).
- **Backend:** API REST desacoplada para normalização de texto, consulta ao dicionário e montagem da sequência de sinais.

## Roadmap de Commits
1. `chore: init monorepo structure` — Estrutura inicial, `.gitignore` e documentação base.
2. `feat(backend): add dictionary lookup and translation endpoint` — Primeira rota funcional de tradução/soletração.
3. `feat(frontend): add text input and isolated hand stage` — Tela inicial e componente isolado de exibição dos sinais.
4. `feat(mobile): configure capacitor for android and ios` — Empacotamento mobile após validação do fluxo Web.
