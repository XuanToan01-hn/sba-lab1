// components/Footer.jsx
import React from 'react';
import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid #dee2e6',
        padding: '20px 0',
        fontSize: '14px',
        marginTop: '40px'
      }}
    >
      <Container fluid>
        <div>@2015, Bản Quyền Thuộc Công Ty ABC</div>
        <div>Địa Chỉ: Khu Công Nghệ Cao Hòa Lạc</div>
        <div>Liên Hệ: agent@fpt.edu.vn</div>
      </Container>
    </footer>
  );
}

export default Footer;
