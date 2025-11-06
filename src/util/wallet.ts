import storage from "./storage";
import {
  ISupportedWallet,
  StellarWalletsKit,
  WalletNetwork,
  sep43Modules,
} from "@creit.tech/stellar-wallets-kit";
import { Horizon } from "@stellar/stellar-sdk";
import { networkPassphrase, stellarNetwork } from "../contracts/util";

const kit: StellarWalletsKit = new StellarWalletsKit({
  network: networkPassphrase as WalletNetwork,
  modules: sep43Modules(),
});

export const connectWallet = async () => {
  await kit.openModal({
    modalTitle: "Connect to your wallet",
    onWalletSelected: (option: ISupportedWallet) => {
      const selectedId = option.id;
      kit.setWallet(selectedId);

      // Now open selected wallet's login flow by calling `getAddress` --
      // Yes, it's strange that a getter has a side effect of opening a modal
      void kit.getAddress().then((address) => {
        // Once `getAddress` returns successfully, we know they actually
        // connected the selected wallet, and we set our localStorage
        if (address.address) {
          storage.setItem("walletId", selectedId);
          storage.setItem("walletAddress", address.address);
        } else {
          storage.setItem("walletId", "");
          storage.setItem("walletAddress", "");
        }
      });
      if (selectedId == "freighter" || selectedId == "hot-wallet") {
        void kit.getNetwork().then((network) => {
          if (network.network && network.networkPassphrase) {
            storage.setItem("walletNetwork", network.network);
            storage.setItem("networkPassphrase", network.networkPassphrase);
          } else {
            storage.setItem("walletNetwork", "");
            storage.setItem("networkPassphrase", "");
          }
        });
      }
    },
  });
};

export const disconnectWallet = async () => {
  const walletId = storage.getItem("walletId");
  
  // Se for passkey, apenas limpa o storage (não precisa chamar kit.disconnect)
  if (walletId === "passkey") {
    storage.removeItem("walletId");
    storage.removeItem("walletAddress");
    storage.removeItem("passkeyContractId");
    storage.removeItem("passkeyAddress");
    storage.removeItem("passkeyName");
  } else {
    await kit.disconnect();
    storage.removeItem("walletId");
  }
};

function getHorizonHost(mode: string) {
  switch (mode) {
    case "LOCAL":
      return "http://localhost:8000";
    case "FUTURENET":
      return "https://horizon-futurenet.stellar.org";
    case "TESTNET":
      return "https://horizon-testnet.stellar.org";
    case "PUBLIC":
      return "https://horizon.stellar.org";
    default:
      throw new Error(`Unknown Stellar network: ${mode}`);
  }
}

export const fetchBalance = async (address: string) => {
  // Smart wallets (contract IDs) começa com 'C' e não podem ser consultadas via Horizon API
  // Para passkey wallets, retornamos saldo vazio por enquanto
  // TODO: Implementar busca de saldo via Soroban RPC para smart wallets
  const walletId = storage.getItem("walletId");
  const isPasskeyWallet = walletId === "passkey";
  const isContractId = address && address.startsWith("C");
  
  if (isPasskeyWallet || isContractId) {
    // Smart wallets não têm saldo tradicional via Horizon
    // Retornamos saldo vazio - o saldo real está dentro do smart contract
    return [];
  }

  const horizon = new Horizon.Server(getHorizonHost(stellarNetwork), {
    allowHttp: stellarNetwork === "LOCAL",
  });

  try {
    const { balances } = await horizon.accounts().accountId(address).call();
    return balances;
  } catch (error) {
    // Se a conta não existir ou não tiver saldo, retorna array vazio
    if (error instanceof Error && error.message.match(/not found/i)) {
      return [];
    }
    throw error;
  }
};

export type Balance = Awaited<ReturnType<typeof fetchBalance>>[number];

export const wallet = kit;
