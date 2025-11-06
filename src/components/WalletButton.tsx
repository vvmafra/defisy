import { useState } from "react";
import { Button, Text, Modal, Profile, Icon } from "@stellar/design-system";
import { useWallet } from "../hooks/useWallet";
import { useWalletBalance } from "../hooks/useWalletBalance";
import { connectWallet, disconnectWallet } from "../util/wallet";
import { PasskeyModal } from "./PasskeyModal";
import { usePasskey } from "../hooks/usePasskey";
import storage from "../util/storage";

export const WalletButton = () => {
  const [showDisconnectModal, setShowDisconnectModal] = useState(false);
  const [showWalletOptions, setShowWalletOptions] = useState(false);
  const [showPasskeyModal, setShowPasskeyModal] = useState(false);
  const { address, isPending } = useWallet();
  const { xlm, ...balance } = useWalletBalance();
  const { disconnectPasskey } = usePasskey();
  const buttonLabel = isPending ? "Loading..." : "Connect";

  const isPasskeyWallet = storage.getItem("walletId") === "passkey";

  const handleDisconnect = async () => {
    if (isPasskeyWallet) {
      disconnectPasskey();
    } else {
      await disconnectWallet();
    }
    setShowDisconnectModal(false);
  };

  if (!address) {
    return (
      <>
        <Button 
          variant="primary" 
          size="md" 
          style={{ background: "linear-gradient(135deg, #5B4CF5 0%, #7B5CF5 100%)", 
            border: "1px solid rgba(91, 76, 245, 0.3)",
            color: "lightgray",
            padding: "16px",
            borderRadius: "12px",
            cursor: "pointer",
            transition: "all 0.2s",
            textAlign: "left",
          }}
          onClick={() => setShowWalletOptions(true)}
        >
          {buttonLabel}
        </Button>

        {/* Modal de Opções de Wallet */}
        <Modal
          visible={showWalletOptions}
          onClose={() => setShowWalletOptions(false)}
          parentId="root"
        >

          <Modal.Body>
            <div style={{ 
              background: "#1a1a2e",
              backgroundColor: "#1a1a2e",
              padding: "16px",
              borderRadius: "8px"
            }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <Text as="p" size="sm" style={{ color: "rgba(255, 255, 255, 0.7)", marginBottom: "8px" }}>
                Escolha como você deseja conectar:
              </Text>
              
              {/* Opção Passkey */}
              <button
                onClick={() => {
                  setShowWalletOptions(false);
                  setShowPasskeyModal(true);
                }}
                style={{
                  padding: "20px",
                  background: "linear-gradient(135deg, rgba(91, 76, 245, 0.15) 0%, rgba(123, 92, 245, 0.15) 100%)",
                  backgroundColor: "#1a1a2e",
                  border: "2px solid rgba(91, 76, 245, 0.4)",
                  borderRadius: "12px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(91, 76, 245, 0.8)";
                  e.currentTarget.style.background = "linear-gradient(135deg, rgba(91, 76, 245, 0.25) 0%, rgba(123, 92, 245, 0.25) 100%)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(91, 76, 245, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(91, 76, 245, 0.4)";
                  e.currentTarget.style.background = "linear-gradient(135deg, rgba(91, 76, 245, 0.15) 0%, rgba(123, 92, 245, 0.15) 100%)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                  <div style={{ 
                    fontSize: "32px", 
                    lineHeight: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                    <Icon.Key01 size="lg" color="lightgray" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <Text as="h3" size="md" style={{ fontWeight: 600, marginBottom: "8px", color: "lightgray" }}>
                      Passkey (Recomendado)
                    </Text>
                    <Text as="p" size="sm" style={{ color: "lightgray" }}>
                      Use biometria ou PIN. Mais seguro e fácil - sem extensões necessárias.
                    </Text>
                  </div>
                </div>
              </button>

              {/* Opção Wallets Tradicionais */}
              <button
                onClick={() => {
                  setShowWalletOptions(false);
                  void connectWallet();
                }}
                style={{
                  padding: "20px",
                  background: "rgba(255, 255, 255, 0.03)",
                  backgroundColor: "#1a1a2e",
                  border: "2px solid rgba(255, 255, 255, 0.15)",
                  borderRadius: "12px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.3)";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                  <div style={{ 
                    fontSize: "32px", 
                    lineHeight: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                    <Icon.Wallet01 size="lg" color="lightgray" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <Text as="h3" size="md" style={{ fontWeight: 600, marginBottom: "8px", color: "lightgray" }}>
                      Freighter ou Outras Wallets
                    </Text>
                    <Text as="p" size="sm" style={{ color: "lightgray" }}>
                      Conecte via extensão do navegador (Freighter, Albedo, etc).
                    </Text>
                  </div>
                </div>
              </button>
            </div>
            </div>
          </Modal.Body>
        </Modal>

        {/* Modal Passkey */}
        <PasskeyModal
          isOpen={showPasskeyModal}
          onClose={() => setShowPasskeyModal(false)}
          onSuccess={() => {
            // O WalletProvider detectará a mudança automaticamente
          }}
        />
      </>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: "8px",
        opacity: balance.isLoading ? 0.6 : 1,
        background: "rgba(15, 15, 30, 0.95)",
        padding: "8px 16px",
        borderRadius: "8px",
        border: "1px solid rgba(91, 76, 245, 0.2)",
      }}
    >
      <Text as="div" size="sm" style={{ color: "#FFFFFF" }}>
        Wallet Balance: {xlm} XLM
      </Text>

      <div id="modalContainer">
        <Modal
          visible={showDisconnectModal}
          onClose={() => setShowDisconnectModal(false)}
          parentId="modalContainer"
        >
          <Modal.Heading>
            Connected as{" "}
            <code style={{ lineBreak: "anywhere" }}>{address}</code>. Do you
            want to disconnect?
          </Modal.Heading>
          <Modal.Footer itemAlignment="stack">
            <Button
              size="md"
              variant="primary"
              onClick={() => void handleDisconnect()}
            >
              Disconnect
            </Button>
            <Button
              size="md"
              variant="tertiary"
              onClick={() => {
                setShowDisconnectModal(false);
              }}
            >
              Cancel
            </Button>
          </Modal.Footer>
        </Modal>
      </div>

      <div 
        style={{ 
          color: "#000000",
          background: "#FFFFFF",
          padding: "4px 8px",
          borderRadius: "6px",
        }}
      >
        <Profile
          publicAddress={address}
          size="md"
          isShort
          onClick={() => setShowDisconnectModal(true)}
        />
      </div>
    </div>
  );
};
