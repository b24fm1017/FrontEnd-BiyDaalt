// src/components/ui/Button.jsx
import React from 'react';
import styles from './Button.module.css';

export const Button = ({ variant = 'primary', disabled, children, ...props }) => {
  return (
    <button className={`${styles.btn} ${styles[variant]}`} disabled={disabled} {...props}>
      {children}
    </button>
  );
};