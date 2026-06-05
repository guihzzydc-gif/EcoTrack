<div align="center">

<img src="https://img.shields.io/badge/EcoTrack_Uni-Coleta_Seletiva_Inteligente-84cc16?style=for-the-badge&logo=leaf&logoColor=white" alt="EcoTrack Uni" />

<br /><br />

> **Reciclar virou um jogo dentro da universidade.**  
> Escaneie lixeiras, descarte certo, ganhe pontos e ajude seu campus a ser mais sustentável.

<br />

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## 🌿 O que é o EcoTrack Uni?

O **EcoTrack Uni** é uma plataforma de coleta seletiva gamificada para ambientes universitários. O objetivo é conectar alunos, funcionários e equipe de limpeza em um único sistema inteligente — tornando o descarte correto de resíduos mais fácil, mais engajante e mensurável.

A ideia central é simples: **cada lixeira do campus tem um QR code**. O aluno escaneia, descarta corretamente e ganha pontos ecológicos. Esses pontos podem ser trocados por recompensas reais — como horas complementares, cupons de cantina e brindes sustentáveis.

---

## ✨ Funcionalidades

### 🏠 Home — Visão Geral
Página de apresentação do sistema com estatísticas do campus em tempo real (alunos ativos, lixeiras mapeadas, taxa de descarte correto, total reciclado). Serve como porta de entrada para todas as funcionalidades do app.

### 📷 Scanner de Lixeiras
Duas modalidades de identificação:

- **QR Code** — O aluno aponta para o código na lixeira e recebe instantaneamente: o tipo de resíduo aceito, o nível atual de lotação e dicas de descarte correto. Reportar uma lixeira cheia rende +5 pontos.
- **IA de identificação** — O aluno tira uma foto do item a ser descartado e a IA sugere a lixeira correta. Evita erros comuns como jogar papel toalha usado no papel reciclável.

### 🗺️ Mapa do Campus
Mapa interativo com todas as lixeiras do campus plotadas em tempo real. Cada marcador tem cor dinâmica indicando o nível de lotação (verde → livre, amarelo → média, vermelho → cheia). O aluno pode filtrar por tipo de resíduo (Reciclável, Orgânico, Rejeito, Vidro) e ver detalhes como estatísticas de descartes do dia e previsão da próxima coleta.

### 🏆 Ranking Ecológico
Sistema de gamificação completo:

- **Pódio visual** com os 3 alunos mais sustentáveis do mês
- **Classificação geral** com curso, pontuação e destaque especial para a posição do usuário logado
- **Loja de recompensas** onde os pontos podem ser trocados por horas complementares (1.000 pts), cupons de cantina (500 pts) e kit ecológico (2.500 pts)

### 🛠️ Painel Administrativo
Área exclusiva para gestão da universidade:

- **KPIs em tempo real** — lixeiras ativas, alertas críticos, alunos ativos e total coletado no dia
- **Gráfico de descartes por hora** — identifica picos de uso para otimizar rotas de coleta
- **Distribuição por tipo de resíduo** — breakdown percentual mensal
- **Tabela de alertas** — lixeiras que precisam de coleta urgente, com botão de despacho direto para a equipe

---

## 🔭 Visão de futuro

O projeto foi concebido como MVP de uma plataforma que pode crescer significativamente:

| Funcionalidade | Status |
|---|---|
| QR Code e mapa interativo | ✅ Implementado (UI) |
| Ranking e gamificação | ✅ Implementado (UI) |
| Painel administrativo | ✅ Implementado (UI) |
| IA de identificação de resíduos | 🔜 Integração com Vision API |
| Backend real (autenticação + banco) | 🔜 Supabase / Firebase |
| Notificações push | 🔜 Alerta quando lixeira preferida está cheia |
| App mobile nativo | 🔜 React Native / Expo |
| Integração com sistemas universitários | 🔜 Registro automático de horas complementares |
| Dashboard de impacto ambiental | 🔜 CO₂ evitado, árvores equivalentes, etc. |

---

## 🏗️ Arquitetura

```
EcoTrack/
├── src/
│   ├── pages/               # Páginas da aplicação (React Router)
│   │   ├── Index.tsx        # Home
│   │   ├── Map.tsx          # Mapa do campus
│   │   ├── Scanner.tsx      # QR Code + IA
│   │   ├── Ranking.tsx      # Ranking ecológico
│   │   ├── Admin.tsx        # Painel administrativo
│   │   ├── Login.tsx        # Autenticação
│   │   ├── Equipe.tsx       # Nossa equipe
│   │   ├── Terms.tsx        # Termos de uso
│   │   ├── Privacy.tsx      # Política de privacidade
│   │   └── NotFound.tsx     # Página 404
│   ├── components/
│   │   ├── Navbar.tsx       # Navegação principal
│   │   ├── Footer.tsx       # Rodapé
│   │   ├── HeroSection.tsx  # Seção hero da Home
│   │   ├── AboutSection.tsx # Seção sobre
│   │   ├── StatsSection.tsx # Estatísticas em tempo real
│   │   ├── FAQSection.tsx   # Perguntas frequentes
│   │   ├── CTASection.tsx   # Call to action
│   │   ├── LogPanel.tsx     # Painel de notificações
│   │   └── ui/              # Componentes shadcn/ui (Radix UI)
│   ├── hooks/               # Custom hooks
│   ├── lib/
│   │   └── utils.ts         # Utilitários (cn, etc.)
│   ├── main.tsx             # Entry point
│   ├── App.tsx              # Configuração de rotas
│   └── index.css            # Design system (Tailwind CSS)
├── index.html               # Shell HTML estático
├── vite.config.ts           # Build config (Vite + React)
├── tailwind.config.ts       # Configuração do Tailwind
└── vercel.json              # SPA rewrites para o Vercel
```

### Stack técnica

| Camada | Tecnologia |
|--------|-----------|
| Framework UI | React 19 |
| Linguagem | TypeScript 5 |
| Bundler | Vite 6 |
| Roteamento | React Router v6 |
| Estilização | Tailwind CSS |
| Componentes | shadcn/ui (Radix UI) |
| Ícones | Lucide React |
| Deploy | Vercel (SPA estática) |

---

## 🚀 Como rodar localmente

### Pré-requisitos
- Node.js 18+
- npm ou bun

### Instalação

```bash
# Clone o repositório
git clone https://github.com/guihzzydc-gif/EcoTrack.git
cd EcoTrack

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O app estará disponível em `http://localhost:5173`.

### Outros comandos

```bash
npm run build     # Build de produção (gera /dist)
npm run preview   # Preview do build localmente
npm run lint      # Lint do código
```

---

## ☁️ Deploy no Vercel

1. Suba o código para o repositório **GitHub**: [guihzzydc-gif/EcoTrack](https://github.com/guihzzydc-gif/EcoTrack)
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. Confirme as configurações (detectadas automaticamente):
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy** ✅

O arquivo `vercel.json` já configura os rewrites necessários para que o roteamento client-side funcione corretamente (evita erros 404 ao atualizar a página).

---

## 📸 Telas

| Home | Mapa | Ranking | Admin |
|------|------|---------|-------|
| Hero com estatísticas do campus | Mapa interativo com marcadores em tempo real | Pódio + leaderboard + loja de recompensas | KPIs, gráficos e tabela de alertas |

---

<div align="center">

---

Desenvolvido com 💚 por **Borba**

*Porque sustentabilidade começa com pequenos gestos — como descartar no lugar certo.*

</div>
