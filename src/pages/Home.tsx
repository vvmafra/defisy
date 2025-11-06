import React, { useEffect } from "react";
import { Button, Icon, Text } from "@stellar/design-system";
import { useNavigate } from "react-router-dom";
import { LogoWithText } from "../components/Logo";
import { useWallet } from "../hooks/useWallet";

// Settings Icon Component - Simple gear icon
const SettingsIcon = ({ size = "sm" }: { size?: string }) => {
  const s = size === "sm" ? "16" : size === "lg" ? "24" : "20";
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
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v4m0 14v4m9-9h-4m-14 0H1m15.364-6.364l-2.828 2.828m-6.728 0L5.636 5.636M18.364 18.364l-2.828-2.828M5.636 18.364l2.828-2.828" />
    </svg>
  );
};

const Home: React.FC = () => {
  const { address } = useWallet();
  const navigate = useNavigate();

  // Redirect to dashboard when wallet is connected
  useEffect(() => {
    if (address) {
      navigate("/dashboard");
    }
  }, [address, navigate]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(180deg, #0F0F1E 0%, #1A1A2E 100%)",
        position: "relative",
      }}
    >
      {/* Minimal Header - apenas logo e botão de settings */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 24px",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
        }}
      >
        <LogoWithText size="md" />
        <Button
          variant="tertiary"
          size="sm"
          onClick={() => navigate("/settings")}
          style={{
            background: "rgba(91, 76, 245, 0.1)",
            border: "1px solid rgba(91, 76, 245, 0.3)",
            color: "#FFFFFF",
            padding: "8px 12px",
            minWidth: "auto",
          }}
        >
          <SettingsIcon size="sm" />
        </Button>
      </header>

      {/* Hero Section */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px 16px",
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        {/* Main Title */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h1
            className="home-title"
            style={{
              fontSize: "32px",
              fontWeight: 700,
              marginBottom: "16px",
              background: "linear-gradient(135deg, #5B4CF5 0%, #FFB800 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              lineHeight: 1.2,
            }}
          >
            Your Gateway to Stellar DeFi
          </h1>
          <p
            className="home-subtitle"
            style={{
              fontSize: "16px",
              color: "rgba(255, 255, 255, 0.8)",
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Learn, explore, and interact with decentralized finance on Stellar
            Network — simple, secure, and educational.
          </p>
        </div>

        {/* CTA Button */}
        <div style={{ marginBottom: "80px" }}>
          <Button
            variant="primary"
            size="lg"
            onClick={() => {
              const walletSection = document.querySelector("header");
              walletSection?.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              fontSize: "18px",
              padding: "16px 48px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #5B4CF5 0%, #7B5CF5 100%)",
              border: "none",
              cursor: "pointer",
            }}
          >
            Get Started
            <Icon.ArrowRight size="md" />
          </Button>
        </div>

        {/* Features Grid */}
        <div
          className="features-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "16px",
            width: "100%",
            maxWidth: "1000px",
          }}
        >
          {/* Feature 1 */}
          <FeatureCard
            icon={<Icon.GraduationHat01 size="lg" />}
            title="Learn DeFi"
            description="Educational interface that explains concepts as you interact. Perfect for beginners."
          />

          {/* Feature 2 */}
          <FeatureCard
            icon={<Icon.Shield01 size="lg" />}
            title="Secure & Safe"
            description="Non-custodial wallet with built-in security features. You're always in control."
          />

          {/* Feature 3 */}
          <FeatureCard
            icon={<Icon.Link03 size="lg" />}
            title="DeFi Protocols"
            description="Connect to Soroswap, Blend, and other popular Stellar DeFi protocols."
          />
        </div>

        {/* How it Works Section */}
        <div
          style={{
            marginTop: "80px",
            width: "100%",
            maxWidth: "900px",
            textAlign: "center",
          }}
        >
          <Text
            as="h2"
            size="lg"
            style={{
              fontSize: "36px",
              fontWeight: 700,
              marginBottom: "48px",
              color: "#FFFFFF",
            }}
          >
            How It Works
          </Text>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "32px",
              textAlign: "left",
            }}
          >
            <Step
              number="1"
              title="Connect Your Wallet"
              description="Use Freighter, Albedo, or any Stellar-compatible wallet. Don't have one? We'll help you create it."
            />
            <Step
              number="2"
              title="Explore DeFi"
              description="Access lending, borrowing, swaps, and more. Each feature includes educational tooltips."
            />
            <Step
              number="3"
              title="Learn & Earn"
              description="Complete tutorials, understand risks, and make informed decisions in the DeFi space."
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          padding: "32px 48px",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          textAlign: "center",
        }}
      >
        <Text
          as="p"
          size="sm"
          style={{ color: "rgba(255, 255, 255, 0.5)" }}
        >
          Built with ❤️ for Scaffold Stellar Hackathon 2025 • Powered by{" "}
          <a
            href="https://stellar.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#5B4CF5", textDecoration: "none" }}
          >
            Stellar Network
          </a>
        </Text>
      </footer>
    </div>
  );
};

// Feature Card Component
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
}) => {
  return (
    <div
      style={{
        background: "rgba(91, 76, 245, 0.05)",
        border: "1px solid rgba(91, 76, 245, 0.2)",
        borderRadius: "16px",
        padding: "32px",
        transition: "transform 0.2s, border-color 0.2s",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.borderColor = "rgba(91, 76, 245, 0.4)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "rgba(91, 76, 245, 0.2)";
      }}
    >
      <div style={{ color: "#FFB800", marginBottom: "16px" }}>{icon}</div>
      <Text
        as="h3"
        size="md"
        style={{
          fontSize: "20px",
          fontWeight: 600,
          marginBottom: "12px",
          color: "#FFFFFF",
        }}
      >
        {title}
      </Text>
      <Text
        as="p"
        size="sm"
        style={{
          color: "rgba(255, 255, 255, 0.7)",
          lineHeight: "1.6",
        }}
      >
        {description}
      </Text>
    </div>
  );
};

// Step Component
interface StepProps {
  number: string;
  title: string;
  description: string;
}

const Step: React.FC<StepProps> = ({ number, title, description }) => {
  return (
    <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
      <div
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #5B4CF5 0%, #FFB800 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: "20px",
          flexShrink: 0,
        }}
      >
        {number}
      </div>
      <div>
        <Text
          as="h4"
          size="md"
          style={{
            fontSize: "20px",
            fontWeight: 600,
            marginBottom: "8px",
            color: "#FFFFFF",
          }}
        >
          {title}
        </Text>
        <Text
          as="p"
          size="sm"
          style={{
            color: "rgba(255, 255, 255, 0.7)",
            lineHeight: "1.6",
          }}
        >
          {description}
        </Text>
      </div>
    </div>
  );
};

export default Home;
