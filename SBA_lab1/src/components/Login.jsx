import React, { useState } from "react";
import { Container, Form } from "react-bootstrap";
import AppButton from "../components/AppButton";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Vui lòng nhập đầy đủ");
      return;
    }

    if (email === "admin@gmail.com" && password === "password") {
      login();              // ✅ set isLogin = true
      navigate("/");        // ✅ vào MainLayout
    } else {
      alert("Sai tài khoản hoặc mật khẩu");
    }
  };


  return (
    <Container>
      <div
        style={{
          maxWidth: '500px',
          margin: '100px auto',
          padding: '40px',
          border: '1px solid #dee2e6'
        }}
      >
        <h3 className="text-center mb-4">Đăng Nhập</h3>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email"
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Mật khẩu</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
            />
          </Form.Group>

          <div className="text-center">
            <AppButton type="submit">Đăng Nhập</AppButton>
          </div>
        </Form>
      </div>
    </Container>
  );
}

export default Login;
