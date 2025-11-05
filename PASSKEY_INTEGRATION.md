# 🔐 Integração Passkey - DeFisy

## 📌 Visão Geral

O DeFisy agora suporta autenticação via **Passkeys**, oferecendo uma alternativa mais segura e conveniente às wallets tradicionais baseadas em extensões de navegador.

## ✨ O que são Passkeys?

Passkeys são credenciais criptográficas que substituem senhas tradicionais:

- 🔒 **Mais Seguras**: Impossíveis de roubar via phishing
- 🚀 **Mais Rápidas**: Login com biometria ou PIN
- 🌐 **Multiplataforma**: Sincronizam entre dispositivos
- 🎯 **Simples**: Sem memorizar senhas ou gerenciar chaves privadas

## 🏗️ Arquitetura da Integração

### Componentes Criados

1. **`usePasskey` Hook** (`src/hooks/usePasskey.ts`)
   - Gerencia estado do passkey
   - Cria e conecta wallets passkey
   - Assina transações com passkey
   - Persiste estado no localStorage

2. **`PasskeyModal` Component** (`src/components/PasskeyModal.tsx`)
   - Interface educacional para criar/conectar passkey
   - Explica conceitos de passkey para usuários
   - Modo criar: solicita nome da wallet
   - Modo conectar: autentica com passkey existente

3. **`WalletButton` Atualizado** (`src/components/WalletButton.tsx`)
   - Modal de seleção entre Passkey e Wallets tradicionais
   - Destaca Passkey como opção recomendada
   - Gerencia disconnect para ambos os tipos

4. **Storage Schema** (`src/util/storage.ts`)
   - Adicionadas chaves: `passkeyContractId`, `passkeyAddress`, `passkeyName`

### Dependência

- **`passkey-kit`**: SDK TypeScript para criar e gerenciar smart wallets Stellar
  - Repositório: https://github.com/kalepail/passkey-kit
  - Demo: https://passkey-kit-demo.pages.dev/

## 🚀 Como Usar

### 1. Configuração Inicial

Adicione a variável de ambiente no `.env`:

```bash
# Para Testnet (usar factory público)
PUBLIC_PASSKEY_FACTORY_CONTRACT_ID=CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC

# Para Local/Production (deploy seu próprio - veja ENV_PASSKEY_SETUP.md)
PUBLIC_PASSKEY_FACTORY_CONTRACT_ID=seu_contract_id_aqui
```

Veja instruções completas em `ENV_PASSKEY_SETUP.md`.

### 2. Criar Nova Wallet Passkey

```typescript
import { usePasskey } from "../hooks/usePasskey";

const { createPasskey, isLoading } = usePasskey();

// Criar wallet
const contractId = await createPasskey("Minha Carteira DeFi");
console.log("Wallet criada:", contractId);
```

### 3. Conectar Wallet Existente

```typescript
const { connectPasskey } = usePasskey();

// Conectar com passkey existente
const contractId = await connectPasskey();
console.log("Conectado:", contractId);
```

### 4. Assinar Transações

```typescript
const { signTransaction, isConnected } = usePasskey();

if (isConnected) {
  const signedXdr = await signTransaction(transactionXdr);
}
```

## 🎨 Fluxo do Usuário

1. **Tela Inicial**: Usuário clica em "Connect" no header
2. **Modal de Seleção**: Escolhe entre:
   - 🔐 **Passkey (Recomendado)**: Destacado visualmente
   - 💼 **Freighter ou Outras Wallets**: Opção tradicional
3. **Se Passkey**:
   - **Primeira vez**: Cria nova wallet com nome personalizado
   - **Retornando**: Autentica com passkey existente
4. **Navegador**: Solicita biometria, PIN ou chave de segurança
5. **Conectado**: Usuário redirecionado para dashboard

## 🔧 Arquitetura Técnica

### PasskeyKit Integration

```typescript
const kit = new PasskeyKit({
  rpcUrl,                    // URL do RPC Stellar
  networkPassphrase,         // Network passphrase
  factoryContractId,         // Contract factory ID
});

// Criar wallet
const result = await kit.createWallet(name);
// result.contractId -> endereço da smart wallet

// Conectar
const result = await kit.connectWallet();

// Assinar
const signedXdr = await kit.sign(xdr);
```

### Smart Wallet Architecture

- Cada passkey cria um **smart contract wallet** na Stellar
- O contract ID é o endereço da wallet
- Transações são assinadas via WebAuthn (biometria/PIN)
- Passkeys são armazenadas localmente no dispositivo

## 📦 Estrutura de Arquivos

```
src/
├── hooks/
│   └── usePasskey.ts              # Hook principal
├── components/
│   ├── PasskeyModal.tsx           # Modal educacional
│   └── WalletButton.tsx           # Botão de conexão atualizado
├── util/
│   ├── wallet.ts                  # Suporte passkey em disconnect
│   └── storage.ts                 # Schema atualizado
└── contracts/
    └── util.ts                    # Configurações de rede
```

## 🌐 Compatibilidade

### Navegadores Suportados

- ✅ Chrome 108+
- ✅ Safari 16+
- ✅ Firefox 119+
- ✅ Edge 108+

### Requisitos

- ✅ HTTPS (ou localhost para dev)
- ✅ Dispositivo com suporte a WebAuthn
- ✅ Biometria, PIN ou chave de segurança configurada

## 🎓 Aspectos Educacionais

A implementação foi feita com foco educacional:

### PasskeyModal
- Explica o que são passkeys
- Destaca benefícios de segurança
- Guia passo a passo
- Dicas durante o processo

### WalletButton
- Compara opções de conexão
- Recomenda passkey visualmente
- Explica diferenças entre métodos

## 🔐 Segurança

### Vantagens

- **Sem Phishing**: Credenciais vinculadas ao domínio
- **Sem Vazamento**: Chaves não são transmitidas
- **Biometria Local**: Autenticação no dispositivo
- **Resistente a Ataques**: Baseado em FIDO2/WebAuthn

### Limitações Conhecidas

⚠️ **IMPORTANTE**: Código não auditado - apenas para demonstração/hackathon

- Factory contract precisa ser auditado antes de produção
- Testar backup/recuperação de passkeys
- Implementar multi-device sync
- Considerar recovery keys

## 🧪 Testes

### Teste Local

1. Inicie o ambiente de desenvolvimento:
```bash
npm start
```

2. Acesse http://localhost:5173

3. Clique em "Connect" → "Passkey (Recomendado)"

4. Crie uma nova wallet ou conecte existente

### Teste Testnet

1. Configure `.env` com factory testnet:
```bash
PUBLIC_STELLAR_NETWORK=TESTNET
PUBLIC_PASSKEY_FACTORY_CONTRACT_ID=CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC
```

2. Teste criação e conexão

## 📚 Referências

- [Passkey Kit GitHub](https://github.com/kalepail/passkey-kit)
- [Passkey Kit Demo](https://passkey-kit-demo.pages.dev/)
- [WebAuthn Guide](https://webauthn.guide/)
- [FIDO Alliance](https://fidoalliance.org/)
- [Stellar Soroban Docs](https://soroban.stellar.org/)

## 🚧 Próximos Passos

- [ ] Implementar recovery mechanisms
- [ ] Multi-device passkey sync
- [ ] Gasless transactions (sponsored)
- [ ] Social recovery
- [ ] Session keys para UX melhorada
- [ ] Auditoria de segurança

## 💡 Contribuindo

Veja `CONTEXT.md` e `.cursorrules` para diretrizes do projeto.

---

**Desenvolvido para**: Scaffold Stellar Hackathon 2025  
**Tecnologia**: Passkey Kit + Soroban Smart Contracts  
**Objetivo**: Democratizar acesso ao DeFi com segurança e educação

