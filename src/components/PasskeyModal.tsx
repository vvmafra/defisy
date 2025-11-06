import React, { useState } from "react";
import { Button, Icon, Text, Input, Modal } from "@stellar/design-system";
import { usePasskey } from "../hooks/usePasskey";

interface PasskeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const PasskeyModal: React.FC<PasskeyModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [mode, setMode] = useState<"choose" | "create" | "connect">("choose");
  const [walletName, setWalletName] = useState("");
  const { createPasskey, connectPasskey, isLoading, error } = usePasskey();

  const handleCreate = async () => {
    if (!walletName.trim()) {
      return;
    }

    try {
      await createPasskey(walletName.trim());
      onSuccess?.();
      onClose();
    } catch (error) {
      // O erro já foi tratado e setado no estado pelo usePasskey
      // Não precisa fazer mais nada aqui, apenas logar para debug
      console.error("Failed to create passkey:", error);
    }
  };

  const handleConnect = async () => {
    try {
      await connectPasskey();
      onSuccess?.();
      onClose();
    } catch (error) {
      // O erro já foi tratado e setado no estado pelo usePasskey
      // Não precisa fazer mais nada aqui, apenas logar para debug
      console.error("Failed to connect passkey:", error);
      // Se o erro for que não há passkey criada, muda para modo de criação
      if (error instanceof Error && error.message.includes("Nenhuma passkey encontrada")) {
        setMode("create");
      }
      // Se for timeout, não muda o modo - deixa o usuário tentar novamente
    }
  };

  const handleClose = () => {
    setMode("choose");
    setWalletName("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <Modal
      visible={isOpen}
      onClose={handleClose}
      parentId="root"
    >

      <Modal.Body>
        
        <div style={{ 
          background: "#1a1a2e",
          backgroundColor: "#1a1a2e",
          padding: "16px",
          borderRadius: "8px",
          minHeight: "200px"
        }}>
        {mode === "choose" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <Text as="h2" size="lg" style={{ color: "lightgray" }}>
              Passkey Wallet
            </Text>
            <Text as="p" size="md" style={{ color: "lightgray" }}>
              🔐 Use passkeys para acessar sua carteira de forma segura, sem precisar
              memorizar senhas ou gerenciar chaves privadas.
            </Text>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "20px",
                background: "rgba(91, 76, 245, 0.1)",
                backgroundColor: "#1a1a2e",
                borderRadius: "12px",
                border: "1px solid rgba(91, 76, 245, 0.3)",
              }}
            >
              <div style={{ display: "flex", gap: "12px" }}>
                <Icon.InfoCircle size="md" style={{ color: "#FFB800", flexShrink: 0 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <Text as="h3" size="sm" style={{ fontWeight: 600, color: "lightgray" }}>
                    O que são Passkeys?
                  </Text>
                  <Text as="p" size="xs" style={{ color: "lightgray" }}>
                    Passkeys são credenciais criptográficas armazenadas no seu
                    dispositivo (celular, computador) ou gerenciador de senhas. Elas
                    são mais seguras que senhas tradicionais e não podem ser roubadas
                    em ataques de phishing.
                  </Text>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Button
                variant="primary"
                size="md"
                onClick={() => setMode("create")}
                style={{
                  backgroundColor: "lightgray",
                  border: "1px solid rgba(91, 76, 245, 0.3)",
                  width: "100%",
                  justifyContent: "flex-start",
                  padding: "16px",
                }}
              >
                <Icon.PlusCircle size="md" />
                Criar Nova Carteira Passkey
              </Button>

              <Button
                variant="secondary"
                size="md"
                onClick={() => setMode("connect")}
                style={{
                  backgroundColor: "lightgray",
                  border: "1px solid rgba(91, 76, 245, 0.3)",
                  width: "100%",
                  justifyContent: "flex-start",
                  padding: "16px",
                }}
              >
                <Icon.LogIn03 size="md" />
                Conectar Carteira Existente
              </Button>
            </div>
          </div>
        )}

        {mode === "create" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Button
                variant="tertiary"
                size="sm"
                onClick={() => setMode("choose")}
                style={{
                  color: "lightgray",
                }}
              >
                <Icon.ArrowLeft size="sm" color="lightgray" />
                Voltar
              </Button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <label htmlFor="wallet-name">
                <Text as="span" size="sm" style={{ fontWeight: 600, color: "lightgray" }}>
                  Nome da Carteira
                </Text>
              </label>
              <Input
                id="wallet-name"
                fieldSize="md"
                placeholder="Ex: Minha Carteira DeFi"
                value={walletName}
                onChange={(e) => setWalletName(e.target.value)}
                disabled={isLoading}
                style={{
                  backgroundColor: "lightgray",
                  border: "1px solid rgba(91, 76, 245, 0.3)",
                  color: "black",
                  padding: "10px",
                  borderRadius: "12px",
                }}
              />
              <Text as="p" size="xs" style={{ color: "rgba(255, 255, 255, 0.6)" }}>
                Escolha um nome para identificar sua carteira
              </Text>
            </div>

            {error && (
              <div
                style={{
                  padding: "12px",
                  background: "rgba(255, 0, 0, 0.15)",
                  backgroundColor: "#2a1616",
                  border: "1px solid rgba(255, 0, 0, 0.4)",
                  borderRadius: "8px",
                }}
              >
                <Text as="p" size="sm" style={{ color: "#ff6b6b" }}>
                  ❌ {error}
                </Text>
              </div>
            )}

            <div
              style={{
                padding: "16px",
                background: "rgba(255, 184, 0, 0.1)",
                backgroundColor: "#2a2416",
                borderRadius: "8px",
                border: "1px solid rgba(255, 184, 0, 0.3)",
              }}
            >
              <Text as="p" size="xs" style={{ color: "lightgray", lineHeight: 1.6 }}>
                💡 <strong>Dica:</strong> Após clicar em "Criar", seu navegador ou
                dispositivo solicitará que você configure a passkey usando
                biometria, PIN ou chave de segurança.
              </Text>
            </div>

            <Button
              variant="primary"
              size="lg"
              onClick={handleCreate}
              disabled={isLoading || !walletName.trim()}
              style={{ 
                width: "100%",
                background: isLoading || !walletName.trim() ? "gray" : "linear-gradient(135deg, #5B4CF5 0%, #7B5CF5 100%)",
                border: "1px solid rgba(91, 76, 245, 0.3)",
                color: "black",
                padding: "10px",
                borderRadius: "12px",
              }}
            >
              {isLoading ? (
                <>
                  <Icon.RefreshCw01 size="md" />
                  Criando...
                </>
              ) : (
                <>
                  <Icon.Check size="md" />
                  Criar Carteira
                </>
              )}
            </Button>
          </div>
        )}

        {mode === "connect" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Button
                variant="tertiary"
                size="sm"
                onClick={() => setMode("choose")}
                style={{
                  color: "lightgray",
                }}
              >
                <Icon.ArrowLeft size="sm" color="lightgray" />
                Voltar
              </Button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <Text as="p" size="md" style={{ color: "lightgray" }}>
                Clique no botão abaixo para autenticar com sua passkey existente.
              </Text>

              <div
                style={{
                  padding: "16px",
                  background: "rgba(91, 76, 245, 0.1)",
                  backgroundColor: "#1a1a2e",
                  borderRadius: "8px",
                  border: "1px solid rgba(91, 76, 245, 0.3)",
                }}
              >
                <Text as="p" size="xs" style={{ color: "lightgray", lineHeight: 1.6 }}>
                  🔑 Seu navegador solicitará que você use biometria, PIN ou chave
                  de segurança para autenticar.
                </Text>
              </div>
            </div>

            {error && (
              <div
                style={{
                  padding: "12px",
                  background: "rgba(255, 0, 0, 0.15)",
                  backgroundColor: "#2a1616",
                  border: "1px solid rgba(255, 0, 0, 0.4)",
                  borderRadius: "8px",
                }}
              >
                <Text as="p" size="sm" style={{ color: "#ff6b6b" }}>
                  ❌ {error}
                </Text>
              </div>
            )}

            <Button
              variant="primary"
              size="lg"
              onClick={handleConnect}
              disabled={isLoading}
              style={{ 
                width: "100%",
                backgroundColor: isLoading ? "#555" : "#5B4CF5"
              }}
            >
              {isLoading ? (
                <>
                  <Icon.RefreshCw01 size="md" />
                  Conectando...
                </>
              ) : (
                <>
                  <Icon.LogIn03 size="md" />
                  Conectar com Passkey
                </>
              )}
            </Button>
          </div>
        )}
        </div>
      </Modal.Body>
    </Modal>
  );
};

