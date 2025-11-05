import { Layout, Text } from "@stellar/design-system";

const Dashboard = () => {
  return (
    <Layout.Content>
      <Layout.Inset>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "60vh",
            gap: "20px",
          }}
        >
          <Text as="h1" size="xl">
            Dashboard
          </Text>
          <Text as="p" size="md" style={{ opacity: 0.7 }}>
            Coming soon...
          </Text>
        </div>
      </Layout.Inset>
    </Layout.Content>
  );
};

export default Dashboard;

