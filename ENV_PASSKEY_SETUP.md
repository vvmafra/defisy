# 🔐 Configuração Passkey - DeFisy

## 📋 Variáveis de Ambiente Necessárias

Para usar a funcionalidade de Passkey, você precisa adicionar a seguinte variável ao seu arquivo `.env`:

```bash
# Passkey Factory Contract ID
# Este é o contract ID da factory que cria smart wallets com passkeys
PUBLIC_PASSKEY_FACTORY_CONTRACT_ID=
```

## 🚀 Como Obter o Factory Contract ID

### Opção 1: Usar Factory Pública (Testnet)

Se você estiver usando **Testnet**, pode usar o factory contract público do Passkey Kit:

```bash
PUBLIC_PASSKEY_FACTORY_CONTRACT_ID=CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC
```

### Opção 2: Deployar Seu Próprio Factory (Local/Production)

Para development local ou production, você precisará deployar seu próprio factory contract:

1. **Clone o repositório Passkey Kit:**
```bash
git clone https://github.com/kalepail/passkey-kit.git
cd passkey-kit
```

2. **Instale as dependências:**
```bash
pnpm install
```

3. **Configure as variáveis de ambiente no passkey-kit:**
```bash
cp .env.example .env
# Edite o .env com suas configurações
```

4. **Deploy o factory contract:**
```bash
cd contracts
make build
make deploy
```

5. **Copie o Contract ID gerado** e adicione ao `.env` do DeFisy:
```bash
PUBLIC_PASSKEY_FACTORY_CONTRACT_ID=CXXX...XXX
```

## 🔧 Configurações Opcionais (Avançado)

Para funcionalidades avançadas do Passkey Kit, você pode adicionar:

### Launchtube (Submissão de Transações)

```bash
PUBLIC_LAUNCHTUBE_URL=https://launchtu.be
PRIVATE_LAUNCHTUBE_JWT=your_jwt_here
```

Obtenha seu JWT em: https://launchtu.be

### Mercury (Indexação de Eventos)

```bash
PUBLIC_MERCURY_URL=https://api.mercurydata.app
PRIVATE_MERCURY_JWT=your_jwt_here
```

Obtenha seu JWT em: https://test.mercurydata.app

## 📚 Referências

- [Passkey Kit GitHub](https://github.com/kalepail/passkey-kit)
- [Passkey Kit Demo](https://passkey-kit-demo.pages.dev/)
- [Documentação Stellar](https://developers.stellar.org/)

## ⚠️ Importante

- **Local Development**: Se você está usando network local, precisará deployar seu próprio factory
- **Testnet**: Pode usar o factory público fornecido acima
- **Production**: SEMPRE deploye seu próprio factory contract e audite o código

## 🧪 Testando

Após configurar, teste a funcionalidade:

1. Inicie o servidor de desenvolvimento:
```bash
npm start
```

2. Clique em "Connect" no header
3. Escolha "Passkey (Recomendado)"
4. Tente criar uma nova wallet ou conectar uma existente

## 🐛 Troubleshooting

### "Factory contract not found"
- Verifique se o `PUBLIC_PASSKEY_FACTORY_CONTRACT_ID` está configurado
- Confirme que está usando a network correta (LOCAL/TESTNET/PUBLIC)

### "Failed to create passkey"
- Verifique se seu navegador suporta WebAuthn/Passkeys
- Tente em um navegador moderno (Chrome 108+, Safari 16+, Firefox 119+)
- Certifique-se de estar usando HTTPS (ou localhost para desenvolvimento)

### "Network mismatch"
- Confirme que a network configurada no `.env` coincide com a network do factory contract

