import { useState } from "react";
import { Button, Layout, Typography, Space, Card } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import "./App.css";

const { Header, Content } = Layout;
const { Title, Text } = Typography;

function App() {
  const [count, setCount] = useState(0);

  return (
    <Layout
      style={{
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          background: "#001529",
          padding: "0 24px",
        }}
      >
        <Title level={3} style={{ color: "white", margin: 0 }}>
          React + Django REST Framework
        </Title>
      </Header>

      <Content
        style={{
          padding: "24px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f5f5f5",
        }}
      >
        <Card
          title="Welcome to React + DRF"
          style={{
            maxWidth: 600,
            textAlign: "center",
            width: "100%",
          }}
        >
          <Space direction="vertical" size="large">
            <Space>
              <Text strong>Count: {count}</Text>
            </Space>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setCount(count + 1)}
            >
              Increment
            </Button>
          </Space>
        </Card>
      </Content>
    </Layout>
  );
}

export default App;
