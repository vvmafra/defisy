import React, { useState } from "react";
import { Button, Icon, Text, Modal } from "@stellar/design-system";
import { useNavigate } from "react-router-dom";
import { LogoWithText } from "../components/Logo";
import ConnectAccount from "../components/ConnectAccount";
import { useWallet } from "../hooks/useWallet";
import { useWalletBalance } from "../hooks/useWalletBalance";
import NetworkPill from "../components/NetworkPill";
import { stellarNetwork } from "../contracts/util";
import { disconnectWallet } from "../util/wallet";

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { address } = useWallet();
  const { xlm, isLoading } = useWalletBalance();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await disconnectWallet();
      // Redireciona para home após logout
      navigate("/");
      // Força reload para limpar estado
      window.location.reload();
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
      setIsLoggingOut(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0F0F1E 0%, #1A1A2E 100%)",
        padding: "16px",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <Button
            variant="tertiary"
            size="sm"
            onClick={() => navigate(-1)}
            style={{
              background: "rgba(91, 76, 245, 0.1)",
              border: "1px solid rgba(91, 76, 245, 0.3)",
              color: "#FFFFFF",
              padding: "8px 12px",
            }}
          >
            <Icon.ArrowLeft size="sm" />
          </Button>
          <Text
            as="h1"
            size="xl"
            style={{
              fontSize: "24px",
              fontWeight: 700,
              background: "linear-gradient(135deg, #5B4CF5 0%, #FFB800 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Configurações
          </Text>
        </div>

        {/* Wallet Section */}
        <div
          style={{
            background: "rgba(91, 76, 245, 0.05)",
            border: "1px solid rgba(91, 76, 245, 0.2)",
            borderRadius: "12px",
            padding: "16px",
            marginBottom: "24px",
          }}
        >
          <Text
            as="h2"
            size="md"
            style={{
              fontSize: "18px",
              fontWeight: 600,
              marginBottom: "16px",
              color: "#FFFFFF",
            }}
          >
            Carteira
          </Text>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <ConnectAccount />
            {address && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <Text
                  as="p"
                  size="sm"
                  style={{
                    color: "rgba(255, 255, 255, 0.7)",
                    fontSize: "14px",
                  }}
                >
                  Saldo
                </Text>
                <Text
                  as="p"
                  size="md"
                  style={{
                    color: "#FFFFFF",
                    fontSize: "20px",
                    fontWeight: 600,
                  }}
                >
                  {isLoading ? "Carregando..." : `${xlm} XLM`}
                </Text>
              </div>
            )}
          </div>
        </div>

        {/* Network Section */}
        <div
          style={{
            background: "rgba(91, 76, 245, 0.05)",
            border: "1px solid rgba(91, 76, 245, 0.2)",
            borderRadius: "12px",
            padding: "16px",
            marginBottom: "24px",
          }}
        >
          <Text
            as="h2"
            size="md"
            style={{
              fontSize: "18px",
              fontWeight: 600,
              marginBottom: "16px",
              color: "#FFFFFF",
            }}
          >
            Rede
          </Text>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <NetworkPill />
            <Text
              as="p"
              size="sm"
              style={{
                color: "rgba(255, 255, 255, 0.7)",
                fontSize: "14px",
              }}
            >
              {stellarNetwork === "PUBLIC"
                ? "Rede Principal"
                : stellarNetwork === "TESTNET"
                ? "Rede de Testes"
                : "Rede Local"}
            </Text>
          </div>
        </div>

        {/* Developer Tools */}
        <div
          style={{
            background: "rgba(91, 76, 245, 0.05)",
            border: "1px solid rgba(91, 76, 245, 0.2)",
            borderRadius: "12px",
            padding: "16px",
            marginBottom: "24px",
          }}
        >
          <Text
            as="h2"
            size="md"
            style={{
              fontSize: "18px",
              fontWeight: 600,
              marginBottom: "16px",
              color: "#FFFFFF",
            }}
          >
            Ferramentas de Desenvolvimento
          </Text>
          <Button
            variant="secondary"
            size="md"
            onClick={() => navigate("/debug")}
            style={{
              width: "100%",
              background: "rgba(91, 76, 245, 0.1)",
              border: "1px solid rgba(91, 76, 245, 0.3)",
              color: "#FFFFFF",
            }}
          >
            <Icon.Code02 size="sm" />
            Debugger
          </Button>
        </div>

        {/* Logout Section */}
        {address && (
          <div
            style={{
              background: "rgba(239, 68, 68, 0.05)",
              border: "1px solid rgba(239, 68, 68, 0.2)",
              borderRadius: "12px",
              padding: "16px",
            }}
          >
            <Text
              as="h2"
              size="md"
              style={{
                fontSize: "18px",
                fontWeight: 600,
                marginBottom: "16px",
                color: "#FFFFFF",
              }}
            >
              Sair da Conta
            </Text>
            <Text
              as="p"
              size="sm"
              style={{
                color: "rgba(255, 255, 255, 0.7)",
                fontSize: "14px",
                marginBottom: "16px",
              }}
            >
              Desconecte sua carteira e saia da aplicação.
            </Text>
            <Button
              variant="secondary"
              size="md"
              onClick={() => setShowLogoutModal(true)}
              disabled={isLoggingOut}
              style={{
                width: "100%",
                background: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                color: "#FFFFFF",
              }}
            >
              <Icon.LogOut01 size="sm" />
              {isLoggingOut ? "Saindo..." : "Sair"}
            </Button>
          </div>
        )}

        {/* Logout Confirmation Modal */}
        {showLogoutModal && (
          <Modal
            visible={showLogoutModal}
            onClose={() => !isLoggingOut && setShowLogoutModal(false)}
            parentId="root"
          >
            <Modal.Body>
              <div
                style={{
                  background: "#1a1a2e",
                  padding: "24px",
                  borderRadius: "8px",
                }}
              >
                <Text
                  as="h3"
                  size="lg"
                  style={{
                    fontSize: "20px",
                    fontWeight: 600,
                    marginBottom: "16px",
                    color: "#FFFFFF",
                  }}
                >
                  Confirmar Logout
                </Text>
                <Text
                  as="p"
                  size="md"
                  style={{
                    color: "rgba(255, 255, 255, 0.7)",
                    marginBottom: "24px",
                  }}
                >
                  Tem certeza que deseja sair da sua conta? Você precisará
                  conectar sua carteira novamente para acessar o aplicativo.
                </Text>
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    justifyContent: "flex-end",
                  }}
                >
                  <Button
                    variant="tertiary"
                    size="md"
                    onClick={() => setShowLogoutModal(false)}
                    disabled={isLoggingOut}
                    style={{
                      background: "rgba(91, 76, 245, 0.1)",
                      border: "1px solid rgba(91, 76, 245, 0.3)",
                      color: "#FFFFFF",
                    }}
                  >
                    Cancelar
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    style={{
                      background: "rgba(239, 68, 68, 0.1)",
                      border: "1px solid rgba(239, 68, 68, 0.3)",
                      color: "#FFFFFF",
                    }}
                  >
                    {isLoggingOut ? "Saindo..." : "Confirmar"}
                  </Button>
                </div>
              </div>
            </Modal.Body>
          </Modal>
        )}
      </div>
    </div>
  );
};

export default Settings;

