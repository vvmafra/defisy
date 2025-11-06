import React, { useState } from "react";
import { Button, Icon, Text } from "@stellar/design-system";
import { useWallet } from "../hooks/useWallet";
import { LogoWithText } from "../components/Logo";

// Simple icon components for icons that don't exist in design system
const StarIcon = ({ size = "md" }: { size?: string }) => (
  <svg
    width={size === "sm" ? "16" : size === "lg" ? "24" : "20"}
    height={size === "sm" ? "16" : size === "lg" ? "24" : "20"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const QrCodeIcon = ({ size = "md" }: { size?: string }) => {
  const s = size === "sm" ? "16" : size === "lg" ? "24" : size === "xl" ? "48" : "20";
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="5" height="5" />
      <rect x="16" y="3" width="5" height="5" />
      <rect x="3" y="16" width="5" height="5" />
      <path d="M21 16h-3" />
      <path d="M9 21v-3" />
      <path d="M21 12v-3" />
      <path d="M12 21h3" />
      <path d="M12 9h3v3" />
    </svg>
  );
};

const ArrowDownLeftIcon = ({ size = "md" }: { size?: string }) => (
  <svg
    width={size === "sm" ? "16" : "20"}
    height={size === "sm" ? "16" : "20"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17 7L7 17" />
    <path d="M17 17H7V7" />
  </svg>
);

const ArrowUpRightIcon = ({ size = "md" }: { size?: string }) => (
  <svg
    width={size === "sm" ? "16" : "20"}
    height={size === "sm" ? "16" : "20"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17L17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

const ArrowLeftRightIcon = ({ size = "md" }: { size?: string }) => (
  <svg
    width={size === "sm" ? "16" : "20"}
    height={size === "sm" ? "16" : "20"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M8 3L4 7l4 4" />
    <path d="M4 7h16" />
    <path d="M16 21l4-4-4-4" />
    <path d="M20 17H4" />
  </svg>
);

const ChartIcon = ({ size = "md" }: { size?: string }) => (
  <svg
    width={size === "sm" ? "16" : size === "lg" ? "24" : "20"}
    height={size === "sm" ? "16" : size === "lg" ? "24" : "20"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const ArrowUpIcon = ({ size = "md" }: { size?: string }) => (
  <svg
    width={size === "sm" ? "16" : "20"}
    height={size === "sm" ? "16" : "20"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="19" x2="12" y2="5" />
    <polyline points="5 12 12 5 19 12" />
  </svg>
);

const ArrowDownIcon = ({ size = "md" }: { size?: string }) => (
  <svg
    width={size === "sm" ? "16" : "20"}
    height={size === "sm" ? "16" : "20"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </svg>
);

// Mock data
const mockBalances = {
  brz: {
    amount: "1,234.56",
    currency: "BRZ",
    usdValue: "1,234.56",
    change24h: "+2.5%",
    changePositive: true,
  },
  xlm: {
    amount: "5,678.90",
    currency: "XLM",
    usdValue: "1,234.56",
    change24h: "-1.2%",
    changePositive: false,
  },
};

const mockTransactions = [
  {
    id: "1",
    type: "received",
    amount: "+150.00",
    currency: "BRZ",
    from: "João Silva",
    date: "2 minutos atrás",
    icon: <ArrowDownLeftIcon size="sm" />,
    color: "#10B981",
  },
  {
    id: "2",
    type: "sent",
    amount: "-50.00",
    currency: "BRZ",
    to: "Maria Santos",
    date: "1 hora atrás",
    icon: <ArrowUpRightIcon size="sm" />,
    color: "#EF4444",
  },
  {
    id: "3",
    type: "swap",
    amount: "100.00",
    currency: "XLM",
    description: "Swap BRZ → XLM",
    date: "3 horas atrás",
    icon: <ArrowLeftRightIcon size="sm" />,
    color: "#5B4CF5",
  },
  {
    id: "4",
    type: "received",
    amount: "+500.00",
    currency: "BRZ",
    from: "Pix Deposit",
    date: "Ontem",
    icon: <ArrowDownLeftIcon size="sm" />,
    color: "#10B981",
  },
];

const Dashboard = () => {
  const { address } = useWallet();
  const [showQRCode, setShowQRCode] = useState(false);

  // Format address for display
  const displayAddress = address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : "N/A";

  return (
    <div
      className="dashboard-container"
      style={{
        minHeight: "calc(100vh - 80px)",
        background: "linear-gradient(180deg, #0F0F1E 0%, #1A1A2E 100%)",
        padding: "16px",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div>
            <Text
              as="h1"
              size="xl"
              style={{
                fontSize: "24px",
                fontWeight: 700,
                marginBottom: "8px",
                background: "linear-gradient(135deg, #5B4CF5 0%, #FFB800 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Dashboard
            </Text>
            <Text
              as="p"
              size="sm"
              style={{
                color: "rgba(255, 255, 255, 0.6)",
                fontSize: "14px",
              }}
            >
              Bem-vindo de volta! Seu saldo e transações em tempo real.
            </Text>
          </div>
          <div
            style={{
              display: "flex",
              gap: "8px",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                padding: "6px 12px",
                background: "rgba(91, 76, 245, 0.1)",
                border: "1px solid rgba(91, 76, 245, 0.3)",
                borderRadius: "8px",
                fontSize: "11px",
                color: "rgba(255, 255, 255, 0.8)",
              }}
            >
              {displayAddress}
            </div>
          </div>
        </div>

        {/* Balance Cards */}
        <div
          className="balance-cards"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          {/* BRZ Balance Card */}
          <BalanceCard
            icon={<Icon.Wallet01 size="lg" />}
            title="Saldo BRZ"
            amount={mockBalances.brz.amount}
            currency={mockBalances.brz.currency}
            usdValue={mockBalances.brz.usdValue}
            change24h={mockBalances.brz.change24h}
            changePositive={mockBalances.brz.changePositive}
            gradient="linear-gradient(135deg, #5B4CF5 0%, #7B5CF5 100%)"
          />

          {/* XLM Balance Card */}
          <BalanceCard
            icon={<StarIcon size="lg" />}
            title="Saldo XLM"
            amount={mockBalances.xlm.amount}
            currency={mockBalances.xlm.currency}
            usdValue={mockBalances.xlm.usdValue}
            change24h={mockBalances.xlm.change24h}
            changePositive={mockBalances.xlm.changePositive}
            gradient="linear-gradient(135deg, #FFB800 0%, #FFD700 100%)"
          />

          {/* Quick Actions Card */}
          <div
            style={{
              background: "rgba(91, 76, 245, 0.05)",
              border: "1px solid rgba(91, 76, 245, 0.2)",
              borderRadius: "16px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <Text
              as="h3"
              size="md"
              style={{
                fontSize: "16px",
                fontWeight: 600,
                color: "#FFFFFF",
                marginBottom: "8px",
              }}
            >
              Ações Rápidas
            </Text>
            <Button
              variant="primary"
              size="md"
              onClick={() => setShowQRCode(!showQRCode)}
              style={{
                width: "100%",
                background: "linear-gradient(135deg, #5B4CF5 0%, #7B5CF5 100%)",
                border: "none",
              }}
            >
              <QrCodeIcon size="sm" />
              Receber
            </Button>
            <Button
              variant="secondary"
              size="md"
              style={{
                width: "100%",
                border: "1px solid rgba(91, 76, 245, 0.4)",
                background: "rgba(91, 76, 245, 0.1)",
                color: "#FFFFFF",
              }}
            >
              <ArrowUpRightIcon size="sm" />
              Enviar
            </Button>
            <Button
              variant="tertiary"
              size="md"
              style={{
                width: "100%",
                border: "1px solid rgba(91, 76, 245, 0.4)",
                background: "rgba(91, 76, 245, 0.1)",
                color: "#FFFFFF",
              }}
            >
              <ArrowLeftRightIcon size="sm" />
              Trocar
            </Button>
          </div>
        </div>

        {/* QR Code Modal (when showQRCode is true) */}
        {showQRCode && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0, 0, 0, 0.8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
            }}
            onClick={() => setShowQRCode(false)}
          >
            <div
              style={{
                background: "linear-gradient(180deg, #1A1A2E 0%, #0F0F1E 100%)",
                border: "1px solid rgba(91, 76, 245, 0.3)",
                borderRadius: "16px",
                padding: "32px",
                maxWidth: "400px",
                textAlign: "center",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <Text
                as="h3"
                size="lg"
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  marginBottom: "24px",
                  color: "#FFFFFF",
                }}
              >
                QR Code para Recebimento
              </Text>
              <div
                style={{
                  width: "256px",
                  height: "256px",
                  background: "#FFFFFF",
                  borderRadius: "12px",
                  margin: "0 auto 24px",
                  display: "flex",
            alignItems: "center",
            justifyContent: "center",
                  border: "2px solid rgba(91, 76, 245, 0.3)",
                }}
              >
                <QrCodeIcon size="xl" style={{ color: "#000000" }} />
              </div>
              <Text
                as="p"
                size="sm"
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  marginBottom: "16px",
                  wordBreak: "break-all",
                }}
              >
                {address || "Endereço não disponível"}
              </Text>
              <Button
                variant="tertiary"
                size="md"
                onClick={() => setShowQRCode(false)}
                style={{
                  width: "100%",
                }}
              >
                Fechar
              </Button>
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div
          className="main-content-grid"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          {/* Left Column: Chart and Transactions */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {/* Chart Card */}
            <div
              style={{
                background: "rgba(91, 76, 245, 0.05)",
                border: "1px solid rgba(91, 76, 245, 0.2)",
                borderRadius: "16px",
                padding: "24px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "24px",
                }}
              >
                <Text
                  as="h3"
                  size="md"
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#FFFFFF",
                  }}
                >
                  Histórico de Saldo
                </Text>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                  }}
                >
                  <Button
                    variant="tertiary"
                    size="sm"
                    style={{
                      padding: "4px 12px",
                      fontSize: "12px",
                    }}
                  >
                    7D
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    style={{
                      padding: "4px 12px",
                      fontSize: "12px",
                      background: "rgba(91, 76, 245, 0.2)",
                      border: "1px solid rgba(91, 76, 245, 0.4)",
                    }}
                  >
                    30D
                  </Button>
                  <Button
                    variant="tertiary"
                    size="sm"
                    style={{
                      padding: "4px 12px",
                      fontSize: "12px",
                    }}
                  >
                    1Y
                  </Button>
                </div>
              </div>
              {/* Mock Chart Placeholder */}
              <div
                style={{
                  height: "200px",
                  background: "rgba(91, 76, 245, 0.05)",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px dashed rgba(91, 76, 245, 0.3)",
                }}
              >
                <div
                  style={{
                    color: "rgba(255, 255, 255, 0.5)",
                    fontSize: "14px",
                  }}
                >
                  <ChartIcon size="lg" />
                  <Text
                    as="p"
                    size="sm"
                    style={{
                      marginTop: "8px",
                      color: "rgba(255, 255, 255, 0.5)",
                    }}
                  >
                    Gráfico de histórico (mockado)
                  </Text>
                </div>
              </div>
            </div>

            {/* Transactions Card */}
            <div
              style={{
                background: "rgba(91, 76, 245, 0.05)",
                border: "1px solid rgba(91, 76, 245, 0.2)",
                borderRadius: "16px",
                padding: "24px",
              }}
            >
              <Text
                as="h3"
                size="md"
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  marginBottom: "24px",
                  color: "#FFFFFF",
                }}
              >
                Transações Recentes
              </Text>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {mockTransactions.map((tx) => (
                  <TransactionItem key={tx.id} transaction={tx} />
                ))}
              </div>
              <Button
                variant="tertiary"
                size="md"
                style={{
                  width: "100%",
                  marginTop: "16px",
                  border: "1px solid rgba(91, 76, 245, 0.4)",
                  background: "rgba(91, 76, 245, 0.1)",
                  color: "#FFFFFF",
                }}
              >
                Ver todas as transações
              </Button>
            </div>
          </div>

          {/* Right Column: Stats and Info */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {/* Stats Card */}
            <div
              style={{
                background: "rgba(91, 76, 245, 0.05)",
                border: "1px solid rgba(91, 76, 245, 0.2)",
                borderRadius: "16px",
                padding: "24px",
              }}
            >
              <Text
                as="h3"
                size="md"
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  marginBottom: "24px",
                  color: "#FFFFFF",
                }}
              >
                Estatísticas
              </Text>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <StatItem
                  label="Total Recebido"
                  value="R$ 2,500.00"
                  icon={<ArrowDownLeftIcon size="sm" />}
                  color="#10B981"
                />
                <StatItem
                  label="Total Enviado"
                  value="R$ 500.00"
                  icon={<ArrowUpRightIcon size="sm" />}
                  color="#EF4444"
                />
                <StatItem
                  label="Transações"
                  value="24"
                  icon={<Icon.Code02 size="sm" />}
                  color="#5B4CF5"
                />
                <StatItem
                  label="Taxas Pagas"
                  value="R$ 2.50"
                  icon={<Icon.Wallet01 size="sm" />}
                  color="#FFB800"
                />
              </div>
            </div>

            {/* Info Card */}
            <div
              style={{
                background: "rgba(91, 76, 245, 0.05)",
                border: "1px solid rgba(91, 76, 245, 0.2)",
                borderRadius: "16px",
                padding: "24px",
              }}
            >
              <Text
                as="h3"
                size="md"
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  marginBottom: "16px",
                  color: "#FFFFFF",
                }}
              >
                💡 Dica
              </Text>
              <Text
                as="p"
                size="sm"
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  lineHeight: "1.6",
                }}
              >
                Você pode usar seu QR Code para receber pagamentos via PIX. O
                valor será convertido automaticamente para BRZ na sua carteira.
              </Text>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Balance Card Component
interface BalanceCardProps {
  icon: React.ReactNode;
  title: string;
  amount: string;
  currency: string;
  usdValue: string;
  change24h: string;
  changePositive: boolean;
  gradient: string;
}

const BalanceCard: React.FC<BalanceCardProps> = ({
  icon,
  title,
  amount,
  currency,
  usdValue,
  change24h,
  changePositive,
  gradient,
}) => {
  return (
    <div
      style={{
        background: "rgba(91, 76, 245, 0.05)",
        border: "1px solid rgba(91, 76, 245, 0.2)",
        borderRadius: "12px",
        padding: "16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "100px",
          height: "100px",
          background: gradient,
          opacity: 0.1,
          borderRadius: "50%",
          transform: "translate(30px, -30px)",
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "16px",
        }}
      >
        <div>
          <Text
            as="p"
            size="sm"
            style={{
              color: "rgba(255, 255, 255, 0.6)",
              marginBottom: "8px",
            }}
          >
            {title}
          </Text>
          <Text
            as="h2"
            size="xl"
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            {amount} {currency}
          </Text>
        </div>
        <div
          style={{
            color: "#FFB800",
          }}
        >
          {icon}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          as="p"
          size="sm"
          style={{
            color: "rgba(255, 255, 255, 0.5)",
          }}
        >
          ≈ R$ {usdValue}
        </Text>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            color: changePositive ? "#10B981" : "#EF4444",
          }}
        >
          {changePositive ? (
            <ArrowUpIcon size="sm" />
          ) : (
            <ArrowDownIcon size="sm" />
          )}
          <Text
            as="span"
            size="sm"
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: changePositive ? "#10B981" : "#EF4444",
            }}
          >
            {change24h}
          </Text>
        </div>
      </div>
    </div>
  );
};

// Transaction Item Component
interface TransactionItemProps {
  transaction: {
    id: string;
    type: string;
    amount: string;
    currency: string;
    from?: string;
    to?: string;
    description?: string;
    date: string;
    icon: React.ReactNode;
    color: string;
  };
}

const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "12px",
        background: "rgba(255, 255, 255, 0.02)",
        borderRadius: "8px",
        border: "1px solid rgba(255, 255, 255, 0.05)",
        transition: "all 0.2s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
        e.currentTarget.style.borderColor = "rgba(91, 76, 245, 0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)";
        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.05)";
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          background: `${transaction.color}20`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: transaction.color,
          flexShrink: 0,
        }}
      >
        {transaction.icon}
      </div>
      <div
        style={{
          flex: 1,
          minWidth: 0,
        }}
      >
        <Text
          as="p"
          size="sm"
          style={{
            fontWeight: 600,
            color: "#FFFFFF",
            marginBottom: "4px",
          }}
        >
          {transaction.from || transaction.to || transaction.description}
        </Text>
        <Text
          as="p"
          size="xs"
          style={{
            color: "rgba(255, 255, 255, 0.5)",
            fontSize: "12px",
          }}
        >
          {transaction.date}
        </Text>
      </div>
      <div
        style={{
          textAlign: "right",
        }}
      >
        <Text
          as="p"
          size="sm"
          style={{
            fontWeight: 600,
            color: transaction.color,
            marginBottom: "4px",
          }}
        >
          {transaction.amount} {transaction.currency}
        </Text>
      </div>
    </div>
  );
};

// Stat Item Component
interface StatItemProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

const StatItem: React.FC<StatItemProps> = ({ label, value, icon, color }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px",
        background: "rgba(255, 255, 255, 0.02)",
        borderRadius: "8px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div
          style={{
            color: color,
          }}
        >
          {icon}
        </div>
        <Text
          as="p"
          size="sm"
          style={{
            color: "rgba(255, 255, 255, 0.7)",
          }}
        >
          {label}
        </Text>
      </div>
      <Text
        as="p"
        size="sm"
        style={{
          fontWeight: 600,
          color: "#FFFFFF",
        }}
      >
        {value}
      </Text>
    </div>
  );
};

export default Dashboard;
