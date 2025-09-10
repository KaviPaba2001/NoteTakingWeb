import React from 'react';
import { NavLink } from 'react-router-dom';
import { IoHomeOutline, IoSearchOutline, IoFolderOpenOutline, IoSettingsOutline } from 'react-icons/io5';
import styles from './Layout.module.css';

const Layout = ({ children }) => {
  return (
    <div className={styles.layout}>
      <nav className={styles.sidebar}>
        {/* The logo div was here, but is now removed */}
        <ul className={styles.navList}>
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? styles.activeLink : styles.navLink}>
              <IoHomeOutline size={24} />
              <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/search" className={({ isActive }) => isActive ? styles.activeLink : styles.navLink}>
              <IoSearchOutline size={24} />
              <span>Search</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/categories" className={({ isActive }) => isActive ? styles.activeLink : styles.navLink}>
              <IoFolderOpenOutline size={24} />
              <span>Categories</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/settings" className={({ isActive }) => isActive ? styles.activeLink : styles.navLink}>
              <IoSettingsOutline size={24} />
              <span>Settings</span>
            </NavLink>
          </li>
        </ul>
      </nav>
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
};

export default Layout;