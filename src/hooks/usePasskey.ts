import { useState, useEffect } from "react";
import { PasskeyKit } from "passkey-kit";
import { Server } from "@stellar/stellar-sdk/rpc";
import storage from "../util/storage";
import { rpcUrl, networkPassphrase, stellarNetwork } from "../contracts/util";

// Wallet WASM Hash - deve ser configurado via env
// Este é o hash do contrato WASM da smart wallet, não do factory
const WALLET_WASM_HASH = import.meta.env.PUBLIC_PASSKEY_WALLET_WASM_HASH || 
  "0000000000000000000000000000000000000000000000000000000000000000"; // placeholder - precisa ser deployado

export interface PasskeyState {
  contractId?: string;
  address?: string;
  name?: string;
  isLoading: boolean;
  error?: string;
}

export const usePasskey = () => {
  const [state, setState] = useState<PasskeyState>({
    isLoading: true,
  });

  // Inicializa o PasskeyKit
  const getPasskeyKit = () => {
    const kit = new PasskeyKit({
      rpcUrl,
      networkPassphrase,
      walletWasmHash: WALLET_WASM_HASH,
    });
    
    // Override do Server para permitir HTTP em ambiente local
    if (stellarNetwork === "LOCAL" && kit.rpc) {
      kit.rpc = new Server(rpcUrl, { allowHttp: true });
    }
    
    return kit;
  };

  // Carrega estado do passkey do storage
  useEffect(() => {
    const loadPasskeyState = async () => {
      try {
        const savedContractId = storage.getItem("passkeyContractId");
        const savedAddress = storage.getItem("passkeyAddress");
        const savedName = storage.getItem("passkeyName");

        if (savedContractId && savedAddress) {
          setState({
            contractId: savedContractId,
            address: savedAddress,
            name: savedName || "Passkey Wallet",
            isLoading: false,
          });
        } else {
          setState({ isLoading: false });
        }
      } catch (error) {
        console.error("Error loading passkey state:", error);
        setState({ 
          isLoading: false, 
          error: "Erro ao carregar estado do passkey" 
        });
      }
    };

    void loadPasskeyState();
  }, []);

  // Cria uma nova passkey wallet
  const createPasskey = async (name: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: undefined }));
    
    try {
      const kit = getPasskeyKit();
      
      // Cria a passkey no navegador e deploya o smart wallet
      // createWallet(app: string, user: string)
      const result = await kit.createWallet("DeFisy", name);
      
      if (result.contractId) {
        // Salva no storage
        storage.setItem("passkeyContractId", result.contractId);
        storage.setItem("passkeyAddress", result.contractId); // Contract ID é o address
        storage.setItem("passkeyName", name);
        storage.setItem("walletId", "passkey");
        storage.setItem("walletAddress", result.contractId);

        setState({
          contractId: result.contractId,
          address: result.contractId,
          name,
          isLoading: false,
        });

        return result.contractId;
      } else {
        throw new Error("Failed to create passkey wallet");
      }
    } catch (error) {
      console.error("Error creating passkey:", error);
      const errorMessage = error instanceof Error ? error.message : "Erro ao criar passkey";
      setState((prev) => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage 
      }));
      throw error;
    }
  };

  // Conecta com passkey existente
  const connectPasskey = async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: undefined }));
    
    try {
      const kit = getPasskeyKit();
      
      // Tenta autenticar com passkey existente
      const result = await kit.connectWallet();
      
      if (result.contractId) {
        const walletName = "Passkey Wallet"; // connectWallet não retorna nome
        
        // Salva no storage
        storage.setItem("passkeyContractId", result.contractId);
        storage.setItem("passkeyAddress", result.contractId);
        storage.setItem("passkeyName", walletName);
        storage.setItem("walletId", "passkey");
        storage.setItem("walletAddress", result.contractId);

        setState({
          contractId: result.contractId,
          address: result.contractId,
          name: walletName,
          isLoading: false,
        });

        return result.contractId;
      } else {
        throw new Error("Failed to connect passkey wallet");
      }
    } catch (error) {
      console.error("Error connecting passkey:", error);
      const errorMessage = error instanceof Error ? error.message : "Erro ao conectar passkey";
      setState((prev) => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage 
      }));
      throw error;
    }
  };

  // Desconecta passkey
  const disconnectPasskey = () => {
    storage.removeItem("passkeyContractId");
    storage.removeItem("passkeyAddress");
    storage.removeItem("passkeyName");
    storage.removeItem("walletId");
    storage.removeItem("walletAddress");

    setState({
      contractId: undefined,
      address: undefined,
      name: undefined,
      isLoading: false,
    });
  };

  // Assina transação com passkey
  const signTransaction = async (xdr: string) => {
    if (!state.contractId) {
      throw new Error("No passkey wallet connected");
    }

    try {
      const kit = getPasskeyKit();
      const signedXdr = await kit.sign(xdr);
      return signedXdr;
    } catch (error) {
      console.error("Error signing transaction:", error);
      throw error;
    }
  };

  return {
    ...state,
    createPasskey,
    connectPasskey,
    disconnectPasskey,
    signTransaction,
    isConnected: !!state.contractId,
  };
};

