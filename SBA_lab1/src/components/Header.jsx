// components/Header.jsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <div style={{ borderBottom: '1px solid #dee2e6', padding: '10px 0' }}>
      <Container fluid>
        <Row className="align-items-center">
          <Col xs={2}>
            <div
              style={{
                border: '1px solid #ccc',
                padding: '20px',
                textAlign: 'center',
                fontWeight: 'bold'
              }}
            >
              Logo
            </div>
          </Col>

          <Col xs={7} className="text-center">
            <h4 style={{ margin: 0 }}>Quản Lý Đại Lý</h4>
          </Col>

          <Col xs={3} className="text-end">
            <span>Chào &lt;Tên đăng nhập&gt;</span>
            <span style={{ marginLeft: '20px' }}>Ngày:</span>
            <Link to="/login" style={{ marginLeft: '20px' }}>
              đăng xuất
            </Link>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Header;
