// src/components/layout/NavBar.jsx
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import styles from './NavBar.module.css';

export const NavBar = () => {
  const { theme, toggleTheme } = useContext(AppContext);
  return (
    <nav className={styles.nav}>
      <div className={styles.links}>
        <Link to="/tasks" className={styles.link}>Tasks</Link>
        <Link to="/notes" className={styles.link}>Notes</Link>
        <Link to="/about" className={styles.link}>About</Link>
      </div>
      <button onClick={toggleTheme} className={styles.themeBtn}>
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </nav>
  );
};