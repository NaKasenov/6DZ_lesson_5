import { Form, Input, Button, Card, Row, Col, message } from "antd";
import { useAuthStore } from "../store/authStore";

export default function Register() {
  const { register, isLoading, error } = useAuthStore();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    if (values.password !== values.confirmPassword) {
      message.error("Пароли не совпадают");
      return;
    }

    const { confirmPassword, ...registerData } = values;
    await register(registerData);
  };

  if (error) {
    message.error(error);
  }

  return (
    <Row justify="center" align="middle" style={{ minHeight: "100vh" }}>
      <Col xs={22} sm={16} md={12} lg={8}>
        <Card
          title="Регистрация"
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
              label="Имя пользователя"
              name="username"
              rules={[
                {
                  required: true,
                  message: "Пожалуйста, введите имя пользователя",
                },
                { min: 3, message: "Имя должно быть не менее 3 символов" },
              ]}
            >
              <Input placeholder="Username" size="large" />
            </Form.Item>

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

            <Form.Item
              label="Подтвердите пароль"
              name="confirmPassword"
              rules={[
                { required: true, message: "Пожалуйста, подтвердите пароль" },
              ]}
            >
              <Input.Password placeholder="Повторите пароль" size="large" />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                loading={isLoading}
              >
                Регистрация
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Col>
    </Row>
  );
}
