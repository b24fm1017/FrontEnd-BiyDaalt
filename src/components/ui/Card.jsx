// src/components/ui/Card.jsx
import React from 'react';
import styles from './Card.module.css';

export const Card = ({ children, className = '' }) => {
  // Гаднаас ирж буй Tailwind классуудыг CSS Module-тайгаа нэгтгэнэ
  return (
    <div className={`${styles.card} ${className}`}>
      {children}
    </div>
  );
};