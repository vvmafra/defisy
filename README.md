# Defisy

Carteira Stellar não-custodial que integra o sistema de pagamentos brasileiro PIX à stablecoin BRZ, mantendo paridade 1:1 com o real.

## Sobre o Projeto

O Defisy é uma dApp desenvolvida usando o **Scaffold Stellar** framework, que permite pagamentos via PIX com conversão automática para BRZ na rede Stellar.

_To get started with Scaffold Stellar, visit its repo: [github.com/AhaLabs/scaffold-stellar](https://github.com/AhaLabs/scaffold-stellar)._

## Requisitos

Antes de começar, certifique-se de ter instalado:

- [Rust](https://www.rust-lang.org/tools/install)
- [Cargo](https://doc.rust-lang.org/cargo/) (vem com Rust)
- Rust target: instale o target de compilação listado no [guia de setup do Soroban](https://developers.stellar.org/docs/build/smart-contracts/getting-started/setup)
- [Node.js](https://nodejs.org/en/download/package-manager) (v22 ou superior)
- [npm](https://www.npmjs.com/)
- [Stellar CLI](https://github.com/stellar/stellar-core)
- [Scaffold Stellar CLI Plugin](https://github.com/AhaLabs/scaffold-stellar)

## Quick Start

1. Clone o repositório:

```bash
git clone https://github.com/vvmafra/defisy.git
cd defisy
```

2. Configure o ambiente de desenvolvimento:

```bash
# Copie e configure as variáveis de ambiente
cp .env.example .env

# Instale as dependências do frontend
npm install
```

Veja `environments.toml` para mais controle sobre configurações.

3. Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Abra a URL do servidor no navegador.

## Deploy para Testnet/Mainnet

Quando estiver pronto para testnet, você precisa fazer deploy do contrato usando `stellar registry`:

```bash
# Primeiro publique seu contrato no registry
stellar registry publish

# Depois faça deploy de uma instância com parâmetros do construtor
stellar registry deploy \
  --deployed-name defisy-contract \
  --published-name defisy-contract \
  -- \
  --param1 value1

# Acesse a ajuda com --help
stellar registry deploy \
  --deployed-name defisy-contract \
  --published-name defisy-contract \
  -- \
  --help

# Instale o contrato deployado localmente
stellar registry create-alias defisy-contract
```

## Estrutura do Projeto

Este projeto foi inicializado com `stellar scaffold init` e possui a seguinte estrutura:

```
defisy/
├── contracts/                   # Contratos inteligentes Soroban
├── packages/                    # Clientes TypeScript auto-gerados
├── src/                         # Aplicação React frontend
│   ├── components/              # Componentes React
│   ├── contracts/               # Helpers para interação com contratos
│   ├── debug/                   # Debugging contract explorer
│   ├── hooks/                   # Custom React hooks
│   ├── pages/                   # Páginas da aplicação
│   ├── App.tsx                  # Componente principal
│   └── main.tsx                 # Ponto de entrada
├── target/                      # Build artifacts e arquivos WASM
├── environments.toml            # Configurações de ambiente
├── package.json                 # Dependências do frontend
└── .env                         # Variáveis de ambiente locais
```

## Licença

Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
