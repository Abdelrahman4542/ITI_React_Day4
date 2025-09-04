import React from 'react';
import { Link } from 'react-router';
import styles from './Navbar.module.css';

function Navbar() {
  const pages = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/shop', label: 'Shop' },
    { path: '/Cart', label: 'Cart' },
  ];

  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList}>
        {pages.map((page, index) => (
          <li key={index} className={styles.navItem}>
            <Link to={page.path} className={styles.navLink}>
              {page.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;