import React from 'react';
import { useParams } from 'react-router-dom';
import { PRIVACY_POLICY_TEXT, TERMS_OF_SERVICE_TEXT } from '../utils/legalText';
import styles from './LegalPage.module.css';

const LegalPage = () => {
  const { page } = useParams();
  
  const contentMap = {
    'privacy-policy': {
      title: 'Privacy Policy',
      text: PRIVACY_POLICY_TEXT,
    },
    'terms-of-service': {
      title: 'Terms of Service',
      text: TERMS_OF_SERVICE_TEXT,
    },
  };

  const currentContent = contentMap[page] || { title: 'Page Not Found', text: 'The requested legal page could not be found.' };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{currentContent.title}</h1>
      <pre className={styles.content}>{currentContent.text}</pre>
    </div>
  );
};

export default LegalPage;