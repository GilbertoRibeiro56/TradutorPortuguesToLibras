# TradutorPortuguesToLibras

Projeto de evolução pessoal para traduzir palavras e frases digitadas em português brasileiro para animações de sinais em Libras, com aplicação web e empacotamento mobile via Capacitor.

## Visão do MVP
- Entrada de texto em português brasileiro.
- Resolução de palavras conhecidas em sinais ou soletração manual (datilologia, A–Z) quando o sinal ainda não estiver cadastrado.
- Renderização visual das mãos na tela, iniciando na Web e evoluindo para Android (e iOS) com Capacitor.

## Arquitetura Atual
- **Frontend:** React + TypeScript + Vite empacotado com Capacitor (`capacitor.config.ts`, `src/services/translatorApi.ts` e projeto nativo em `frontend/android`).
- **Backend:** API REST em FastAPI servida com Uvicorn (`app.main:app`), responsável por normalização, consulta ao dicionário, montagem da sequência de sinais e endpoints `/health` e `/translate`.
- **Comunicação em rede local:** O frontend lê `VITE_API_URL` (com fallback configurável em `translatorApi.ts`) para se comunicar com o backend na mesma rede Wi-Fi (ex.: `http://192.168.2.21:8000`).

## Como Rodar Localmente (Backend + Android)

### 1. Backend (FastAPI / Uvicorn)
1. Acesse a pasta do backend e ative o ambiente virtual:
   ```bash
   cd ~/tradutor-libras/backend
   source .venv/bin/activate
   ```
2. Suba o servidor escutando em todas as interfaces da rede local:
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
   ```
3. Confirme o IP local do computador (`hostname -I`) e teste `http://SEU_IP_LOCAL:8000/health` no navegador do celular na mesma rede Wi-Fi.

### 2. Frontend e APK Android (Capacitor)
1. Configure `VITE_API_URL` apontando para o IP local do backend (ex.: `http://192.168.2.21:8000`) e alinhe o fallback em `frontend/src/services/translatorApi.ts`.
2. Em `frontend/capacitor.config.ts`, mantenha `androidScheme: "http"` e `cleartext: true` dentro de `server` para evitar bloqueio de *Mixed Content* ao chamar um backend HTTP local:
   ```ts
   server: {
     androidScheme: "http",
     cleartext: true,
   },
   ```
3. Garanta que o Android permite tráfego HTTP local via `android:usesCleartextTraffic="true"` e `android:networkSecurityConfig="@xml/network_security_config"` no `AndroidManifest.xml`, com `res/xml/network_security_config.xml` configurado para o IP local.
4. Gere o build, sincronize o Capacitor e compile o APK de debug:
   ```bash
   cd ~/tradutor-libras/frontend
   npm run build
   npx cap sync android
   cd android
   ./gradlew assembleDebug
   ```
5. Instale o APK gerado (`app/build/outputs/apk/debug/app-debug.apk`) no celular conectado à mesma rede Wi-Fi e teste a tradução.

## Roadmap de Commits
1. `chore: init monorepo structure` — Estrutura inicial, `.gitignore` e documentação base.
2. `feat(backend): add dictionary lookup and translation endpoint` — Primeira rota funcional de tradução/soletração.
3. `feat(frontend): add text input and isolated hand stage` — Tela inicial e componente isolado de exibição dos sinais.
4. `feat(mobile): configure capacitor for android and ios` — Empacotamento mobile, suporte a rede local HTTP e validação no aparelho.