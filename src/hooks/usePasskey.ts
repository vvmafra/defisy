import { useState, useEffect } from "react";
import { PasskeyKit } from "passkey-kit";
import { Server } from "@stellar/stellar-sdk/rpc";
import { xdr, StrKey, Address } from "@stellar/stellar-sdk";
import { hash } from "@stellar/stellar-sdk/minimal";
import base64url from "base64url";
import storage from "../util/storage";
import { rpcUrl, networkPassphrase, stellarNetwork } from "../contracts/util";

// Helper para calcular contractId derivado (mesma lógica do passkey-kit)
const calculateContractId = (
  walletPublicKey: string,
  keyId: string | Buffer,
  networkPassphrase: string
): string => {
  // Converte keyId string base64url para Buffer
  const keyIdBuffer = typeof keyId === "string" 
    ? base64url.toBuffer(keyId)
    : keyId;
  
  const contractId = StrKey.encodeContract(
    hash(
      xdr.HashIdPreimage.envelopeTypeContractId(
        new xdr.HashIdPreimageContractId({
          networkId: hash(Buffer.from(networkPassphrase)),
          contractIdPreimage: xdr.ContractIdPreimage.contractIdPreimageFromAddress(
            new xdr.ContractIdPreimageFromAddress({
              address: Address.fromString(walletPublicKey).toScAddress(),
              salt: hash(keyIdBuffer),
            })
          ),
        })
      ).toXDR()
    )
  );
  
  return contractId;
};

// Helper para criar PasskeyKit com suporte a HTTP local
// Workaround: como o PasskeyBase cria o Server sem allowHttp no construtor,
// e o erro acontece no construtor, precisamos criar o Server manualmente
// e fazer override imediatamente após a criação do PasskeyKit.
// NOTA: Esta função assume que o código do passkey-kit local foi modificado
// para aceitar allowHttp. Se estiver usando o npm package, o erro ainda vai acontecer.
const createPasskeyKitWithHttp = (rpcUrl: string, networkPassphrase: string, walletWasmHash: string): PasskeyKit => {
  const isLocalHttp = rpcUrl.startsWith('http://');
  
  // Cria o Server com allowHttp primeiro (para usar depois)
  const serverWithHttp = new Server(rpcUrl, { allowHttp: true });
  
  // Cria o PasskeyKit - vai tentar criar Server sem allowHttp
  const kit = new PasskeyKit({
    rpcUrl,
    networkPassphrase,
    walletWasmHash,
  });
  
  // Override imediato do Server para permitir HTTP
  // Isso precisa ser feito ANTES de qualquer uso do kit
  if (isLocalHttp && kit.rpc) {
    kit.rpc = serverWithHttp;
  }
  
  return kit;
};

// Wallet WASM Hash - deve ser configurado via env
// Este é o hash do contrato WASM da smart wallet (build do passkey-kit)
// Hash da testnet: f2f0d5e7f1abbe527b03ea5646b82ec23ce40031b8179010b349deeda9e0c662
// Hash local (fallback): db0c6efde42c066a481fc21248059945c34e35fae2474c5a9167a4258c8dc9d6
const WALLET_WASM_HASH = import.meta.env.PUBLIC_PASSKEY_WALLET_WASM_HASH || 
  (stellarNetwork === "TESTNET" 
    ? "f2f0d5e7f1abbe527b03ea5646b82ec23ce40031b8179010b349deeda9e0c662" // Testnet
    : "db0c6efde42c066a481fc21248059945c34e35fae2474c5a9167a4258c8dc9d6"); // Local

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
    // Usa a função helper que cria o Server com allowHttp antes
    return createPasskeyKitWithHttp(rpcUrl, networkPassphrase, WALLET_WASM_HASH);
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
      
      // Adiciona timeout manual para evitar esperas indefinidas
      let timeoutId: NodeJS.Timeout | null = null;
      const timeoutPromise = new Promise<never>((_, reject) => {
        timeoutId = setTimeout(() => {
          reject(new Error("TIMEOUT"));
        }, 60000); // 60 segundos para criação (pode demorar mais)
      });

      // Cria a passkey no navegador e deploya o smart wallet
      // createWallet(app: string, user: string)
      let result: { contractId: string } | undefined;
      try {
        result = await Promise.race([
          kit.createWallet("DeFisy", name),
          timeoutPromise,
        ]);
      } finally {
        // Limpa o timeout se ainda estiver rodando
        if (timeoutId) clearTimeout(timeoutId);
      }
      
      if (result?.contractId) {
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
      let errorMessage = "Erro ao criar passkey";
      
      if (error instanceof Error) {
        // Trata timeout
        if (error.message === "TIMEOUT" || error.message.includes("timeout") || error.message.includes("TIMEOUT")) {
          errorMessage = "A operação demorou muito tempo. Por favor, tente novamente.";
        }
        // Trata erros de rede
        else if (error.message.includes("fetch") || error.message.includes("network") || error.message.includes("ECONNREFUSED")) {
          errorMessage = "Erro de conexão. Verifique sua internet e tente novamente.";
        }
        // Trata cancelamento pelo usuário
        else if (error.message.includes("NotAllowedError") || error.message.includes("cancel")) {
          errorMessage = "Operação cancelada. Tente novamente quando estiver pronto.";
        }
        // Outros erros - não mostra mensagem técnica ao usuário
        else {
          errorMessage = "Não foi possível criar a passkey. Verifique se o navegador suporta passkeys e tente novamente.";
        }
      }
      
      setState((prev) => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage 
      }));
      throw new Error(errorMessage);
    }
  };

  // Conecta com passkey existente
  const connectPasskey = async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: undefined }));
    
    try {
      const kit = getPasskeyKit();
      
      // Tenta recuperar o contractId salvo do storage como fallback
      const savedContractId = storage.getItem("passkeyContractId");
      console.log("🔍 Attempting to connect passkey:", {
        hasSavedContractId: !!savedContractId,
        savedContractId,
        network: stellarNetwork,
        rpcUrl,
      });
      
      // Adiciona timeout manual para evitar esperas indefinidas
      let timeoutId: NodeJS.Timeout | null = null;
      const timeoutPromise = new Promise<never>((_, reject) => {
        timeoutId = setTimeout(() => {
          reject(new Error("TIMEOUT"));
        }, 30000); // 30 segundos
      });

      // Tenta autenticar com passkey existente com timeout
      let result: { contractId: string } | undefined;
      try {
        console.log("🔐 Starting WebAuthn authentication...");
        const walletPublicKey = (kit as any).walletPublicKey;
        const networkPassphrase = (kit as any).networkPassphrase;
        const rpcUrl_str = (kit as any).rpc?.serverURL?.href;
        
        console.log("📋 PasskeyKit state:", {
          walletPublicKey,
          networkPassphrase,
          rpcUrl: rpcUrl_str,
        });
        
        result = await Promise.race([
          kit.connectWallet(),
          timeoutPromise,
        ]);
        console.log("✅ connectWallet succeeded:", result);
        
        // Se sucesso, mostra o link do explorer
        if (result?.contractId) {
          const explorerUrl = `https://stellar.expert/explorer/testnet/contract/${result.contractId}`;
          console.log(`🔗 Verificar contrato no explorer: ${explorerUrl}`);
          console.log(`📋 Contract ID: ${result.contractId}`);
        }
      } catch (connectError) {
        console.error("❌ connectWallet failed:", connectError);
        console.error("📊 Detailed error info:", {
          errorType: connectError instanceof Error ? connectError.constructor.name : typeof connectError,
          errorMessage: connectError instanceof Error ? connectError.message : String(connectError),
          errorStack: connectError instanceof Error ? connectError.stack : undefined,
        });
        
        // Tenta capturar o keyId e calcular o contractId derivado
        const keyId = (kit as any).keyId;
        const walletPublicKey = (kit as any).walletPublicKey;
        const kitNetworkPassphrase = (kit as any).networkPassphrase;
        
        if (keyId && walletPublicKey && kitNetworkPassphrase) {
          console.log("🔍 Tentando calcular contractId derivado...");
          console.log("📋 Informações disponíveis:", {
            keyId,
            walletPublicKey,
            networkPassphrase: kitNetworkPassphrase,
          });
          
          try {
            const derivedContractId = calculateContractId(
              walletPublicKey,
              keyId,
              kitNetworkPassphrase
            );
            
            console.log(`✅ ContractId derivado: ${derivedContractId}`);
            const explorerUrl = `https://stellar.expert/explorer/testnet/contract/${derivedContractId}`;
            console.log(`🔗 Verificar contrato no explorer: ${explorerUrl}`);
            console.log(`📋 Copie o ContractId acima e cole no explorer para verificar se o contrato existe na testnet.`);
            
            // Adiciona o contractId calculado na mensagem de erro detalhada
            console.log("📊 ContractId que foi tentado:", derivedContractId);
          } catch (calcError) {
            console.error("❌ Erro ao calcular contractId:", calcError);
            console.log("💡 Para verificar contratos na testnet:");
            console.log("   https://stellar.expert/explorer/testnet");
            console.log("   https://stellar.expert/explorer/testnet/contract/{contractId}");
            console.log("   Ou use o Contract Explorer: https://developers.stellar.org/docs/tools/lab/smart-contracts/contract-explorer");
          }
        } else {
          console.log("⚠️ Não foi possível calcular contractId - informações faltando:", {
            hasKeyId: !!keyId,
            hasWalletPublicKey: !!walletPublicKey,
            hasNetworkPassphrase: !!kitNetworkPassphrase,
          });
          console.log("💡 Para verificar contratos na testnet:");
          console.log("   https://stellar.expert/explorer/testnet");
          console.log("   https://stellar.expert/explorer/testnet/contract/{contractId}");
        }
        // Se o erro for NotAllowedError (cancelamento ou timeout do WebAuthn),
        // não tenta fallback, apenas propaga o erro
        if (connectError instanceof Error && (
          connectError.message.includes("NotAllowedError") ||
          connectError.message.includes("The operation either timed out or was not allowed") ||
          connectError.name === "NotAllowedError"
        )) {
          throw connectError;
        }
        
        // Se o connectWallet falhou mas temos um contractId salvo,
        // pode ser que o contrato exista mas não foi encontrado pela derivação
        // Nesse caso, vamos tentar usar o contractId salvo diretamente
        if (savedContractId && connectError instanceof Error && 
            connectError.message.includes("Failed to connect wallet")) {
          console.warn("⚠️ ContractId not found via derivation, trying saved contractId:", savedContractId);
          console.warn("📡 Network info:", {
            network: stellarNetwork,
            rpcUrl,
            networkPassphrase,
          });
          
          // Verifica se o contrato ainda existe na blockchain
          try {
            console.log("🔍 Verifying if saved contractId exists on blockchain...");
            const contractData = await kit.rpc.getContractData(
              savedContractId,
              xdr.ScVal.scvLedgerKeyContractInstance()
            );
            
            // Se encontrou o contrato, usa o contractId salvo
            if (contractData) {
              console.log("✅ Saved contractId found on blockchain! Using it.");
              result = { contractId: savedContractId };
            } else {
              console.error("❌ ContractId found but no data returned");
              throw new Error("A passkey salva não existe mais na rede. Por favor, crie uma nova passkey.");
            }
          } catch (verifyError) {
            // Se o contrato não existe mais, precisa criar uma nova passkey
            console.error("❌ Saved contractId does not exist on blockchain:", verifyError);
            console.error("💡 This usually means:");
            console.error("   - The contract was created on a different network (testnet vs mainnet)");
            console.error("   - The contract was removed or never deployed");
            console.error("   - The saved contractId is invalid");
            throw new Error("A passkey salva não existe mais na rede. Por favor, crie uma nova passkey.");
          }
        } else {
          console.error("❌ No saved contractId to use as fallback");
          throw connectError;
        }
      } finally {
        // Limpa o timeout se ainda estiver rodando
        if (timeoutId) clearTimeout(timeoutId);
      }
      
      if (result?.contractId) {
        const walletName = storage.getItem("passkeyName") || "Passkey Wallet";
        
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
      let errorMessage = "Erro ao conectar passkey";
      
      if (error instanceof Error) {
        // Trata cancelamento ou timeout do WebAuthn
        if (error.message.includes("NotAllowedError") || 
            error.message.includes("The operation either timed out or was not allowed") ||
            error.name === "NotAllowedError") {
          errorMessage = "Operação cancelada ou expirada. Por favor, tente novamente e complete a autenticação com sua passkey.";
        }
        // Trata timeout
        else if (error.message === "TIMEOUT" || error.message.includes("timeout") || error.message.includes("TIMEOUT")) {
          errorMessage = "A operação demorou muito tempo. Por favor, tente novamente.";
        }
        // Trata erro de passkey não encontrada
        else if (error.message.includes("Failed to connect wallet") || 
                 error.message.includes("não existe mais na rede")) {
          if (error.message.includes("não existe mais na rede")) {
            errorMessage = error.message;
          } else {
            // Mensagem mais detalhada explicando o problema
            errorMessage = `✅ A passkey foi autenticada com sucesso (WebAuthn funcionou), mas o contrato não foi encontrado na rede ${stellarNetwork}.

📋 Possíveis causas:
• A passkey foi criada em uma rede diferente (testnet vs mainnet)
• O contrato não foi deployado corretamente quando a passkey foi criada
• O contrato foi removido da blockchain

💡 Solução: Crie uma nova passkey para garantir que o contrato seja deployado corretamente na rede atual (${stellarNetwork}).`;
          }
        }
        // Trata erros de rede
        else if (error.message.includes("fetch") || error.message.includes("network") || error.message.includes("ECONNREFUSED")) {
          errorMessage = "Erro de conexão. Verifique sua internet e tente novamente.";
        }
        // Outros erros - não mostra mensagem técnica ao usuário
        else {
          errorMessage = "Não foi possível conectar a passkey. Verifique se a passkey existe e está na mesma rede (testnet/mainnet) e tente novamente.";
        }
      }
      
      setState((prev) => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage 
      }));
      throw new Error(errorMessage);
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

