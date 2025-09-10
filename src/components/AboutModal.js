import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoShieldCheckmarkOutline, IoDocumentTextOutline, IoChevronForwardOutline } from 'react-icons/io5';
import { useNotes } from '../context/NotesContext';
import styles from './AboutModal.module.css';

const AboutModal = ({ isVisible, onClose }) => {
  const navigate = useNavigate();
  const { userProfile } = useNotes();
  // In a web app, version info might come from package.json
  const appVersion = "1.0.0"; 
  const appName = "Note Taking Web App";

  if (!isVisible) return null;

  const navigateToLegal = (page) => {
    onClose();
    navigate(`/legal/${page}`);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.handleBar}></div>
        <div className={styles.header}>
          <img src="/logo192.png" alt="App Icon" className={styles.appIcon} />
          <h2 className={styles.appName}>{appName}</h2>
          <p className={styles.appVersion}>Version {appVersion}</p>
        </div>
        
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Description</h3>
          <p className={styles.description}>
            A powerful note-taking application designed to help you capture and organize your thoughts seamlessly.
          </p>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Legal</h3>
          <button className={styles.itemContainer} onClick={() => navigateToLegal('privacy-policy')}>
            <IoShieldCheckmarkOutline size={22} className={styles.itemIcon} />
            <span className={styles.itemLabel}>Privacy Policy</span>
            <IoChevronForwardOutline size={20} />
          </button>
          <button className={styles.itemContainer} onClick={() => navigateToLegal('terms-of-service')}>
            <IoDocumentTextOutline size={22} className={styles.itemIcon} />
            <span className={styles.itemLabel}>Terms of Service</span>
            <IoChevronForwardOutline size={20} />
          </button>
        </div>
        
        <div className={styles.footer}>
          Designed & Developed by {userProfile.name}
        </div>
      </div>
    </div>
  );
};

export default AboutModal; 