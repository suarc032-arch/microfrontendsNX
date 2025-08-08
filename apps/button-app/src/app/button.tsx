import * as React from 'react';

interface ButtonProps {
  onClick?: () => void;
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

function Button({ 
  onClick, 
  children = 'Click me!', 
  variant = 'primary',
  disabled = false 
}: ButtonProps) {
  const baseStyles = {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
    opacity: disabled ? 0.6 : 1,
  };

  const variantStyles = {
    primary: {
      backgroundColor: '#007bff',
      color: 'white',
      '&:hover': {
        backgroundColor: '#0056b3',
      },
    },
    secondary: {
      backgroundColor: '#6c757d',
      color: 'white',
      '&:hover': {
        backgroundColor: '#545b62',
      },
    },
  };

  const buttonStyle = {
    ...baseStyles,
    ...variantStyles[variant],
  };

  return React.createElement('button', {
    style: buttonStyle,
    onClick: onClick,
    disabled: disabled,
  }, children);
}

export default Button; 