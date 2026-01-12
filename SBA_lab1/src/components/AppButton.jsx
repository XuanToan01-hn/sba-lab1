
import React from 'react';
import { Button } from 'react-bootstrap';

function AppButton({ children, type = 'button', ...props }) {
  return (
    <button type={type} {...props} className="btn btn-primary">
      {children}
    </button>
  );
}

export default AppButton;
