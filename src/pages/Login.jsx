import { Form, Input, Button, Card, Row, Col, message } from "antd";
import { useAuthStore } from "../store/authStore";

export default function Login() {
  const { login, isLoading, error } = useAuthStore();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    await login(values);
  };

  if (error) {
    message.error(error);
  }

  return (
    <Row justify="center" align="middle" style={{ minHeight: "100vh" }}>
      <Col xs={22} sm={16} md={12} lg={8}>
        <Card
          title="Вход в аккаунт"
          style={{
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          }}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Пожалуйста, введите email" },
                { type: "email", message: "Некорректный email" },
              ]}
            >
              <Input placeholder="Email" type="email" size="large" />
            </Form.Item>

            <Form.Item
              label="Пароль"
              name="password"
              rules={[
                { required: true, message: "Пожалуйста, введите пароль" },
                { min: 6, message: "Пароль должен быть не менее 6 символов" },
              ]}
            >
              <Input.Password placeholder="Введите пароль" size="large" />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                loading={isLoading}
              >
                Вход
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Col>
    </Row>
  );
}
