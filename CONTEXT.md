# 🌟 DeFisy - Contexto do Projeto

## 📌 Visão Geral

**DeFisy** é uma carteira DeFi educacional construída para o Hackathon Scaffold Stellar, focada em democratizar o acesso ao mundo DeFi da Stellar Network de maneira simples e segura.

## 🎯 Objetivo Principal

Criar uma plataforma que conecte usuários (especialmente iniciantes) ao ecossistema DeFi da Stellar através de:
- Interface intuitiva e educacional
- Integração com protocolos DeFi populares (Blend, Soroswap, etc.)
- Onboarding simplificado via email
- Funcionalidades de Pix In/Pix Out (quando possível)

## 🏆 Requisitos do Hackathon

Este projeto foi desenvolvido para demonstrar a velocidade e eficiência do framework Scaffold Stellar, atendendo aos três componentes obrigatórios:

### 1. ✅ Smart Contract Deployado
- Contratos escritos em Rust
- Compilados para WebAssembly (WASM)
- Deployados via Scaffold Stellar CLI

### 2. ✅ Frontend Funcional
- Built com TypeScript + React
- Vite como build tool
- Interface moderna e responsiva

### 3. ✅ Stellar Wallet Kit Integration
- Integração com Freighter e outras wallets
- Gestão de conexões e autenticação
- Suporte a múltiplas wallets
- **🔐 Passkey Integration** - Autenticação via biometria/PIN (veja `PASSKEY_INTEGRATION.md`)

## 🏗️ Arquitetura do Projeto

```
defisy/
├── contracts/              # Smart contracts Rust/Soroban
│   ├── fungible-allowlist/ # Exemplo de allowlist
│   ├── guess-the-number/   # Exemplo de jogo
│   └── nft-enumerable/     # Exemplo de NFT
│
├── src/
│   ├── components/         # Componentes React
│   ├── contracts/          # Bindings TypeScript gerados
│   ├── hooks/              # Custom React hooks
│   ├── pages/              # Páginas da aplicação
│   ├── providers/          # Context providers
│   └── util/               # Utilitários
│
├── packages/               # Clients e types gerados (NPM workspace)
├── environments.toml       # Configuração de ambientes
└── .env                    # Variáveis de ambiente
```

## 🔄 Fluxo de Desenvolvimento

### Como o Scaffold Stellar Funciona

1. **`npm start`** executa `stellar scaffold watch --build-clients`
2. **`.env`** define o ambiente atual (`STELLAR_SCAFFOLD_ENV=development`)
3. **`environments.toml`** configura:
   - Networks para cada ambiente
   - Contratos a serem deployados
   - Scripts de inicialização
4. **Scaffold Stellar automaticamente**:
   - Inicia network local (Docker)
   - Cria contas
   - Builda contratos
   - Deploya contratos
   - Gera clients TypeScript

### Ciclo de Hot Reload

Quando você edita um contrato:
1. ♻️ Contratos são recompilados
2. 🚀 Redeployados automaticamente
3. 🔧 Clients regenerados
4. 🔥 Vite hot-reload no frontend

## 🛠️ Stack Tecnológica

### Backend (Smart Contracts)
- **Rust** - Linguagem de programação
- **Soroban SDK** - Framework para contratos Stellar
- **Cargo** - Gerenciador de pacotes Rust

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool e dev server
- **React Router DOM** - Roteamento
- **TanStack Query** - Estado e cache
- **Stellar Design System** - Componentes UI

### Stellar Stack
- **Stellar SDK** - Interação com blockchain
- **Stellar Wallet Kit** - Integração de wallets
- **Freighter** - Wallet principal
- **Passkey Kit** - Smart wallets com passkeys (WebAuthn)
- **Scaffold Stellar CLI** - Framework de desenvolvimento

### DevOps
- **Docker** - Network local Stellar
- **Concurrently** - Rodar múltiplos processos
- **ESLint + Prettier** - Linting e formatação
- **Husky + lint-staged** - Git hooks

## 🎓 Funcionalidades Educacionais (Planejadas)

### Para Iniciantes
- [ ] Tutorial interativo de DeFi
- [ ] Explicações contextuais de conceitos
- [ ] Simulador de transações (testnet)
- [ ] Dashboard de aprendizado

### Integrações DeFi
- [ ] **Soroswap** - DEX para swaps
- [ ] **Blend** - Lending/Borrowing
- [ ] **Aquarius** - AMM e liquidez
- [ ] Outros protocolos populares

### Recursos de Segurança
- [ ] Simulação de transações antes de assinar
- [ ] Alertas de segurança educacionais
- [ ] Limites de valor para iniciantes
- [ ] Explicação de riscos

## 🇧🇷 Funcionalidades Locais

### Pix Integration (Objetivo)
- [ ] **Pix In** - Comprar crypto com Pix
- [ ] **Pix Out** - Vender crypto para Pix
- [ ] Integração com provedores locais
- [ ] Compliance regulatório

## 📚 Recursos e Links

### Documentação Oficial
- [Scaffold Stellar Docs](https://scaffoldstellar.org/docs/tutorial)
- [Scaffold Stellar CLI](https://scaffoldstellar.org/docs/cli)
- [Environments Config](https://scaffoldstellar.org/docs/environments)
- [Registry Guide](https://scaffoldstellar.org/docs/registry)
- [GitHub Repo](https://github.com/theahaco/scaffold-stellar)

### Stellar Ecosystem
- [Stellar Docs](https://developers.stellar.org/)
- [Soroban Docs](https://soroban.stellar.org/)
- [Stellar Quest](https://quest.stellar.org/)
- [Soroswap](https://soroswap.finance/)
- [Blend Protocol](https://blend.capital/)

## 🚀 Quick Start

```bash
# Instalar dependências
npm install

# Iniciar ambiente de desenvolvimento
npm start

# Build para produção
npm run build

# Instalar contratos
npm run install:contracts
```

## 🐛 Troubleshooting Comum

### Erro: "Failed to resolve import contracts/..."
**Causa**: Contratos ainda estão sendo compilados
**Solução**: Aguarde a compilação do Cargo terminar. Os bindings TypeScript serão gerados automaticamente.

### Docker não está rodando
**Causa**: Docker Desktop não está ativo
**Solução**: Abra o Docker Desktop e aguarde iniciar

### Network local com problemas
```bash
stellar container stop
stellar container rm
npm start  # Vai recriar tudo
```

## 🎨 Design e UX

### Princípios
- **Simplicidade primeiro** - Interface limpa e intuitiva
- **Educação contextual** - Aprender fazendo
- **Segurança visível** - Usuário sempre informado
- **Acessibilidade** - Para todos os níveis

### Stellar Design System
Utilizamos o [Stellar Design System](https://www.figma.com/community/file/1213309307070471242) para manter consistência visual com o ecossistema Stellar.

## 📝 Roadmap

### Fase 1 - MVP (Hackathon) ✅
- [x] Setup Scaffold Stellar
- [x] Wallet Kit Integration
- [ ] Contrato básico deployado
- [ ] Interface de conexão de wallet

### Fase 2 - Core Features
- [ ] Dashboard principal
- [ ] Integração Soroswap
- [ ] Tutorial interativo
- [ ] Testnet deployment

### Fase 3 - Advanced
- [ ] Integração Blend
- [ ] Pix In/Out
- [ ] Mainnet deployment
- [ ] Sistema de reputação

## 👥 Time

Desenvolvido durante o Scaffold Stellar Hackathon 2025.

## 📄 Licença

[Adicionar licença]

---

**Última atualização**: Novembro 2025
**Status**: Em desenvolvimento ativo 🚧

